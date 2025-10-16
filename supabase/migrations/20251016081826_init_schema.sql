-- Users
create table public.users (
  id uuid primary key,
  email text not null unique,
  display_name text,
  role text not null,              -- admin | dev | qa | pm
  created_at timestamptz not null default now()
);

create index idx_users_role_created on public.users(role, created_at);

-- Projects
create table public.projects (
  id uuid primary key,
  owner_id uuid not null references public.users(id) on delete restrict,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create index idx_projects_owner_created on public.projects(owner_id, created_at);

-- Prompts
create table public.prompts (
  id uuid primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  title text,
  body text not null,
  tags text,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index idx_prompts_project_created on public.prompts(project_id, created_at);

-- Runs
create table public.runs (
  id uuid primary key,
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  run_type text not null,          -- generate_uc | gen_sequence | unit_test | code_review
  input_json jsonb,
  output_json jsonb,
  status text not null default 'queued',  -- queued | running | done | failed
  duration_ms int,
  created_at timestamptz default now()
);

create index idx_runs_prompt on public.runs(prompt_id);
create index idx_runs_status_created on public.runs(status, created_at);

-- Artifacts
create table public.artifacts (
  id uuid primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  run_id uuid references public.runs(id) on delete set null,
  kind text not null,              -- uc | sequence | test_matrix | report
  uri text not null,               -- link S3/R2
  meta jsonb,
  created_at timestamptz default now()
);

create index idx_artifacts_project_kind on public.artifacts(project_id, kind);
create index idx_artifacts_run on public.artifacts(run_id);

-- Test Cases
create table public.test_cases (
  id uuid primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  area text,                       -- API | UI | Auth | Payment
  preconditions text,
  steps text,
  expected text,
  priority text,                   -- P0 | P1 | P2
  owner uuid references public.users(id) on delete set null,
  created_at timestamptz default now()
);

create index idx_test_cases_project_priority on public.test_cases(project_id, priority);

-- Tasks
create table public.tasks (
  id uuid primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  type text not null,              -- feature | bug | doc | infra
  status text not null default 'todo', -- todo | doing | review | done
  assignee uuid references public.users(id) on delete set null,
  estimate_pt int,                 -- story points
  due_date date,
  created_at timestamptz default now()
);

create index idx_tasks_project_status on public.tasks(project_id, status);
create index idx_tasks_project_priority_due on public.tasks(project_id, due_date);
create index idx_tasks_assignee_status on public.tasks(assignee, status);