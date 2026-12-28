// The home page: the build board first (the tool IS the page's answer), then
// how updating works with the dated status note beside it, the fixes with
// their picture, the questions, and the band that hands the visitor back to
// the board. The first screen is ported from the approved draft; every word
// below it is the approved copy in content/home.json.

import { HeroTool, Section, Points, Cards, Closing, Faq, inline } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { SymptomFinder } from "./SymptomFinder";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export default function HomePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const status = sections.find((section) => section.table);
  const steps = sections.find((section) => section.steps?.length);
  const fixes = sections.find((section) => section.items?.length);
  const last = sections[sections.length - 1];
  const faqLead =
    last && !last.table && !last.steps?.length && !last.items?.length ? last : undefined;
  const checked = status?.table?.lastCheckedAt;
  const stamp = t.stampChecked.replace("{date}", checked ?? "");
  const primaryCta = content.ctas.find((cta) => cta.href !== "#build-board");

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <HeroTool
          title={content.h1}
          intro={
            <>
              {paragraph(content.heroText)}
              <p className="ss-hint">{inline(t.toolHint)}</p>
            </>
          }
        >
          {status?.table ? (
            <div id="current-version-status">
              <SymptomFinder
                t={t}
                caption={status.table.caption}
                dataset={{
                  columns: status.table.columns,
                  rows: status.table.rows,
                  lastCheckedAt: status.table.lastCheckedAt,
                }}
              />
            </div>
          ) : null}
        </HeroTool>

        {steps ? (
          <Section
            id={steps.id}
            title={steps.title}
            lead={steps.body}
            aside={
              <div className="ss-strip" role="region" aria-label={t.statusStripLabel}>
                {status?.table?.rows?.[0]?.sourceUrl ? (
                  <a href={status.table.rows[0].sourceUrl} rel="noopener noreferrer">
                    <span className="ss-stamp" data-status="working">{stamp}</span>
                  </a>
                ) : (
                  <span className="ss-stamp" data-status="working">{stamp}</span>
                )}
                <p>{status?.body ? inline(status.body) : null}</p>
                <a href="/updates/">{t.asideLink}</a>
              </div>
            }
          >
            <Points
              ordered
              items={(steps.steps ?? []).map((step) => ({ title: step.title, text: step.body }))}
            />
          </Section>
        ) : null}

        {fixes ? (
          <Section id="when-update-fails" title={fixes.title} lead={fixes.body}>
            {fixes.checkFirst || fixes.loopNote ? (
              <Points
                items={[
                  fixes.checkFirst ? { title: "One check first", text: fixes.checkFirst } : null,
                  fixes.loopNote ? { title: "Still looping?", text: fixes.loopNote } : null,
                ].filter((point): point is { title: string; text: string } => point !== null)}
              />
            ) : null}
            <div className="ss-split-media">
              <Cards className="ss-cards-prose">
                {(fixes.items ?? []).map((item) => (
                  <article className="ss-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{inline(item.body)}</p>
                  </article>
                ))}
              </Cards>
              {fixes.image ? (
                <figure className="ss-figure">
                  <img src={fixes.image.src} alt={fixes.image.alt} loading="lazy" />
                  {fixes.image.caption ? <figcaption>{fixes.image.caption}</figcaption> : null}
                  {fixes.image.sourceUrl ? (
                    <figcaption className="ss-figure-credit">
                      <a href={fixes.image.sourceUrl} rel="noopener noreferrer">{t.imageCredit}</a>
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </div>
          </Section>
        ) : null}

        {/* Growth-record sections (points shape) render in their written order, between the fixes and the FAQ. */}
        {sections
          .filter((section) => section.points?.length)
          .map((section) => (
            <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
              <Points
                items={(section.points ?? []).map((point) => ({ title: point.title, text: point.body }))}
              />
            </Section>
          ))}

        {faqLead && content.faq?.length ? (
          <Section id={faqLead.id} title={faqLead.title} lead={faqLead.body}>
            <Faq items={content.faq} />
          </Section>
        ) : null}

        <Closing
          id="back-to-the-board"
          title={t.closingTitle}
          line={t.closingLine}
          action={
            <div className="ss-closing-actions">
              <a className="ss-primary" href="#build-board">{t.findFix}</a>
              {primaryCta ? (
                <a className="ss-secondary" href={primaryCta.href}>{primaryCta.label}</a>
              ) : null}
            </div>
          }
        />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
