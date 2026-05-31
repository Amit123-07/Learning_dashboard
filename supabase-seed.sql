-- Run this in your Supabase SQL Editor
-- Go to: https://app.supabase.com → Your Project → SQL Editor

-- 1. Create the courses table
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

-- 2. Enable Row Level Security (RLS)
alter table courses enable row level security;

-- 3. Allow public read (anon key) — adjust for production!
create policy "Allow public read" on courses
  for select using (true);

-- 4. Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 58, 'Brain'),
  ('Web Security & OWASP Top 10', 42, 'Shield'),
  ('System Design Mastery', 20, 'Server');
