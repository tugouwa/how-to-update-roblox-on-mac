// The three legal pages share this one reading shape: the page's name and its
// short version on top, then each approved section in the content array's
// order, then the dated line the terms promise at the bottom. No images — the
// design direction keeps the legal pages to readable text in the site's shell.

import { Section, inline } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export function LegalPageView({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const updated = "2026-12-21";
  const sections = content.sections ?? [];
  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main" className="ss-legal">
        <header className="ss-hero ss-lines">
          <div className="ss-container">
            <div className="ss-hero-head">
              <h1>{content.h1}</h1>
            </div>
            {content.heroText ? (
              <div className="ss-hero-intro">{paragraph(content.heroText)}</div>
            ) : null}
          </div>
        </header>
        {sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
            {section.items?.length ? (
              <ul className="ss-legal-points">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong> — {inline(item.body)}
                  </li>
                ))}
              </ul>
            ) : null}
          </Section>
        ))}
        <Section id="legal-updated">
          <p className="ss-legal-date">
            {t.legalUpdated} <time dateTime={updated}>{updated}</time>
          </p>
        </Section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
