-- Chạy 1 lần trong Supabase Dashboard -> SQL Editor -> New query -> Run
create table if not exists public.push_subscriptions (
  endpoint text primary key,
  device_id text not null,
  room text not null default 'main',
  p256dh text not null,
  auth text not null,
  hide_content boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists idx_push_subscriptions_room
  on public.push_subscriptions (room);

create index if not exists idx_push_subscriptions_device
  on public.push_subscriptions (device_id);

-- Bật RLS và không mở policy cho anon/authenticated:
-- chỉ Vercel API dùng SUPABASE_SERVICE_ROLE_KEY mới được đọc/ghi bảng này.
alter table public.push_subscriptions enable row level security;
