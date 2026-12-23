-- Physio Academy initial relational schema
-- Apply in Supabase SQL Editor or with Supabase CLI migrations.
create extension if not exists pgcrypto;

create type public.content_status as enum ('draft','in_review','needs_revision','approved','published','archived');
create type public.user_role as enum ('member','editor','medical_reviewer','administrator');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_locale text not null default 'ar' check (preferred_locale in ('ar','en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.user_role not null default 'member',
  primary key (user_id, role)
);

create table public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  slug text not null,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  unique (learning_path_id, slug)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  slug text not null,
  difficulty text check (difficulty in ('introductory','intermediate','advanced')),
  estimated_minutes int,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  version int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (module_id, slug)
);

create table public.content_translations (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('learning_path','module','lesson','topic','specialty','condition','page')),
  entity_id uuid not null,
  locale text not null check (locale in ('ar','en')),
  title text not null,
  summary text,
  body jsonb not null default '{}'::jsonb,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (entity_type, entity_id, locale)
);

create table public.topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  parent_id uuid references public.topics(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.content_relations (
  id uuid primary key default gen_random_uuid(),
  source_type text not null,
  source_id uuid not null,
  target_type text not null,
  target_id uuid not null,
  relation_type text not null,
  unique (source_type, source_id, target_type, target_id, relation_type)
);

create table public.specialties (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  status public.content_status not null default 'draft'
);

create table public.conditions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  specialty_id uuid references public.specialties(id) on delete set null,
  body_region text,
  status public.content_status not null default 'draft'
);

create table public.references (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authors text,
  publication_year int,
  source_name text,
  doi text,
  pmid text,
  url text,
  reference_type text,
  accessed_at date,
  created_at timestamptz not null default now()
);

create table public.content_references (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  reference_id uuid not null references public.references(id) on delete cascade,
  citation_note text,
  unique (entity_type, entity_id, reference_id)
);

create table public.review_records (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  reviewer_id uuid references auth.users(id) on delete set null,
  decision text not null check (decision in ('approved','needs_revision','rejected')),
  reviewer_credentials text,
  notes text,
  reviewed_at timestamptz not null default now()
);

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade,
  slug text not null unique,
  status public.content_status not null default 'draft'
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_type text not null default 'single_choice',
  options jsonb not null default '[]'::jsonb,
  answer_key jsonb,
  explanation jsonb not null default '{}'::jsonb,
  sort_order int not null default 0
);

create table public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'in_progress' check (status in ('not_started','in_progress','completed')),
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  last_position jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  score numeric(5,2),
  answers jsonb not null default '{}'::jsonb,
  completed_at timestamptz
);

create table public.bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null,
  entity_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (user_id, entity_type, entity_id)
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null,
  entity_id uuid not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null,
  alt_ar text,
  alt_en text,
  caption_ar text,
  caption_en text,
  license text,
  attribution text,
  created_at timestamptz not null default now()
);

-- Enable RLS on user-owned and editorial tables.
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.bookmarks enable row level security;
alter table public.notes enable row level security;

create policy "Users can read own profile" on public.profiles
for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users can read own roles" on public.user_roles
for select using (auth.uid() = user_id);

create policy "Users manage own lesson progress" on public.lesson_progress
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own quiz attempts" on public.quiz_attempts
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own bookmarks" on public.bookmarks
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own notes" on public.notes
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Public read policies for published content.
alter table public.learning_paths enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.content_translations enable row level security;
alter table public.specialties enable row level security;
alter table public.conditions enable row level security;
alter table public.references enable row level security;
alter table public.content_references enable row level security;
alter table public.quizzes enable row level security;
alter table public.questions enable row level security;
alter table public.media_assets enable row level security;
alter table public.review_records enable row level security;
alter table public.topics enable row level security;
alter table public.content_relations enable row level security;

create policy "Published paths are public" on public.learning_paths
for select using (status = 'published');
create policy "Published modules are public" on public.modules
for select using (status = 'published');
create policy "Published lessons are public" on public.lessons
for select using (status = 'published');
create policy "Translations for published content are public" on public.content_translations
for select using (
  (entity_type = 'learning_path' and exists (select 1 from public.learning_paths p where p.id = entity_id and p.status = 'published')) or
  (entity_type = 'module' and exists (select 1 from public.modules m where m.id = entity_id and m.status = 'published')) or
  (entity_type = 'lesson' and exists (select 1 from public.lessons l where l.id = entity_id and l.status = 'published'))
);
create policy "Published specialties are public" on public.specialties for select using (status = 'published');
create policy "Published conditions are public" on public.conditions for select using (status = 'published');
create policy "References are public" on public.references for select using (true);
create policy "Content references are public" on public.content_references for select using (true);
create policy "Published quizzes are public" on public.quizzes for select using (status = 'published');
create policy "Questions for published quizzes are public" on public.questions
for select using (exists (select 1 from public.quizzes q where q.id = quiz_id and q.status = 'published'));
create policy "Media assets are public" on public.media_assets for select using (true);
create policy "Topics are public" on public.topics for select using (true);
create policy "Content relations are public" on public.content_relations for select using (true);

-- Note: Do not expose answer_key in a public client query in production.
-- Move answer validation to a server-side function before publishing interactive quizzes.
