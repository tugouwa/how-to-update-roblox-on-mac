"use client";

// The contact form: the page's working tool. It posts to the site's own
// Worker (POST /api/_site/contact), which keeps the message in the site's D1
// table and answers; the status line says whether the message was stored.

import { useState } from "react";
import type { FormEvent } from "react";
import type { UiStrings } from "@/lib/ui-strings";

type Status = { ok: boolean; text: string } | null;

export function ContactForm({ t, path }: { t: UiStrings; path?: string }) {
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!message || !email) {
      setStatus({ ok: false, text: t.contactStatusInvalid });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? "").trim(),
          email,
          message,
          path: path ?? "/contact/",
        }),
      });
      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null;
      if (response.ok && payload?.ok) {
        setStatus({ ok: true, text: t.contactStatusSent });
        form.reset();
      } else {
        setStatus({ ok: false, text: payload?.message ?? t.contactStatusError });
      }
    } catch {
      setStatus({ ok: false, text: t.contactStatusError });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="ss-form-panel" data-shipsite-contact="" onSubmit={submit} noValidate>
      <div className="ss-form-field">
        <label htmlFor="contact-name">{t.contactName}</label>
        <input id="contact-name" className="ss-input" type="text" name="name" autoComplete="name" />
      </div>
      <div className="ss-form-field">
        <label htmlFor="contact-email">{t.contactEmail}</label>
        <input
          id="contact-email"
          className="ss-input"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={t.contactEmailPlaceholder}
        />
      </div>
      <div className="ss-form-field">
        <label htmlFor="contact-message">{t.contactMessage}</label>
        <textarea
          id="contact-message"
          className="ss-textarea"
          name="message"
          required
          placeholder={t.contactMessagePlaceholder}
        />
      </div>
      <button type="submit" className="ss-primary" disabled={busy} aria-busy={busy}>
        {busy ? t.contactSending : t.contactSubmit}
      </button>
      <p
        className="ss-form-status"
        data-shipsite-status=""
        role="status"
        aria-live="polite"
        data-ok={status ? String(status.ok) : undefined}
      >
        {status?.text ?? ""}
      </p>
      <p className="ss-form-note">
        {t.contactFormNote} <a href="/privacy/">{t.contactPrivacyLink}</a>
      </p>
    </form>
  );
}
