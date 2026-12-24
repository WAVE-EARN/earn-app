-- =====================================================================
--  EARN Deliverable Tracker — database setup
--  WAVE Foundation · Package S-14 (Sylhet) + S-9.3 (Chattogram)
--  WAVE's own share only. DAM's share is not tracked here.
--
--  HOW TO RUN
--    Supabase → SQL Editor → New query → paste all of this → Run
--    Takes about 10 seconds. Safe to run again.
--
--  FIVE TABLES
--    profiles   — who may open the app, and what they may see
--    progress   — achievement against each deliverable indicator
--    vltc       — the five set-up gates of each training centre
--    cohort     — training → work → still earning
--    safeguard  — PSEA / SHE cases and the acknowledgement clock
--
--  Upazila names, milestone dates and ToR indicator weights never
--  change, so they live in the app itself, not in the database.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PROFILES
--    'mgmt'  = ED, senior management, safeguarding focal
--    'field' = upazila and partner staff
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  role        text not null default 'field' check (role in ('mgmt','field')),
  created_at  timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_mgmt()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'mgmt');
$$;


-- ---------------------------------------------------------------------
-- 2. PROGRESS — the heart of the tracker
--    One row per package, per bi-annual deliverable, per ToR indicator.
--    The indicator list and its weights come from the ToR and live in
--    the app; only the numbers are kept here.
--
--    milestone : d1 … d6   (Bi-annual Report 1 … 6)
--    indicator : the ToR indicator key, e.g. 'enrolled', 'vltc_setup'
-- ---------------------------------------------------------------------
create table if not exists public.progress (
  id          bigint generated always as identity primary key,
  package     text not null check (package in ('s14','s93')),
  milestone   text not null check (milestone in ('d1','d2','d3','d4','d5','d6')),
  indicator   text not null,
  target      numeric not null default 0,
  achieved    numeric not null default 0,
  note        text,
  updated_by  text,
  updated_at  timestamptz not null default now(),
  unique (package, milestone, indicator)
);


-- ---------------------------------------------------------------------
-- 3. VLTC — the five gates before a centre can run training
-- ---------------------------------------------------------------------
create table if not exists public.vltc (
  code        text primary key,                 -- S147, C032
  package     text not null check (package in ('s14','s93')),
  upazila     text not null,
  union_name  text,
  site        boolean not null default false,
  rent        boolean not null default false,
  trainer     boolean not null default false,
  trade       boolean not null default false,
  equipment   boolean not null default false,
  updated_by  text,
  updated_at  timestamptz not null default now()
);
create index if not exists vltc_pkg_idx on public.vltc (package, upazila);


-- ---------------------------------------------------------------------
-- 4. COHORT — one row per training batch
--    Women are counted separately because ≥60% of beneficiaries are
--    women, and because the share of women employed in non-stereotype
--    trades carries half the weight of the final deliverable.
-- ---------------------------------------------------------------------
create table if not exists public.cohort (
  id            bigint generated always as identity primary key,
  package       text not null check (package in ('s14','s93')),
  upazila       text not null,
  vltc_code     text,
  trade         text,
  non_stereo    boolean not null default false,  -- trade counts as non-stereotype
  batch         text,
  end_date      date,
  trained_f     integer not null default 0,
  trained_m     integer not null default 0,
  placed_f      integer not null default 0,
  placed_m      integer not null default 0,
  earning12_f   integer not null default 0,      -- still earning at one-year follow-up
  earning12_m   integer not null default 0,
  updated_by    text,
  updated_at    timestamptz not null default now()
);
create index if not exists cohort_pkg_idx on public.cohort (package, upazila);


-- ---------------------------------------------------------------------
-- 5. SAFEGUARD — PSEA and SHE cases
--
--    NO NAMES. NO IDENTITIES. NO CONTACT DETAILS.
--    This records that a case exists and how quickly it was handled.
--    Who was involved stays in the safeguarding focal's own locked
--    file, off this system. That is survivor-centred practice and it
--    is what protects WAVE under any audit.
--
--    Two separate clocks, because they are not the same duty:
--      acknowledged_at — acknowledgement of receipt, within 24 hours
--      closed_at       — resolution, per the policy timeline
-- ---------------------------------------------------------------------
create table if not exists public.safeguard (
  id              bigint generated always as identity primary key,
  ref             text unique,
  package         text not null check (package in ('s14','s93')),
  upazila         text,
  category        text not null
                  check (category in ('sea','sh','child','other_gbv','grievance')),
  severity        text not null default 'moderate'
                  check (severity in ('critical','high','moderate')),
  channel         text,
  reported_at     timestamptz not null default now(),
  acknowledged_at timestamptz,
  closed_at       timestamptz,
  status          text not null default 'reported'
                  check (status in ('reported','acknowledged','referred','actioned','closed')),
  focal           text,
  note            text,
  created_at      timestamptz not null default now()
);
create index if not exists sg_idx on public.safeguard (package, reported_at desc);


-- =====================================================================
--  WHO CAN SEE WHAT
--  Row Level Security is on everywhere. The app's code is public on
--  GitHub, so nothing is readable without signing in.
-- =====================================================================

alter table public.profiles  enable row level security;
alter table public.progress  enable row level security;
alter table public.vltc      enable row level security;
alter table public.cohort    enable row level security;
alter table public.safeguard enable row level security;

drop policy if exists p_profiles_read on public.profiles;
create policy p_profiles_read on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_mgmt());

drop policy if exists p_profiles_self on public.profiles;
create policy p_profiles_self on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Operational tables: anyone signed in may read and write.
do $$
declare t text;
begin
  foreach t in array array['progress','vltc','cohort'] loop
    execute format('drop policy if exists %I on public.%I', 'p_'||t||'_r', t);
    execute format('create policy %I on public.%I for select to authenticated using (true)', 'p_'||t||'_r', t);
    execute format('drop policy if exists %I on public.%I', 'p_'||t||'_i', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (true)', 'p_'||t||'_i', t);
    execute format('drop policy if exists %I on public.%I', 'p_'||t||'_u', t);
    execute format('create policy %I on public.%I for update to authenticated using (true)', 'p_'||t||'_u', t);
  end loop;
end $$;

-- Safeguarding: management and the safeguarding focal only.
drop policy if exists p_sg_r on public.safeguard;
create policy p_sg_r on public.safeguard for select to authenticated using (public.is_mgmt());
drop policy if exists p_sg_i on public.safeguard;
create policy p_sg_i on public.safeguard for insert to authenticated with check (public.is_mgmt());
drop policy if exists p_sg_u on public.safeguard;
create policy p_sg_u on public.safeguard for update to authenticated using (public.is_mgmt());


-- =====================================================================
--  DONE.
--
--  NEXT TWO STEPS IN SUPABASE
--  1. Authentication → Users → Add user  (email + password) for yourself.
--  2. Run the line below once, with your own email, to make yourself
--     management. Without it you will not see the safeguarding screen.
--
--     update public.profiles set role = 'mgmt'
--     where id = (select id from auth.users where email = 'you@example.com');
-- =====================================================================
