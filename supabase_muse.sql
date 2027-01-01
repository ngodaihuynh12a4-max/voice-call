-- Chạy 1 lần trong Supabase Dashboard -> SQL Editor -> New query -> Run
create table if not exists public.muse_events (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'room_waiting',
  room text not null,
  status text not null default 'pending' check (status in ('pending', 'sent')),
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create index if not exists idx_muse_events_status_created
  on public.muse_events (status, created_at asc);

create index if not exists idx_muse_events_room_created
  on public.muse_events (room, created_at desc);

-- Bật RLS và không mở policy cho anon/authenticated:
-- chỉ API server dùng SUPABASE_SERVICE_ROLE_KEY mới được đọc/ghi bảng này.
alter table public.muse_events enable row level security;
