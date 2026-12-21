import { SiteEvents } from "../SiteEvents";
import type { SiteConfig } from "../../lib/site-config";
import { uiStringsFor } from "../../lib/ui-strings";

// The site's shared chrome: the header and footer every page renders. The
// header keeps the brand (mark + name) on the left with the config's nav links
// beside it (aria-current marks the page you are on); the footer lists the
// config's link groups and the owner's small print. The kit's <SiteEvents />
// mounts here so every page reports its view once.

type ChromeProps = {
  config: SiteConfig;
  path?: string;
};

export function SiteHeader({ config, path = "/" }: ChromeProps) {
  const t = uiStringsFor(config.language);
  return (
    <>
      <a className="ss-skip" href="#main">{t.skipToContent}</a>
      <header className="ss-header ss-lines" data-chrome="site">
        <SiteEvents />
        <div className="ss-header-row">
          <a className="ss-brand" href="/" aria-label={`${config.brandName} — home`}>
            {config.brandLogo ? (
              <span className="ss-brand-mark" aria-hidden="true">
                <img src={config.brandLogo} alt="" width={30} height={30} />
              </span>
            ) : null}
            <span className="ss-brand-name">{config.brandName}</span>
          </a>
          <nav className="ss-header-nav" aria-label={t.primaryNav}>
            {config.nav.map((link) => (
              <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ config }: ChromeProps) {
  const groups = config.footerGroups ?? [];
  return (
    <footer className="ss-footer ss-lines" data-chrome="site">
      <SiteEvents />
      <div className="ss-container">
        <div className="ss-footer-columns">
          {groups.map((group) => (
            <div className="ss-footer-group" key={group.title}>
              <h2 className="ss-footer-title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ss-footer-small">
          <p>{config.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
