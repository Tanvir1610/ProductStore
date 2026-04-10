-- ─── Enable UUID extension ───────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─── Products ─────────────────────────────────────────────────────────────────
create table if not exists public.products (
  id                  integer primary key,
  title               text        not null,
  description         text        not null default '',
  price               numeric(10,2) not null check (price >= 0),
  discount_percentage numeric(5,2)  not null default 0 check (discount_percentage >= 0 and discount_percentage <= 100),
  rating              numeric(3,2)  not null default 0 check (rating >= 0 and rating <= 5),
  stock               integer       not null default 0 check (stock >= 0),
  brand               text          not null default '',
  category            text          not null default '',
  thumbnail           text          not null default '',
  images              text[]        not null default '{}',
  created_at          timestamptz   not null default now()
);

-- Full-text search index on title, brand, description
create index if not exists products_search_idx
  on public.products
  using gin(to_tsvector('english', title || ' ' || brand || ' ' || description));

-- Category + price indexes for filtered queries
create index if not exists products_category_idx on public.products(category);
create index if not exists products_price_idx     on public.products(price);
create index if not exists products_rating_idx    on public.products(rating desc);

-- ─── Cart Items ───────────────────────────────────────────────────────────────
create table if not exists public.cart_items (
  id          uuid          primary key default uuid_generate_v4(),
  user_id     uuid          not null references auth.users(id) on delete cascade,
  product_id  integer       not null references public.products(id) on delete cascade,
  quantity    integer       not null default 1 check (quantity > 0),
  created_at  timestamptz   not null default now(),
  unique(user_id, product_id)
);

create index if not exists cart_items_user_idx on public.cart_items(user_id);

-- ─── Orders ───────────────────────────────────────────────────────────────────
create table if not exists public.orders (
  id          uuid          primary key default uuid_generate_v4(),
  user_id     uuid          not null references auth.users(id) on delete cascade,
  total       numeric(10,2) not null check (total >= 0),
  status      text          not null default 'pending'
                check (status in ('pending','processing','shipped','delivered','cancelled')),
  items       jsonb         not null default '[]',
  created_at  timestamptz   not null default now()
);

create index if not exists orders_user_idx   on public.orders(user_id);
create index if not exists orders_status_idx on public.orders(status);

-- ─── Row Level Security ───────────────────────────────────────────────────────
alter table public.products  enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders     enable row level security;

-- Products: anyone can read (public catalog)
create policy "products_public_read"
  on public.products for select
  using (true);

-- Cart: users can only see/modify their own cart
create policy "cart_items_owner_select"
  on public.cart_items for select
  using (auth.uid() = user_id);

create policy "cart_items_owner_insert"
  on public.cart_items for insert
  with check (auth.uid() = user_id);

create policy "cart_items_owner_update"
  on public.cart_items for update
  using (auth.uid() = user_id);

create policy "cart_items_owner_delete"
  on public.cart_items for delete
  using (auth.uid() = user_id);

-- Orders: users can only see their own orders
create policy "orders_owner_select"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "orders_owner_insert"
  on public.orders for insert
  with check (auth.uid() = user_id);
