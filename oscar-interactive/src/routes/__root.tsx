import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Link, Outlet, Scripts, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { canonicalUrl, seo } from "@/lib/seo";
import { getSiteOrigin } from "@/lib/site.functions";

import appCss from "../index.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Runs once on the server; later navigations reuse it.
  loader: async () => ({ siteOrigin: await getSiteOrigin() }),
  staleTime: Infinity,
  // The site's defaults. A page's own head() replaces the tags it sets (seo() in src/lib/seo.ts). The canonical
  // address and og:url are written here for every page and never by a page.
  head: (ctx) => {
    const url = canonicalUrl(ctx);
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        { name: "twitter:card", content: "summary" },
        ...seo(ctx, { title: "Interactive Education" }).meta,
        { property: "og:site_name", content: "Interactive Education" },
        ...(url === undefined ? [] : [{ property: "og:url", content: url }]),
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "apple-touch-icon", href: "/icon.png" },
        ...(url === undefined ? [] : [{ rel: "canonical", href: url }]),
      ],
    };
  },
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
      <Toaster />
      <CookieConsent />
    </RootDocument>
  );
}

const GA_MEASUREMENT_ID = "G-9D8F2QVH7C";
const CONSENT_STORAGE_KEY = "ie-analytics-consent";

function CookieConsent() {
  const router = useRouter();
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedChoice = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (savedChoice === "accepted" || savedChoice === "rejected") {
      setChoice(savedChoice);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice !== "accepted") return;

    const analyticsWindow = window as Window & {
      dataLayer?: IArguments[];
      gtag?: (...args: unknown[]) => void;
    };
    analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
    // Google expects each dataLayer entry to be the Arguments object, as in its
    // standard gtag.js installation, rather than a plain array of parameters.
    const gtag = function (..._args: unknown[]) {
      analyticsWindow.dataLayer?.push(arguments);
    };
    analyticsWindow.gtag = gtag;

    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    const trackPageView = () => {
      gtag("event", "page_view", { page_location: window.location.href, page_title: document.title });
    };
    trackPageView();
    const unsubscribe = router.subscribe("onResolved", trackPageView);

    return () => {
      unsubscribe();
      script.remove();
    };
  }, [choice, router]);

  function saveChoice(nextChoice: "accepted" | "rejected") {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, nextChoice);
    setChoice(nextChoice);
  }

  if (!ready || choice !== null) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-[#E4E1D8] bg-white p-4 text-[#17181C] shadow-[0_8px_35px_rgba(0,0,0,0.18)] sm:bottom-5 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold">Your privacy matters</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5C5F66]">
            We use Google Analytics to understand how people use Interactive Education and improve the website.
            Analytics is optional and only starts if you accept.{" "}
            <a href="/about#privacy" className="font-semibold underline underline-offset-2">Learn more</a>.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => saveChoice("rejected")}
            className="rounded-full border border-[#D8D3C6] px-4 py-2 text-sm font-semibold text-[#272930] transition hover:bg-[#F7F6F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5E0B]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="rounded-full bg-[#17181C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#34363D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5E0B]"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </aside>
  );
}

function RootError() {
  const router = useRouter();
  return (
    <RootDocument head={<ErrorHead />}>
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-4xl font-bold">Something went wrong</h1>
          <p className="mb-4 text-xl text-muted-foreground">This page could not be shown. Please try again.</p>
          <div className="flex justify-center gap-4">
            <button
              type="button"
              onClick={() => void router.invalidate()}
              className="text-primary underline hover:text-primary/90"
            >
              Try again
            </button>
            <Link to="/" className="text-primary underline hover:text-primary/90">
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </RootDocument>
  );
}

// The error page's own head: the page's tags would still name its address after a render error in the browser.
function ErrorHead() {
  return (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="noindex" />
      <title>Something went wrong</title>
      <link rel="stylesheet" href={appCss} />
      <link rel="icon" type="image/png" href="/favicon.png" />
    </>
  );
}

function RootDocument({ children, head = <HeadContent /> }: { children: ReactNode; head?: ReactNode }) {
  return (
    <html lang="en">
      <head>{head}</head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
