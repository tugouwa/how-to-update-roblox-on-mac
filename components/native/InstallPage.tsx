// The install guide: the four tested steps are the page's display, the
// after-install notes follow as points, the questions follow them, and the
// closing hands the reader back to the quick-fix page's board. Every word is
// this page's own copy in content/install.json, in the same shape as the
// version-history guide (content/updates.json, UpdatesPage).

import { HeroTool, Section, Points, Closing, Faq } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export default function InstallPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const stepsSection = sections.find((section) => section.steps?.length);
  const noteSections = sections.filter((section) => section !== stepsSection);
  const closingCta = content.ctas[0];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <HeroTool title={content.h1} intro={paragraph(content.heroText)}>
          {stepsSection ? (
            <div className="ss-tool install-board">
              <div className="ss-tool-part">
                <Points
                  ordered
                  items={(stepsSection.steps ?? []).map((step) => ({ title: step.title, text: step.body }))}
                />
              </div>
            </div>
          ) : null}
        </HeroTool>

        {noteSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
            {section.steps?.length ? (
              <Points
                items={section.steps.map((step) => ({ title: step.title, text: step.body }))}
              />
            ) : null}
          </Section>
        ))}

        {content.faq?.length ? (
          <Section id="install-questions" title={t.installFaqTitle}>
            <Faq items={content.faq} />
            <p>
              {t.installRelatedNote} <a href="/update-notes/">{t.installRelatedLinkLabel}</a>
            </p>
          </Section>
        ) : null}

        <Closing
          id="back-to-the-quick-fix"
          title={t.installClosingTitle}
          line={t.installClosingLine}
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
