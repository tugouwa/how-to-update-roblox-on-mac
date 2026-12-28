// The version history: the dated build table is the page's display, the check
// method is stated once beside it as steps, the questions follow, and the
// closing hands the reader back to the quick-fix page's board. Every word is
// the approved copy in content/updates.json.

import { HeroTool, Section, Points, Closing, Faq } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { StatusTable } from "./StatusTable";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export default function UpdatesPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const tableSection = sections.find((section) => section.table);
  const contentSections = sections.filter((section) => !section.table);
  const table = tableSection?.table;
  const date = table?.lastCheckedAt;
  const closingCta = content.ctas[0];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <HeroTool
          title={content.h1}
          intro={
            <>
              {paragraph(content.heroText)}
              {content.heroList?.length ? (
                <Points
                  items={content.heroList.map((item) => ({ text: item.text }))}
                />
              ) : null}
            </>
          }
        >
          {table ? (
            <div id="version-table" className="ss-tool version-board">
              <div className="ss-tool-part">
                <StatusTable caption={table.caption} dataset={{ columns: table.columns, rows: table.rows, lastCheckedAt: table.lastCheckedAt }} />
                {date && !(table.caption ?? "").includes(date) ? (
                  <p className="ss-table-note">
                    {t.tableLastChecked}{" "}
                    {table?.rows?.[0]?.sourceUrl ? (
                      <a href={table.rows[0].sourceUrl} rel="noopener noreferrer">
                        <time dateTime={date}>{date}</time>
                      </a>
                    ) : (
                      <time dateTime={date}>{date}</time>
                    )}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </HeroTool>

        {contentSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
            {section.steps?.length ? (
              <Points
                ordered
                items={section.steps.map((step) => ({ title: step.title, text: step.body }))}
              />
            ) : null}
          </Section>
        ))}

        {content.faq?.length ? (
          <Section id="version-questions" title={t.faqSectionTitle}>
            <Faq items={content.faq} />
            <p>
              <a href="/update-notes/">{t.updatesRelatedLinkLabel}</a>
            </p>
          </Section>
        ) : null}

        <Closing
          id="back-to-the-quick-fix"
          title={t.updatesClosingTitle}
          line={t.updatesClosingLine}
          action={
            closingCta ? (
              <a className="ss-primary" href={closingCta.href}>{closingCta.label}</a>
            ) : (
              <a className="ss-primary" href="/">{t.findFix}</a>
            )
          }
        />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
