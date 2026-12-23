// The contact page: the working form first (the hero's tool), then what to
// write about and what to include as two card groups, what the site cannot
// help with as prose, and a closing that hands the visitor back to the form.
// Every word above and below the form is the approved copy in
// content/contact.json.

import { HeroTool, Section, Cards, Closing, inline } from "../Layout";
import { paragraph } from "./prose";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { ContactForm } from "./ContactForm";
import { uiStringsFor } from "@/lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export default function ContactPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language);
  const sections = content.sections ?? [];
  const cardSections = sections.filter((section) => section.items?.length);
  const proseSections = sections.filter((section) => !section.items?.length);
  const closingCta = content.ctas[0];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <HeroTool title={content.h1} intro={paragraph(content.heroText)}>
          <div id="contact-form">
            <ContactForm t={t} path={route.path} />
          </div>
        </HeroTool>

        {cardSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body}>
            <Cards className="ss-cards-prose">
              {(section.items ?? []).map((item) => (
                <article className="ss-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{inline(item.body)}</p>
                </article>
              ))}
            </Cards>
          </Section>
        ))}

        {proseSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} lead={section.body} />
        ))}

        {route.lastModified ? (
          <Section id="contact-updated">
            <p className="ss-legal-date">
              {t.legalUpdated} <time dateTime={route.lastModified}>{route.lastModified}</time>
            </p>
          </Section>
        ) : null}

        <Closing
          id="write-the-report"
          title={t.contactClosingTitle}
          line={t.contactClosingLine}
          action={
            <div className="ss-closing-actions">
              <a className="ss-primary" href="#contact-form">{t.contactSubmit}</a>
              {closingCta ? (
                <a className="ss-secondary" href={closingCta.href}>{closingCta.label}</a>
              ) : null}
            </div>
          }
        />
      </main>
      <SiteFooter config={config} />
    </>
  );
}
