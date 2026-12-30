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

// Two code-drawn anchors for the note sections: the self-update loop beside
// "After you install" and the keep/remove table beside the clean reinstall.
// Both show only facts the page's own copy already states.

const UPDATE_LOOP = [
  "Roblox ships a new Mac build",
  "You launch any game",
  "The client updates itself — no update button, no updater app",
  "You play on the current build",
];

function UpdateLoopFigure() {
  return (
    <figure className="install-figure">
      <ol className="install-loop">
        {UPDATE_LOOP.map((step, index) => (
          <li key={step} className="install-loop-step" data-loop={index === UPDATE_LOOP.length - 1 ? "" : undefined}>
            <span className="install-loop-index" aria-hidden="true">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="install-loop-note">Next time a build ships, the loop starts again at the next launch.</p>
      <figcaption className="install-figure-caption">How a working install keeps itself current</figcaption>
    </figure>
  );
}

function KeepRemoveFigure() {
  return (
    <figure className="install-figure">
      <div className="ss-scroll">
        <table className="ss-table">
          <thead>
            <tr>
              <th scope="col">Removed with the app</th>
              <th scope="col">Kept on Roblox&rsquo;s servers</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>The client in Applications</td><td>Your account</td></tr>
            <tr><td>The half-written download in the bundle</td><td>Your avatar and items</td></tr>
            <tr><td>The update loop it was holding</td><td>Your friends</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="install-figure-caption">Deleting the app removes only the client — your data is never in it</figcaption>
    </figure>
  );
}

function installAsideFor(sectionId: string): React.ReactNode {
  if (sectionId === "after-you-install") return <UpdateLoopFigure />;
  if (sectionId === "clean-reinstall") return <KeepRemoveFigure />;
  return undefined;
}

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
          <Section key={section.id} id={section.id} title={section.title} lead={section.body} aside={installAsideFor(section.id)}>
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
            <p>
              {t.installTroubleshootingNote} <a href="/update-troubleshooting/">{t.installTroubleshootingLinkLabel}</a>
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
