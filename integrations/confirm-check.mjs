import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from '@astrojs/compiler';
import ts from 'typescript';

const extensions = new Set(['.astro', '.ts', '.md', '.mdx']);
const skipped = new Set([
  'src/components/shared/Confirm.astro',
  'src/components/shared/Rich.astro',
]);

async function* sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* sourceFiles(path);
    else if (entry.isFile() && extensions.has(extname(path))) yield path;
  }
}

function scanMarkers(text, startLine, add) {
  for (const match of text.matchAll(/\[\[[^\]|]*\|([^\]|]*)(?:\|[^\]]*)?\]\]/g)) {
    const line = startLine + text.slice(0, match.index).split('\n').length - 1;
    add(line, match[1].trim());
  }
}

function scanStrings(text, startLine, add) {
  const source = ts.createSourceFile('copy.ts', text, ts.ScriptTarget.Latest, true);
  function visit(node) {
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const offset = node.getStart(source);
      const { line } = source.getLineAndCharacterOfPosition(offset);
      scanMarkers(node.getText(source), startLine + line, add);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

export async function findConfirmFlags(root = process.cwd()) {
  const rows = [];
  for await (const path of sourceFiles(join(root, 'src'))) {
    const file = relative(root, path).split('\\').join('/');
    if (skipped.has(file)) continue;
    const source = await readFile(path, 'utf8');
    const add = (line, note) => rows.push({ file, line, note });
    if (extname(path) === '.astro') {
      const { ast } = await parse(source);
      function visit(node, parent) {
        const line = node.position?.start.line ?? 1;
        if (node.type === 'component' && node.name === 'Confirm') {
          const note = node.attributes.find((attr) => attr.name === 'note');
          if (note) add(line, note.value);
        }
        if (node.type === 'frontmatter' || (node.type === 'text' && parent?.type === 'expression')) {
          scanStrings(node.value, line, add);
        } else if (node.type === 'text') {
          scanMarkers(node.value, line, add);
        }
        for (const attr of node.attributes ?? []) {
          const attrLine = attr.position?.start.line ?? line;
          if (attr.kind === 'expression') scanStrings(attr.value, attrLine, add);
          else if (attr.kind === 'quoted' || attr.kind === 'template-literal') {
            scanMarkers(attr.value, attrLine, add);
          }
        }
        for (const child of node.children ?? []) visit(child, node);
      }
      visit(ast);
    } else if (extname(path) === '.ts') {
      scanStrings(source, 1, add);
    } else {
      scanMarkers(source.replace(/<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, ' ')), 1, add);
    }
  }
  return rows.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
}

export async function checkConfirmFlags(root = process.cwd()) {
  const rows = await findConfirmFlags(root);
  if (rows.length === 0) return rows;

  const width = Math.max(4, ...rows.map(({ file }) => file.length));
  const table = ['File'.padEnd(width) + '  Line  Note', ...rows.map(({ file, line, note }) =>
    file.padEnd(width) + '  ' + String(line).padEnd(4) + '  ' + note.replace(/\s*\n\s*/g, ' '),
  )];
  console.warn('\x1b[33m' + table.join('\n') + '\x1b[0m');

  if (process.env.CONFIRM_STRICT === '1') {
    throw new Error(`Found ${rows.length} unresolved confirmation flags.`);
  }
  return rows;
}

export default function confirmCheck() {
  let root;
  return {
    name: 'confirm-check',
    hooks: {
      'astro:config:done': ({ config }) => { root = fileURLToPath(config.root); },
      'astro:build:start': async () => { await checkConfirmFlags(root); },
    },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await checkConfirmFlags();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
