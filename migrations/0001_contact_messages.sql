-- Contact form storage for POST /api/_site/contact (the site's only API,
-- backend contract: shipsite_contact_messages, binding DB). One row per
-- accepted submission; the Worker rate-limits before it writes.
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);
