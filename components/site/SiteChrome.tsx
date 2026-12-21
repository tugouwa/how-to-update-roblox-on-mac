"use client";

// The site's shared chrome: the header and footer every page renders. The
// header is a client component so aria-current comes from the real URL via
// usePathname, not from each page passing its path; currentPath stays an
// optional prop (a page may pass it, it is only a fallback). The footer lists
// the config's link groups and the owner's small print. The kit's
// <SiteEvents /> mounts here so every page reports its view once.

import { usePathname } from "next/navigation";
import { SiteEvents } from "../SiteEvents";
import type { SiteConfig } from "../../lib/site-config";
import { uiStringsFor } from "../../lib/ui-strings";

type ChromeProps = {
  config: SiteConfig;
  /** Optional: a page may pass its route path. aria-current never depends on it. */
  currentPath?: string;
};

/** Trailing-slash-proof comparison: "/" and "/updates/" match "/updates". */
function norm(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteHeader({ config, currentPath }: ChromeProps) {
  const t = uiStringsFor(config.language);
  const pathname = usePathname();
  const active = pathname
    ? norm(pathname)
    : currentPath
      ? norm(currentPath)
      : undefined;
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
              <a
                key={link.href}
                href={link.href}
                aria-current={
                  active !== undefined && norm(link.href) === active ? "page" : undefined
                }
              >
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
