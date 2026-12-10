-- Shared comments and like counts. No emails, addresses, or account ids.
CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  clip_id TEXT NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS comments_clip ON comments (clip_id, created_at);

CREATE TABLE IF NOT EXISTS likes (
  clip_id TEXT PRIMARY KEY,
  count INTEGER NOT NULL
);
