import { createServerFn } from "@tanstack/react-start";
import { env } from "cloudflare:workers";

import { mergeContent, type SiteContentData } from "@/lib/content";
import { compactContentForStorage, getExamRaceOverrides, mergeEditorContent, stripEditorOnlyContent } from "@/lib/content-editor-defaults";

type StoreStub = { fetch(input: string, init?: { method?: string; body?: string }): Promise<Response> };

function store(): StoreStub | undefined {
  const ns = env.SITE_CONTENT;
  return ns === undefined ? undefined : ns.getByName("main");
}

async function doCall(path: string, init?: { method?: string; body?: string }): Promise<unknown> {
  const st = store();
  if (st === undefined) return null;
  const res = await st.fetch("https://site-content" + path, init);
  const text = await res.text();
  try {
    const parsed: unknown = JSON.parse(text);
    return parsed;
  } catch {
    return null;
  }
}

function expectedPassword(): string | undefined {
  const v = env.EDIT_PASSWORD;
  return typeof v === "string" && v.length >= 8 ? v : undefined;
}

function passwordEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function checkPassword(password: unknown): Promise<{ configured: boolean; ok: boolean; locked: boolean }> {
  const expected = expectedPassword();
  if (expected === undefined) return { configured: false, ok: false, locked: false };
  const attRaw = await doCall("/attempts");
  if (typeof attRaw === "object" && attRaw !== null) {
    const lockedUntil = (attRaw as { lockedUntil?: unknown }).lockedUntil;
    if (typeof lockedUntil === "number" && lockedUntil > Date.now()) return { configured: true, ok: false, locked: true };
  }
  const ok = typeof password === "string" && password.length > 0 && passwordEquals(password, expected);
  if (ok) await doCall("/clear-fails", { method: "POST" });
  else await doCall("/note-fail", { method: "POST" });
  return { configured: true, ok, locked: false };
}

export const getContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContentData> => {
  try {
    return mergeContent(stripEditorOnlyContent(await doCall("/get")));
  } catch {
    return mergeContent(null);
  }
});

export const getExamRaceContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContentData> => {
  try {
    const stored = await doCall("/get");
    return { ...mergeContent(stripEditorOnlyContent(stored)), ...getExamRaceOverrides(stored) };
  } catch {
    return mergeContent(null);
  }
});

export const getEditorContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContentData> => {
  try {
    return mergeEditorContent(await doCall("/get"));
  } catch {
    return mergeEditorContent(null);
  }
});

type PasswordInput = { password?: unknown };
export const verifyPassword = createServerFn({ method: "POST" })
  .validator((input: PasswordInput) => input)
  .handler(async ({ data }) => checkPassword(data.password));

type SaveInput = { password?: unknown; content?: unknown };
export const saveContent = createServerFn({ method: "POST" })
  .validator((input: SaveInput) => input)
  .handler(async ({ data }) => {
    const check = await checkPassword(data.password);
    if (!check.configured) return { ok: false, error: "No password is set yet." };
    if (check.locked) return { ok: false, error: "Too many wrong tries — wait a minute and try again." };
    if (!check.ok) return { ok: false, error: "Wrong password." };
    if (store() === undefined) return { ok: false, error: "Storage is not available." };
    await doCall("/save", { method: "POST", body: JSON.stringify(compactContentForStorage(mergeEditorContent(data.content))) });
    return { ok: true, error: "" };
  });

export const resetContent = createServerFn({ method: "POST" })
  .validator((input: PasswordInput) => input)
  .handler(async ({ data }) => {
    const check = await checkPassword(data.password);
    if (!check.ok) return { ok: false, error: check.configured ? "Wrong password." : "No password is set yet." };
    if (store() === undefined) return { ok: false, error: "Storage is not available." };
    await doCall("/clear", { method: "POST" });
    return { ok: true, error: "" };
  });
