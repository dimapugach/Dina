-- ════════════════════════════════════════════════════════════════════
--  Dina Griman website — initial schema
--  Run in Supabase: SQL Editor → paste → Run   (or `supabase db push`)
--  Security model:
--   • Public visitors NEVER access tables directly. All public writes go
--     through Next.js API routes (server-side validation, rate limiting,
--     spam checks) using the service-role key.
--   • Staff access the admin panel with their own session; Row Level
--     Security enforces roles AND requires 2FA (JWT aal = 'aal2').
-- ════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- ── Staff & roles ───────────────────────────────────────────────────
create table public.staff (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  role        text not null check (role in ('owner','admin','editor','viewer')),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create or replace function public.role_rank(r text) returns int
language sql immutable as $$
  select case r when 'owner' then 4 when 'admin' then 3 when 'editor' then 2 when 'viewer' then 1 else 0 end
$$;

-- True when the current user is active staff with at least `min_role`
-- AND signed in with two-factor authentication.
create or replace function public.has_role(min_role text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.staff s
    where s.user_id = auth.uid()
      and s.active
      and public.role_rank(s.role) >= public.role_rank(min_role)
  ) and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;

-- Used before 2FA is completed (to show the MFA screen only to staff)
create or replace function public.is_staff_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff s where s.user_id = auth.uid() and s.active)
$$;

-- ── Leads (quote / contact / travel / visitors / super visa) ───────
create type public.lead_status as enum
  ('new','contacted','consultation_scheduled','in_progress','completed','closed');

create table public.leads (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  source            text not null check (source in ('quote','contact','calculator','travel','visitors','super_visa','booking')),
  first_name        text not null check (char_length(first_name) between 1 and 60),
  last_name         text not null check (char_length(last_name) between 1 and 60),
  email             text not null check (char_length(email) <= 254),
  phone             text not null check (char_length(phone) <= 30),
  province          text check (province in ('MB','SK','AB','BC','ON','NB','NS','OTHER')),
  insurance_type    text,
  preferred_language text check (preferred_language in ('en','ru','he')),
  contact_method    text check (contact_method in ('phone','email','text','any')),
  locale            text check (locale in ('en','ru','he')),
  message_enc       text,             -- AES-256-GCM encrypted free text
  details           jsonb not null default '{}'::jsonb, -- non-sensitive structured data (trip dates, coverage wanted…)
  status            public.lead_status not null default 'new',
  consent_contact   boolean not null,
  consent_text      text not null,
  consent_at        timestamptz not null default now(),
  ip_hash           text,
  internal_notes_enc text
);
create index leads_created_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);

-- ── Consultations ──────────────────────────────────────────────────
create table public.consultations (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  lead_id           uuid references public.leads(id) on delete set null,
  first_name        text not null,
  last_name         text not null,
  email             text not null,
  phone             text not null,
  insurance_type    text,
  language          text not null check (language in ('en','ru','he')),
  format            text not null check (format in ('phone','video','in_person')),
  starts_at         timestamptz not null,
  ends_at           timestamptz not null,
  client_timezone   text not null,
  status            text not null default 'scheduled' check (status in ('scheduled','cancelled','completed','no_show')),
  manage_token_hash text not null unique,
  google_event_id   text,
  reminder_sent_at  timestamptz,
  message_enc       text,
  locale            text not null default 'en'
);
-- Prevent double booking of the same start time
create unique index consultations_no_double_booking on public.consultations (starts_at) where status = 'scheduled';
create index consultations_starts_idx on public.consultations (starts_at);

-- Weekly availability (broker's time zone, see site_settings.booking.timezone)
create table public.availability_rules (
  id         serial primary key,
  weekday    int  not null check (weekday between 0 and 6), -- 0 = Sunday
  start_time time not null,
  end_time   time not null check (end_time > start_time)
);
create table public.blocked_dates (
  day    date primary key,
  reason text
);

-- ── Reviews (Google via API, or verified reviews added manually) ───
create table public.reviews (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  author_name  text not null,
  rating       int check (rating between 1 and 5),
  body         text not null,
  review_date  date,
  source       text not null default 'google' check (source in ('google','facebook','email','other')),
  source_url   text,
  language     text check (language in ('en','ru','he')),
  verified_by  text,        -- who verified the review exists at the source
  approved     boolean not null default false,
  sort_order   int not null default 0
);

-- ── Blog / news / tips / videos ────────────────────────────────────
create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null check (slug ~ '^[a-z0-9-]+$'),
  locale          text not null check (locale in ('en','ru','he')),
  title           text not null,
  excerpt         text,
  body            text not null default '',   -- Markdown (raw HTML is not rendered)
  category        text not null default 'guides' check (category in ('guides','life','health','travel','immigration','news','tips','video')),
  cover_url       text,
  video_url       text,
  status          text not null default 'draft' check (status in ('draft','published')),
  legal_reviewed  boolean not null default false,
  published_at    timestamptz,
  seo_title       text,
  seo_description text,
  updated_at      timestamptz not null default now(),
  unique (slug, locale)
);

