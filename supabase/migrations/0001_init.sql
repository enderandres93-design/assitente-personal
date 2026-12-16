-- Asistente Personal IA · Etapa 1: esquema inicial + RLS
create extension if not exists pgcrypto;

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- Perfiles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) <= 60),
  assistant_name text not null default 'Asistente' check (char_length(assistant_name) between 1 and 40),
  locale text not null default 'es-CO' check (locale in ('es-CO','es','en-US')),
  timezone text not null default 'America/Bogota',
  voice_enabled boolean not null default true,
  onboarded boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();

-- Crea el perfil al registrarse
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into public.profiles (id) values (new.id) on conflict do nothing; return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- Conversaciones ----------
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Nueva conversación',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant','system-safe')),
  content text not null check (char_length(content) <= 8000),
  metadata jsonb not null default '{}'::jsonb check (pg_column_size(metadata) <= 4096),
  created_at timestamptz not null default now()
);
create index messages_conv_idx on public.messages (conversation_id, created_at);

-- ---------- Tareas, recordatorios, agenda ----------
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  description text check (description is null or char_length(description) <= 2000),
  status text not null default 'pending' check (status in ('pending','completed','cancelled')),
  priority text check (priority in ('low','medium','high')),
  due_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index tasks_user_due_idx on public.tasks (user_id, due_at);
create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  remind_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled','delivered','dismissed','cancelled')),
  related_task_id uuid references public.tasks(id) on delete set null,
  created_at timestamptz not null default now()
);
create index reminders_user_at_idx on public.reminders (user_id, remind_at);
create table public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  description text check (description is null or char_length(description) <= 2000),
  starts_at timestamptz not null, ends_at timestamptz,
  timezone text not null default 'America/Bogota',
  source text not null default 'internal' check (source in ('internal','external')),
  created_at timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);
create index events_user_start_idx on public.calendar_events (user_id, starts_at);

-- ---------- Memoria explícita ----------
create table public.explicit_memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  memory_text text not null check (char_length(memory_text) between 1 and 1000),
  category text not null default 'general',
  consented_at timestamptz not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

-- ---------- Acciones y actividad ----------
create table public.action_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  action_type text not null,
  payload jsonb not null default '{}'::jsonb check (pg_column_size(payload) <= 8192),
  status text not null default 'draft' check (status in ('draft','awaiting_confirmation','executing','succeeded','failed','cancelled')),
  confirmation_at timestamptz, provider_reference text, result_summary text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index actions_user_status_idx on public.action_requests (user_id, status);
create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null, summary text not null, status text not null,
  created_at timestamptz not null default now()
);
create index activity_user_idx on public.activity_logs (user_id, created_at desc);

-- updated_at automático
do $$ declare t text; begin
  foreach t in array array['conversations','tasks','explicit_memories','action_requests'] loop
    execute format('create trigger %I before update on public.%I for each row execute function public.set_updated_at()', t||'_updated', t);
  end loop; end $$;

-- ---------- Row Level Security: cada usuario solo ve lo suyo ----------
alter table public.profiles enable row level security;
create policy profiles_select_own on public.profiles for select using (auth.uid() = id);
create policy profiles_update_own on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

do $$ declare t text; begin
  -- CRUD completo sobre lo propio
  foreach t in array array['conversations','tasks','reminders','calendar_events','explicit_memories'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select using (auth.uid() = user_id)', t||'_select_own', t);
    execute format('create policy %I on public.%I for insert with check (auth.uid() = user_id)', t||'_insert_own', t);
    execute format('create policy %I on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id)', t||'_update_own', t);
    execute format('create policy %I on public.%I for delete using (auth.uid() = user_id)', t||'_delete_own', t);
  end loop;
  -- Solo lectura y alta (el registro de actividad es inmutable para el usuario)
  execute 'alter table public.activity_logs enable row level security';
  execute 'create policy activity_select_own on public.activity_logs for select using (auth.uid() = user_id)';
  execute 'create policy activity_insert_own on public.activity_logs for insert with check (auth.uid() = user_id)';
end $$;

-- Mensajes: además de ser del usuario, la conversación debe ser suya
alter table public.messages enable row level security;
create policy messages_select_own on public.messages for select using (auth.uid() = user_id);
create policy messages_insert_own on public.messages for insert with check (
  auth.uid() = user_id and exists (select 1 from public.conversations c where c.id = conversation_id and c.user_id = auth.uid()));
create policy messages_delete_own on public.messages for delete using (auth.uid() = user_id);

-- Acciones externas: el usuario puede crear borradores y cancelar, pero NUNCA marcarlas como completadas.
-- Los estados executing/succeeded/failed los escribe solo el servidor con la service role (Etapa 6).
alter table public.action_requests enable row level security;
create policy actions_select_own on public.action_requests for select using (auth.uid() = user_id);
create policy actions_insert_own on public.action_requests for insert with check (auth.uid() = user_id and status in ('draft','awaiting_confirmation'));
create policy actions_update_own on public.action_requests for update using (auth.uid() = user_id) with check (auth.uid() = user_id and status in ('draft','awaiting_confirmation','cancelled'));
