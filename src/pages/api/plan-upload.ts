// POST /api/plan-upload — issues a short-lived token so the browser can upload a plan sheet
// directly to Vercel Blob (up to 25 MB, PDF or image). Runs as a Vercel Function.
// Env: BLOB_READ_WRITE_TOKEN (added automatically when a Blob store is connected to the project).
import type { APIRoute } from "astro";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let body: HandleUploadBody;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Bad request." }), { status: 400 });
  }
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("plan-sheets/")) throw new Error("Invalid upload path.");
        return {
          allowedContentTypes: ["application/pdf", "image/png", "image/jpeg"],
          maximumSizeInBytes: 25 * 1024 * 1024,
          addRandomSuffix: true, // unguessable URL
        };
      },
    });
    return new Response(JSON.stringify(result), { headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 400 });
  }
};