-- ── Editable content ───────────────────────────────────────────────
create table public.site_settings (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);
create table public.translation_overrides (
  locale     text not null check (locale in ('en','ru','he')),
  key        text not null,
  value      text not null,
  updated_at timestamptz not null default now(),
  primary key (locale, key)
);
create table public.service_settings (
  slug       text primary key,
  enabled    boolean not null default true,
  sort_order int not null default 0
);

-- ── Analytics (first-party, aggregate only — no personal data) ─────
create table public.page_views (
  day    date not null,
  path   text not null,
  locale text not null,
  views  int  not null default 0,
  primary key (day, path, locale)
);

-- ── Security: rate limiting & audit log ────────────────────────────
create table public.rate_limits (
  key          text primary key,
  window_start timestamptz not null,
  hits         int not null
);
create table public.audit_log (
  id          bigserial primary key,
  at          timestamptz not null default now(),
  actor_id    uuid,
  actor_email text,
  action      text not null,
  entity      text,
  entity_id   text,
  details     jsonb
);
create index audit_at_idx on public.audit_log (at desc);

create table public.report_log (
  id           bigserial primary key,
  sent_at      timestamptz not null default now(),
  period_start timestamptz not null,
  period_end   timestamptz not null,
  recipients   text[] not null,
  trigger      text not null check (trigger in ('schedule','manual'))
);

-- ── Functions used by the server (service role only) ───────────────
create or replace function public.hit_rate_limit(p_key text, p_window_seconds int, p_max int)
returns boolean language plpgsql security definer set search_path = public as $$
declare r public.rate_limits;
begin
  insert into public.rate_limits as rl (key, window_start, hits) values (p_key, now(), 1)
  on conflict (key) do update set
    hits = case when rl.window_start < now() - make_interval(secs => p_window_seconds) then 1 else rl.hits + 1 end,
    window_start = case when rl.window_start < now() - make_interval(secs => p_window_seconds) then now() else rl.window_start end
  returning * into r;
  return r.hits <= p_max;
end $$;

create or replace function public.track_page_view(p_path text, p_locale text)
returns void language sql security definer set search_path = public as $$
  insert into public.page_views (day, path, locale, views)
  values ((now() at time zone 'America/Winnipeg')::date, left(p_path, 200), p_locale, 1)
  on conflict (day, path, locale) do update set views = public.page_views.views + 1
$$;

revoke all on function public.hit_rate_limit(text,int,int) from public, anon, authenticated;
revoke all on function public.track_page_view(text,text) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text,int,int) to service_role;
grant execute on function public.track_page_view(text,text) to service_role;

-- updated_at triggers
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger leads_touch before update on public.leads for each row execute function public.touch_updated_at();
create trigger consultations_touch before update on public.consultations for each row execute function public.touch_updated_at();
create trigger posts_touch before update on public.posts for each row execute function public.touch_updated_at();

-- ── Row Level Security ─────────────────────────────────────────────
alter table public.staff                 enable row level security;
alter table public.leads                 enable row level security;
alter table public.consultations         enable row level security;
alter table public.availability_rules    enable row level security;
alter table public.blocked_dates         enable row level security;
alter table public.reviews               enable row level security;
alter table public.posts                 enable row level security;
alter table public.site_settings         enable row level security;
alter table public.translation_overrides enable row level security;
alter table public.service_settings      enable row level security;
alter table public.page_views            enable row level security;
alter table public.rate_limits           enable row level security;
alter table public.audit_log             enable row level security;
alter table public.report_log            enable row level security;

-- staff: every staff member can see the team (after 2FA); only owners manage it
create policy staff_self   on public.staff for select using (user_id = auth.uid());
create policy staff_read   on public.staff for select using (public.has_role('viewer'));
create policy staff_write  on public.staff for all    using (public.has_role('owner')) with check (public.has_role('owner'));

