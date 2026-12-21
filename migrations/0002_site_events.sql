-- First-party measurement storage for POST /api/_site/events (backend
-- contract: shipsite_site_events, binding DB). One row per accepted event
-- {name, path, props, sid} the page's measurement kit sends; writes are
-- best-effort and never block the visitor's tool run.
CREATE TABLE IF NOT EXISTS shipsite_site_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  path TEXT,
  sid TEXT,
  props TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_site_events_name ON shipsite_site_events (name);
