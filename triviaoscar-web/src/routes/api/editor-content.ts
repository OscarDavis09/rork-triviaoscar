import { createFileRoute } from "@tanstack/react-router";
import { env } from "cloudflare:workers";
import { mergeContent } from "@/lib/content";

type StoreStub = { fetch(input: string, init?: { method?: string; body?: string }): Promise<Response> };
type RequestBody = { action?: unknown; password?: unknown; content?: unknown };

function json(data: unknown, status: number, origin: string | null) {
  const headers = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "600");
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function allowedOrigin(origin: string | null): string | null {
  return origin === "https://interactiveeducation.org" || origin === "https://www.interactiveeducation.org" || origin === "https://oscarinteractive.com" || origin === "https://www.oscarinteractive.com" || origin === "http://localhost:8080" ? origin : null;
}

function store(): StoreStub | undefined {
  const ns = env.SITE_CONTENT;
  return ns === undefined ? undefined : ns.getByName("main");
}

async function callStore(path: string, init?: { method?: string; body?: string }): Promise<unknown> {
  const stub = store();
  if (!stub) throw new Error("Trivia content storage is unavailable.");
  const response = await stub.fetch("https://site-content" + path, init);
  if (!response.ok) throw new Error("Trivia content storage request failed.");
  return response.json();
}

function passwordMatches(supplied: unknown, expected: unknown): boolean {
  if (typeof supplied !== "string" || typeof expected !== "string" || supplied.length === 0 || supplied.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < supplied.length; index++) difference |= supplied.charCodeAt(index) ^ expected.charCodeAt(index);
  return difference === 0;
}

async function authenticate(password: unknown): Promise<"ok" | "locked" | "invalid" | "unconfigured"> {
  const expected = env.EDIT_PASSWORD;
  if (typeof expected !== "string" || expected.length < 8) return "unconfigured";
  const attempts = await callStore("/attempts") as { lockedUntil?: unknown };
  if (typeof attempts.lockedUntil === "number" && attempts.lockedUntil > Date.now()) return "locked";
  if (passwordMatches(password, expected)) {
    await callStore("/clear-fails", { method: "POST" });
    return "ok";
  }
  await callStore("/note-fail", { method: "POST" });
  return "invalid";
}

export const Route = createFileRoute("/api/editor-content")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => {
        const origin = allowedOrigin(request.headers.get("Origin"));
        if (!origin) return new Response(null, { status: 403 });
        return new Response(null, { status: 204, headers: {
          "Access-Control-Allow-Origin": origin, "Vary": "Origin",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "600",
        } });
      },
      POST: async ({ request }) => {
        const origin = allowedOrigin(request.headers.get("Origin"));
        if (!origin) return json({ ok: false, error: "Origin not allowed." }, 403, null);
        let body: RequestBody;
        try {
          const raw = await request.text();
          if (raw.length > 1_000_000) return json({ ok: false, error: "Request is too large." }, 413, origin);
          body = JSON.parse(raw) as RequestBody;
        } catch {
          return json({ ok: false, error: "Invalid request." }, 400, origin);
        }
        if (body.action !== "get" && body.action !== "save" && body.action !== "reset") return json({ ok: false, error: "Unsupported editor action." }, 400, origin);
        try {
          const auth = await authenticate(body.password);
          if (auth !== "ok") {
            const error = auth === "locked" ? "Too many incorrect attempts. Wait a minute and try again."
              : auth === "unconfigured" ? "The trivia editor password is not configured."
              : "Incorrect editor password.";
            return json({ ok: false, error }, auth === "locked" ? 429 : auth === "unconfigured" ? 503 : 401, origin);
          }
          if (body.action === "get") return json({ ok: true, content: mergeContent(await callStore("/get")) }, 200, origin);
          if (body.action === "reset") {
            await callStore("/clear", { method: "POST" });
            return json({ ok: true, content: mergeContent(null) }, 200, origin);
          }
          await callStore("/save", { method: "POST", body: JSON.stringify(mergeContent(body.content)) });
          return json({ ok: true }, 200, origin);
        } catch {
          return json({ ok: false, error: "Could not reach the trivia content store." }, 503, origin);
        }
      },
    },
  },
});
