-- v2 of the contact form's storage (the site's only API, backend contract:
-- shipsite_contact_messages, binding DB). One row per accepted submission,
-- keyed "msg_" + 16 hex, with the page path and one payload JSON (name,
-- email, message) the owner's inbox reads; created_at comes from the clock.
-- 0001 held flat name/email/message columns, so the table is recreated.
DROP TABLE IF EXISTS shipsite_contact_messages;
CREATE TABLE shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
