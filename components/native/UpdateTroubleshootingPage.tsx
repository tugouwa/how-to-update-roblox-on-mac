// The troubleshooting guide: the three verified causes lead in the hero as
// equal-width cards, the fix order and the worked example follow as points
// with code-drawn figures, and the closing hands the reader back to the
// quick-fix page. Every word is this page's own copy in
// content/update-troubleshooting.json, in the same shape as the update-notes
// guide (content/update-notes.json, UpdateNotesPage) and the install guide
// (content/install.json, InstallPage).

import { HeroTool, Section, Points, Closing, Faq, Cards, inline } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

// Three code-drawn anchors for the teaching sections, like the sibling
// guides: the fix order beside "The fix, step by step", the worked example's
// two readings beside it, and the light-vs-full reinstall beside "When a
// manual reinstall is the fix". All three show only facts the page's own copy
// already states.

const FIX_ORDER = [
  "Quit Roblox and its launcher process (Cmd+Q, then Activity Monitor)",
  "Confirm free disk space (Apple menu > About This Mac > Storage)",
  "Reinstall Roblox over the existing install",
];

function FixOrderFigure() {
  return (
    <figure className="install-figure">
      <ol className="install-loop">
        {FIX_ORDER.map((step, index) => (
          <li key={step} className="install-loop-step" data-loop={index === FIX_ORDER.length - 1 ? "" : undefined}>
            <span className="install-loop-index" aria-hidden="true">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="install-loop-note">Work down the order and stop as soon as the problem is gone.</p>
      <figcaption className="install-figure-caption">The fix order: each verified cause maps to a step</figcaption>
    </figure>
  );
}

function WorkedExampleFigure() {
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
            <tr><td>The served build</td><td>Newest dated row on /updates/</td><td>0.751.0.7511605 (checked 2026-12-28)</td></tr>
            <tr><td>The comparison</td><td>Lower in the last segment = older copy</td><td>Version lag, not a fault, if a game loads</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="install-figure-caption">The two readings that decide the fix, from the worked example</figcaption>
    </figure>
  );
}

function LightFullFigure() {
  return (
    <figure className="install-figure">
      <div className="ss-scroll">
        <table className="ss-table">
          <thead>
            <tr>
              <th scope="col">The light version</th>
              <th scope="col">The full version</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>The installer runs over the existing app</td><td>Clean uninstall, then a fresh install</td></tr>
            <tr><td>Step 3 above; most damaged installs end here</td><td>When the over-install doesn&rsquo;t take</td></tr>
            <tr><td>Replacing the app by hand</td><td>The four-step guide on /install/</td></tr>
            <tr><td>Your account stays on Roblox&rsquo;s servers</td><td>Your account stays on Roblox&rsquo;s servers</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="install-figure-caption">The light reinstall and the full one: we point rather than duplicate</figcaption>
    </figure>
  );
}

function sectionAside(sectionId: string): React.ReactNode {
  if (sectionId === "step-by-step-fix") return <FixOrderFigure />;
  if (sectionId === "worked-example") return <WorkedExampleFigure />;
  if (sectionId === "when-reinstall") return <LightFullFigure />;
  return undefined;
}

export default function UpdateTroubleshootingPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const causesSection = sections.find((section) => section.id === "verified-causes") ?? sections[0];
  const teachingSections = sections.filter((section) => section !== causesSection);
  const closingCta = content.ctas.find((cta) => cta.primary) ?? content.ctas[0];
  // The hero brief is one string; its blank-line blocks become the intro's
  // list items, so the long paragraph reads as points with its words unchanged.
  const heroBlocks = String(content.heroText ?? "").split(/\n{2,}/).map((text) => text.trim()).filter(Boolean);

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <HeroTool
          title={content.h1}
          intro={
            heroBlocks.length > 1 ? (
              <Points items={heroBlocks.map((text, index) => ({ key: String(index), text }))} />
            ) : (
              paragraph(content.heroText)
            )
          }
        >
          {causesSection ? (
            <div className="ss-tool troubleshooting-board">
              <h2 id="verified-causes">{causesSection.title}</h2>
              <p>{inline(causesSection.body)}</p>
              <div className="ss-tool-part">
                <Cards>
                  {(causesSection.items ?? []).map((item) => (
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
                ordered={section.id === "step-by-step-fix"}
                items={section.items.map((item) => ({ title: item.title, text: item.body }))}
              />
            ) : null}
          </Section>
        ))}

        {content.faq?.length ? (
          <Section id="troubleshooting-questions" title={t.updateTroubleshootingFaqTitle}>
            <Faq items={content.faq} />
          </Section>
        ) : null}

        <Closing
          id="back-to-the-quick-fix"
          title={t.updateTroubleshootingClosingTitle}
          line={t.updateTroubleshootingClosingLine}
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
