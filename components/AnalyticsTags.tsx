"use client";

// The site's own analytics loader (measurement runs only on a production
// build, never on a preview). Renders nothing; the layout mounts it once and
// the effect below appends each configured tag of lib/site-config.json
// (analyticsTags) to <head> with document.createElement. The vendor
// bootstraps are ordinary code here, never script text, and every URL in
// this file is one of the vendor origins the tags need: the GA4 / GTM loader
// on googletagmanager.com, Clarity on clarity.ms, the Cloudflare beacon on
// static.cloudflareinsights.com and Plausible's own src read from the
// config. CSP's script-src / connect-src allowlists name these same hosts
// (worker.mjs withMeasurementHosts, scripts/csp-script-hosts.mjs).

import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";

type TaggedWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

function appendScript(src: string, attrs: Record<string, string> = {}) {
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  for (const [name, value] of Object.entries(attrs)) script.setAttribute(name, value);
  document.head.appendChild(script);
}

export default function AnalyticsTags() {
  useEffect(() => {
    // Preview builds never measure; the constant is inlined at compile time.
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const tags = (siteConfig as { analyticsTags?: Record<string, unknown> }).analyticsTags;
    if (!tags || typeof tags !== "object") return;
    // Idempotent across remounts: no inline script marker (CSP), a data
    // attribute on <html> instead.
    if (document.documentElement.dataset.analyticsLoaded === "1") return;
    document.documentElement.dataset.analyticsLoaded = "1";

    const id = (key: string) => (typeof tags[key] === "string" && tags[key] ? (tags[key] as string) : "");
    const w = window as TaggedWindow;

    // GA4: the gtag.js bootstrap in ordinary code, then its loader.
    const ga4 = id("ga4");
    if (ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag(...args: unknown[]) {
        (w.dataLayer as unknown[]).push(args);
      };
      w.gtag("js", new Date());
      w.gtag("config", ga4);
      appendScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`);
    }

    // Microsoft Clarity.
    const clarity = id("clarity");
    if (clarity) {
      w.clarity =
        w.clarity ||
        function clarity(...args: unknown[]) {
          w.clarity!.q = w.clarity!.q || [];
          w.clarity!.q.push(args);
        };
      appendScript(`https://www.clarity.ms/tag/${encodeURIComponent(clarity)}`);
    }

    // Google Tag Manager.
    const gtm = id("gtm");
    if (gtm) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      appendScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm)}`);
    }

    // Cloudflare Web Analytics.
    const cloudflare = id("cloudflare");
    if (cloudflare) {
      appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: cloudflare }),
      });
    }

    // Plausible: its address is read from the config, never written here.
    const plausible = tags.plausible as { src?: unknown; domain?: unknown } | undefined;
    if (plausible && typeof plausible.src === "string" && plausible.src) {
      try {
        if (new URL(plausible.src).protocol === "https:") {
          const attrs: Record<string, string> = {};
          if (typeof plausible.domain === "string" && plausible.domain) attrs["data-domain"] = plausible.domain;
          appendScript(plausible.src, attrs);
        }
      } catch {
        // An invalid configured URL is skipped, never loaded.
      }
    }
  }, []);

  return null;
}
