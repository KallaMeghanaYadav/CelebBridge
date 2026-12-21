-- CelebBridge schema. Run in the Supabase SQL editor.
-- Assumes public.celebrities exists (id, name, category, image_url, location,
-- experience, price, availability, status, description, created_at).
-- If celebrities.id is not uuid, change the celebrity_id column types below.

-- ───────── profiles (one per auth user, holds the role) ─────────
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'user' check (role in ('user','celebrity','admin')),
  name       text,
  email      text,
  phone      text,
  status     text not null default 'Active' check (status in ('Active','Pending','Inactive')),
  created_at timestamptz not null default now()
);

-- If a profiles table already existed (e.g. from a Supabase starter), the
-- create above was skipped, so make sure every column we need is there.
alter table public.profiles add column if not exists role       text        not null default 'user';
alter table public.profiles add column if not exists name       text;
alter table public.profiles add column if not exists email      text;
alter table public.profiles add column if not exists phone      text;
alter table public.profiles add column if not exists status     text        not null default 'Active';
alter table public.profiles add column if not exists created_at timestamptz not null default now();

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('user','celebrity','admin'));
alter table public.profiles drop constraint if exists profiles_status_check;
alter table public.profiles add constraint profiles_status_check check (status in ('Active','Pending','Inactive'));

-- Give every existing auth user a profile row (role 'user').
insert into public.profiles (id, email)
select id, email from auth.users
on conflict (id) do nothing;

-- Auto-create a profile on signup. Role is ALWAYS 'user' here; promote
-- celebrities/admins from the admin API or SQL (never trust client metadata).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name, phone)
  values (new.id, new.email,
          new.raw_user_meta_data->>'name',
          new.raw_user_meta_data->>'phone');
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role helpers (security definer so policies can use them without recursion)
create or replace function public.current_role_name() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and status = 'Active'
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.current_role_name() = 'admin', false)
$$;

-- Prevent users changing their own role/status through the API.
create or replace function public.protect_profile_fields() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    new.role := old.role;
    new.status := old.status;
  end if;
  return new;
end $$;

drop trigger if exists protect_profile_fields on public.profiles;
create trigger protect_profile_fields before update on public.profiles
  for each row execute function public.protect_profile_fields();

alter table public.profiles enable row level security;
drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
drop policy if exists "profiles update own or admin" on public.profiles;
create policy "profiles update own or admin" on public.profiles
  for update using (auth.uid() = id or public.is_admin());

-- ───────── link celebrities to their login account ─────────
alter table public.celebrities add column if not exists user_id uuid references auth.users(id);
create unique index if not exists celebrities_user_id_key on public.celebrities(user_id);

create or replace function public.owns_celebrity(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.celebrities where id = cid and user_id = auth.uid())
$$;

alter table public.celebrities enable row level security;
drop policy if exists "celebrities public read active" on public.celebrities;
create policy "celebrities public read active" on public.celebrities
  for select using (status = 'Active' or user_id = auth.uid() or public.is_admin());
drop policy if exists "celebrities owner or admin update" on public.celebrities;
create policy "celebrities owner or admin update" on public.celebrities
  for update using (user_id = auth.uid() or public.is_admin());
drop policy if exists "celebrities admin insert" on public.celebrities;
create policy "celebrities admin insert" on public.celebrities
  for insert with check (public.is_admin());

-- Owners may edit their profile but not status/user_id.
create or replace function public.protect_celebrity_fields() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    new.status := old.status;
    new.user_id := old.user_id;
  end if;
  return new;
end $$;
drop trigger if exists protect_celebrity_fields on public.celebrities;
create trigger protect_celebrity_fields before update on public.celebrities
  for each row execute function public.protect_celebrity_fields();

-- ───────── bookings ─────────
create table if not exists public.bookings (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  celebrity_id   uuid not null references public.celebrities(id),
  event_type     text not null,
  event_date     date not null,
  event_time     text,
  event_location text not null,
  budget         text,
  contact_number text not null check (contact_number ~ '^[0-9]{10}$'),
  requirements   text,
  status         text not null default 'Pending Review'
                 check (status in ('Pending Review','Confirmed','Rejected','Cancelled')),
  created_at     timestamptz not null default now()
);
create index if not exists bookings_user_idx on public.bookings(user_id);
create index if not exists bookings_celebrity_idx on public.bookings(celebrity_id);

alter table public.bookings enable row level security;
drop policy if exists "users read own bookings" on public.bookings;
drop policy if exists "users create own bookings" on public.bookings;
drop policy if exists "users update own bookings" on public.bookings;
drop policy if exists "bookings select" on public.bookings;
drop policy if exists "bookings insert" on public.bookings;
drop policy if exists "bookings update" on public.bookings;

create policy "bookings select" on public.bookings for select using (
  user_id = auth.uid() or public.owns_celebrity(celebrity_id) or public.is_admin());
create policy "bookings insert" on public.bookings for insert
  with check (user_id = auth.uid());
-- Which status changes are allowed is enforced in the API (lib/bookings.ts TRANSITIONS).
create policy "bookings update" on public.bookings for update using (
  user_id = auth.uid() or public.owns_celebrity(celebrity_id) or public.is_admin());

-- Only status may change after creation (except by admin).
create or replace function public.protect_booking_fields() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.uid() is not null then
    new.user_id := old.user_id;
    new.celebrity_id := old.celebrity_id;
    new.event_type := old.event_type;
    new.event_date := old.event_date;
    new.event_time := old.event_time;
    new.event_location := old.event_location;
    new.budget := old.budget;
    new.contact_number := old.contact_number;
    new.requirements := old.requirements;
  end if;
  return new;
end $$;
drop trigger if exists protect_booking_fields on public.bookings;
create trigger protect_booking_fields before update on public.bookings
  for each row execute function public.protect_booking_fields();

-- ───────── celebrity availability (per date, list of time slots) ─────────
create table if not exists public.celebrity_availability (
  celebrity_id uuid not null references public.celebrities(id) on delete cascade,
  date         date not null,
  slots        text[] not null default '{}',
  primary key (celebrity_id, date)
);
alter table public.celebrity_availability enable row level security;
drop policy if exists "availability public read" on public.celebrity_availability;
create policy "availability public read" on public.celebrity_availability for select using (true);
drop policy if exists "availability owner write" on public.celebrity_availability;
create policy "availability owner write" on public.celebrity_availability for all
  using (public.owns_celebrity(celebrity_id) or public.is_admin())
  with check (public.owns_celebrity(celebrity_id) or public.is_admin());

-- Make your first admin manually:
--   update public.profiles set role = 'admin' where email = 'you@example.com';
-- Link a celebrity login:
--   update public.profiles set role = 'celebrity' where email = '...';
--   update public.celebrities set user_id = '<auth user id>' where id = '<celebrity id>';