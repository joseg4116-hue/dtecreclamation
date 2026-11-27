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

function unwrap(node) {
  while (node && (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)
    || ts.isSatisfiesExpression(node) || ts.isTypeAssertionExpression(node))) {
    node = node.expression;
  }
  return node;
}

function exportedValue(source, name) {
  for (const statement of source.statements) {
    if (name === 'default' && ts.isExportAssignment(statement) && !statement.isExportEquals) {
      return statement.expression;
    }
    if (!ts.isVariableStatement(statement)
      || !statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && declaration.name.text === name) return declaration.initializer;
    }
  }
}

function objectProperty(node, key) {
  if (!node || !ts.isObjectLiteralExpression(node)) return undefined;
  // Stop if a later spread or computed key could override the requested property.
  for (const property of [...node.properties].reverse()) {
    if (ts.isSpreadAssignment(property) || ts.isComputedPropertyName(property.name)) return undefined;
    if (property.name.text === key) {
      return ts.isPropertyAssignment(property) ? unwrap(property.initializer) : undefined;
    }
  }
}

function noteResolver(path, frontmatter, modules) {
  const imports = new Map();
  const source = ts.createSourceFile(path + '.ts', frontmatter, ts.ScriptTarget.Latest);
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const specifier = statement.moduleSpecifier.text;
    const clause = statement.importClause;
    if ((!specifier.startsWith('./') && !specifier.startsWith('../')) || !clause || clause.isTypeOnly) continue;
    if (clause.name) imports.set(clause.name.text, { specifier, name: 'default' });
    const bindings = clause.namedBindings;
    if (bindings && ts.isNamespaceImport(bindings)) imports.set(bindings.name.text, { specifier });
    if (bindings && ts.isNamedImports(bindings)) {
      for (const binding of bindings.elements) {
        if (!binding.isTypeOnly) {
          imports.set(binding.name.text, { specifier, name: (binding.propertyName ?? binding.name).text });
        }
      }
    }
  }

  return (expression) => {
    const parts = expression.trim().split(/\s*\.\s*/);
    if (!parts.every((part) => ts.isIdentifierText(part, ts.ScriptTarget.Latest))) return undefined;
    const binding = imports.get(parts.shift());
    if (!binding) return undefined;
    const { resolvedModule } = ts.resolveModuleName(binding.specifier, path, {
      moduleResolution: ts.ModuleResolutionKind.Bundler,
    }, ts.sys);
    const filename = resolvedModule?.resolvedFileName;
    if (!filename || !/\.[cm]?tsx?$/.test(filename)) return undefined;
    if (!modules.has(filename)) {
      const text = ts.sys.readFile(filename);
      modules.set(filename, text === undefined ? undefined : ts.createSourceFile(filename, text, ts.ScriptTarget.Latest));
    }
    const module = modules.get(filename);
    if (!module) return undefined;
    let value = unwrap(exportedValue(module, binding.name ?? parts.shift()));
    for (const key of parts) value = objectProperty(value, key);
    return value && ts.isStringLiteralLike(value) ? value.text : undefined;
  };
}

export async function findConfirmFlags(root = process.cwd()) {
  const rows = [];
  const modules = new Map();
  for await (const path of sourceFiles(join(root, 'src'))) {
    const file = relative(root, path).split('\\').join('/');
    if (skipped.has(file)) continue;
    const source = await readFile(path, 'utf8');
    const add = (line, note) => rows.push({ file, line, note });
    if (extname(path) === '.astro') {
      const { ast } = await parse(source);
      const frontmatter = ast.children.find((node) => node.type === 'frontmatter');
      const resolveNote = noteResolver(path, frontmatter?.value ?? '', modules);
      function visit(node, parent) {
        const line = node.position?.start.line ?? 1;
        if (node.type === 'component' && node.name === 'Confirm') {
          const note = node.attributes.find((attr) => attr.name === 'note');
          if (note) {
            const value = note.kind === 'expression'
              ? resolveNote(note.value) ?? `${note.value} (unresolved)`
              : note.value;
            add(line, value);
          }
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
