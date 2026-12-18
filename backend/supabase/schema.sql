-- Run in the Supabase SQL Editor. Auth users sign up through Supabase Auth.
create extension if not exists pgcrypto;

create type public.user_role as enum ('shopkeeper', 'customer');
create type public.membership_status as enum ('pending', 'active', 'rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (length(trim(full_name)) between 1 and 120),
  phone text,
  role public.user_role not null,
  created_at timestamptz not null default now()
);

create function public.create_profile_for_auth_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    (new.raw_user_meta_data ->> 'role')::public.user_role
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_profile_for_auth_user();

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 160),
  category text,
  join_code text not null unique default upper(substr(encode(gen_random_bytes(8), 'hex'), 1, 8)),
  created_at timestamptz not null default now()
);

create table public.business_memberships (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  status public.membership_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (business_id, customer_id)
);

create table public.credit_transactions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  created_by uuid not null references public.profiles(id),
  description text not null check (length(trim(description)) between 1 and 500),
  amount numeric(12,2) not null check (amount > 0),
  due_date date,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references public.credit_transactions(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(12,2) not null check (amount > 0),
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null check (length(trim(name)) between 1 and 160),
  price numeric(12,2) not null check (price >= 0),
  quantity integer not null default 0 check (quantity >= 0),
  low_stock_level integer not null default 0 check (low_stock_level >= 0),
  created_at timestamptz not null default now()
);

create index business_memberships_customer_status_idx on public.business_memberships(customer_id, status);
create index credit_transactions_business_created_idx on public.credit_transactions(business_id, created_at desc);
create index credit_transactions_customer_idx on public.credit_transactions(customer_id, created_at desc);
create index payments_transaction_idx on public.payments(transaction_id, created_at);
create index products_business_idx on public.products(business_id);

-- RLS is enabled as defense in depth. API access uses the server-only service key
-- and must enforce user ownership/membership in each route before querying data.
alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.business_memberships enable row level security;
alter table public.credit_transactions enable row level security;
alter table public.payments enable row level security;
alter table public.products enable row level security;

-- Direct browser access is intentionally denied. Add narrow policies only if the
-- architecture changes to use Supabase directly from the client.
revoke all on public.profiles, public.businesses, public.business_memberships,
  public.credit_transactions, public.payments, public.products from anon, authenticated;
grant usage on schema public to authenticated;

