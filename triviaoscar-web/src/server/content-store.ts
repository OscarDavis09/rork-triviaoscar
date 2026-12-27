// Owner-edited site content, stored in one Durable Object so edits persist on the server.
// The server functions talk to it with fetch requests to its own handler.
type SqlResult = { toArray(): Array<Record<string, unknown>> };
type StorageLike = {
  sql: { exec(query: string, ...bindings: unknown[]): SqlResult };
};

export class SiteContent {
  private readonly storage: StorageLike;

  constructor(ctx: { storage: StorageLike }) {
    this.storage = ctx.storage;
    this.storage.sql.exec("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)");
  }

  private read(key: string): string | null {
    const rows = this.storage.sql.exec("SELECT v FROM kv WHERE k = ?", key).toArray();
    const v = rows[0]?.v;
    return typeof v === "string" ? v : null;
  }

  private write(key: string, value: string) {
    this.storage.sql.exec("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", key, value);
  }

  private getStoredRaw(): unknown {
    const raw = this.read("overrides");
    if (raw === null) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      return parsed;
    } catch {
      return null;
    }
  }

  private getAttempts(): { fails: number; lockedUntil: number } {
    const raw = this.read("attempts");
    if (raw === null) return { fails: 0, lockedUntil: 0 };
    try {
      const parsed = JSON.parse(raw) as { fails?: unknown; lockedUntil?: unknown };
      return {
        fails: typeof parsed.fails === "number" ? parsed.fails : 0,
        lockedUntil: typeof parsed.lockedUntil === "number" ? parsed.lockedUntil : 0,
      };
    } catch {
      return { fails: 0, lockedUntil: 0 };
    }
  }

  async fetch(request: Request): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (path === "/get") {
      return Response.json(this.getStoredRaw());
    }
    if (path === "/save" && request.method === "POST") {
      const body = await request.text();
      this.write("overrides", body);
      return Response.json({ ok: true });
    }
    if (path === "/clear" && request.method === "POST") {
      this.storage.sql.exec("DELETE FROM kv WHERE k = ?", "overrides");
      return Response.json({ ok: true });
    }
    if (path === "/attempts") {
      return Response.json(this.getAttempts());
    }
    if (path === "/note-fail" && request.method === "POST") {
      const now = Date.now();
      const cur = this.getAttempts();
      const fails = cur.lockedUntil > now ? 0 : cur.fails + 1;
      const lockedUntil = fails >= 5 ? now + 60_000 : 0;
      this.write("attempts", JSON.stringify({ fails: lockedUntil > 0 ? 0 : fails, lockedUntil }));
      return Response.json({ ok: true });
    }
    if (path === "/clear-fails" && request.method === "POST") {
      this.storage.sql.exec("DELETE FROM kv WHERE k = ?", "attempts");
      return Response.json({ ok: true });
    }
    return new Response("Not found", { status: 404 });
  }
}