-- client data: viewers read, admins change
create policy leads_read   on public.leads for select using (public.has_role('viewer'));
create policy leads_write  on public.leads for update using (public.has_role('admin')) with check (public.has_role('admin'));
create policy leads_delete on public.leads for delete using (public.has_role('admin'));
create policy cons_read    on public.consultations for select using (public.has_role('viewer'));
create policy cons_write   on public.consultations for update using (public.has_role('admin')) with check (public.has_role('admin'));
create policy cons_delete  on public.consultations for delete using (public.has_role('admin'));
create policy avail_read   on public.availability_rules for select using (public.has_role('viewer'));
create policy avail_write  on public.availability_rules for all using (public.has_role('admin')) with check (public.has_role('admin'));
create policy blocked_read on public.blocked_dates for select using (public.has_role('viewer'));
create policy blocked_write on public.blocked_dates for all using (public.has_role('admin')) with check (public.has_role('admin'));

-- content: editors and above
create policy reviews_read  on public.reviews for select using (public.has_role('viewer'));
create policy reviews_write on public.reviews for all using (public.has_role('editor')) with check (public.has_role('editor'));
create policy posts_read    on public.posts for select using (public.has_role('viewer'));
create policy posts_write   on public.posts for all using (public.has_role('editor')) with check (public.has_role('editor'));
create policy tr_read       on public.translation_overrides for select using (public.has_role('viewer'));
create policy tr_write      on public.translation_overrides for all using (public.has_role('editor')) with check (public.has_role('editor'));
create policy svc_read      on public.service_settings for select using (public.has_role('viewer'));
create policy svc_write     on public.service_settings for all using (public.has_role('editor')) with check (public.has_role('editor'));
create policy settings_read  on public.site_settings for select using (public.has_role('viewer'));
create policy settings_write on public.site_settings for all using (public.has_role('editor')) with check (public.has_role('editor'));

create policy pv_read     on public.page_views for select using (public.has_role('viewer'));
create policy audit_read  on public.audit_log for select using (public.has_role('admin'));
create policy audit_insert on public.audit_log for insert with check (public.has_role('viewer') and actor_id = auth.uid());
create policy report_read on public.report_log for select using (public.has_role('admin'));
-- rate_limits: no policies → only the service role can touch it

-- ── Storage bucket for website photos (public read, staff write) ───
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy media_staff_insert on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.has_role('editor'));
create policy media_staff_update on storage.objects for update to authenticated using (bucket_id = 'media' and public.has_role('editor'));
create policy media_staff_delete on storage.objects for delete to authenticated using (bucket_id = 'media' and public.has_role('editor'));

-- ── Defaults (edit in the admin panel) ─────────────────────────────
insert into public.site_settings (key, value) values
 ('contact', '{"phone":"","email":"","address":"","city":"Winnipeg, Manitoba","hours":{"en":"","ru":"","he":""},"mapEmbedQuery":"","confirmed":false}'),
 ('social', '{"facebook":"https://www.facebook.com/dina.griman","linkedin":"https://ca.linkedin.com/in/dina-griman-029ba4b0","instagram":"","youtube":""}'),
 ('media', '{"heroPhoto":"","aboutPhoto":"","ogImage":""}'),
 ('licensing', '{"provinces":["MB","SK","AB","BC","ON","NB","NS"],"licenceNumbers":{},"verifiedAt":null}'),
 ('notifications', '{"leadEmails":[],"sendClientConfirmations":true}'),
 ('reports', '{"frequency":"weekly","weekday":1,"recipients":[],"lastSentAt":null}'),
 ('booking', '{"enabled":true,"timezone":"America/Winnipeg","slotMinutes":30,"bufferMinutes":15,"minNoticeHours":24,"maxDaysAhead":45,"formats":["phone","video"],"inPersonAddress":""}'),
 ('retention', '{"leadMonths":24,"auditMonths":36}')
on conflict (key) do nothing;

insert into public.availability_rules (weekday, start_time, end_time) values
 (1,'10:00','17:00'),(2,'10:00','17:00'),(3,'10:00','17:00'),(4,'10:00','17:00'),(5,'10:00','14:00');

insert into public.service_settings (slug, sort_order) values
 ('life-insurance',1),('critical-illness-insurance',2),('disability-insurance',3),('health-dental-insurance',4),
 ('travel-insurance',5),('visitors-to-canada-insurance',6),('super-visa-insurance',7)
on conflict do nothing;
