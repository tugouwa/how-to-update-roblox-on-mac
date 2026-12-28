// The update-notes guide: the fact card (the current MacPlayer build, dated)
// leads in the hero, the teaching sections follow as points, and the closing
// hands the reader back to the quick-fix page. Every word is this page's own
// copy in content/update-notes.json, in the same shape as the version-history
// guide (content/updates.json, UpdatesPage) and the install guide
// (content/install.json, InstallPage).

import { HeroTool, Section, Points, Closing, Faq, Cards, inline } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export default function UpdateNotesPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const factSection = sections.find((section) => section.id === "current-build") ?? sections[0];
  const teachingSections = sections.filter((section) => section !== factSection);
  const closingCta = content.ctas.find((cta) => cta.primary) ?? content.ctas[0];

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
                  ordered
                  items={content.heroList.map((item) => ({ text: item.text }))}
                />
              ) : null}
              {content.heroNote ? paragraph(content.heroNote) : null}
            </>
          }
        >
          {factSection ? (
            <div className="ss-tool update-notes-board">
              <h2 id="current-build">{factSection.title}</h2>
              <div className="ss-tool-part">
                <Cards>
                  {(factSection.items ?? []).map((item) => (
                    <article className="ss-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{inline(item.body)}</p>
                    </article>
                  ))}
                </Cards>
              </div>
            </div>
          ) : null}
        </HeroTool>

        {teachingSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
            {section.items?.length ? (
              <Points
                items={section.items.map((item) => ({ title: item.title, text: item.body }))}
              />
            ) : null}
          </Section>
        ))}

        {content.faq?.length ? (
          <Section id="update-notes-questions" title={t.updateNotesFaqTitle}>
            <Faq items={content.faq} />
          </Section>
        ) : null}

        <Closing
          id="back-to-the-quick-fix"
          title={t.updateNotesClosingTitle}
          line={t.updateNotesClosingLine}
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
