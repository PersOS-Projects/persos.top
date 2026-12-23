CREATE TABLE IF NOT EXISTS public.forum_owners (
  user_id TEXT PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
