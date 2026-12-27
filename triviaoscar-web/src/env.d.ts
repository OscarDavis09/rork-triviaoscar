// The Worker's bindings from wrangler.jsonc. Server code reads them with `import { env } from "cloudflare:workers"`.
declare namespace Cloudflare {
  interface SiteContentStore {
    fetch(input: string, init?: { method?: string; body?: string }): Promise<Response>;
  }
  interface DurableObjectNamespaceStub {
    getByName(name: string): SiteContentStore;
  }
  interface Env {
    ASSETS: Fetcher;
    SITE_CONTENT?: DurableObjectNamespaceStub;
    EDIT_PASSWORD?: string;
  }
}
