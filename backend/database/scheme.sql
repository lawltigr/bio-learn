CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    group_name TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);