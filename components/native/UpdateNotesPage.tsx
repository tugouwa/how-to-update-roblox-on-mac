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

// Code-drawn anchors for the teaching sections, like the install guide's:
// the auto-update mechanism beside "How auto-update works on a Mac", the
// version comparison beside "Check which build your Mac is running", and a
// row read column by column beside "How to read the build table". All three
// show only facts the page's own copy already states.

const UPDATE_MECHANISM = [
  "You join an experience",
  "The client asks Roblox's servers which build is current",
  "Newer build? The client fetches the whole new client and relaunches",
  "You land in the game on the current build",
];

function UpdateMechanismFigure() {
  return (
    <figure className="install-figure">
      <ol className="install-loop">
        {UPDATE_MECHANISM.map((step, index) => (
          <li key={step} className="install-loop-step" data-loop={index === UPDATE_MECHANISM.length - 1 ? "" : undefined}>
            <span className="install-loop-index" aria-hidden="true">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="install-loop-note">No update button, no menu item — launching is the update.</p>
      <figcaption className="install-figure-caption">The Mac update mechanism, start to finish</figcaption>
    </figure>
  );
}

function VersionCompareFigure() {
  return (
    <figure className="install-figure">
      <div className="ss-scroll">
        <table className="ss-table">
          <thead>
            <tr>
              <th scope="col">Reading</th>
              <th scope="col">Where it comes from</th>
              <th scope="col">Worked example</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Your app&rsquo;s build</td><td>Finder, Get Info on the Roblox app</td><td>0.751.0.7510314</td></tr>
            <tr><td>The served build</td><td>Newest dated row on /updates/</td><td>0.751.0.7511605 (2026-12-28)</td></tr>
            <tr><td>The comparison</td><td>Lower in the last segment = older copy</td><td>Behind — normal until you launch a game</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="install-figure-caption">The two readings and the comparison, from the worked example</figcaption>
    </figure>
  );
}

function RowColumnsFigure() {
  return (
    <figure className="install-figure">
      <div className="ss-scroll">
        <table className="ss-table">
          <thead>
            <tr>
              <th scope="col">Column</th>
              <th scope="col">What it holds</th>
              <th scope="col">The current row</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Version</td><td>The build number Roblox was serving</td><td>0.751.0.7511605</td></tr>
            <tr><td>Build upload</td><td>The exact upload that number pointed at</td><td>version-9949074535e54a0f</td></tr>
            <tr><td>Status</td><td>Whether the build launched and played</td><td>Working</td></tr>
            <tr><td>Checked</td><td>The date the version service was read</td><td>2026-12-28</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="install-figure-caption">One dated row of the version-history table, column by column</figcaption>
    </figure>
  );
}

function sectionAside(sectionId: string): React.ReactNode {
  if (sectionId === "how-mac-auto-update-works") return <UpdateMechanismFigure />;
  if (sectionId === "check-your-build") return <VersionCompareFigure />;
  if (sectionId === "read-the-rows") return <RowColumnsFigure />;
  return undefined;
}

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
          <Section key={section.id} id={section.id} title={section.title} lead={section.body} aside={sectionAside(section.id)}>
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
            <p>
              {t.updateNotesTroubleshootingNote} <a href="/update-troubleshooting/">{t.updateNotesTroubleshootingLinkLabel}</a>
            </p>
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
