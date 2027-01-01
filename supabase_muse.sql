-- Chạy trong Supabase SQL Editor hoặc Vercel Storage -> Query (bỏ tick Read-only) -> Run.
-- An toàn khi chạy lại nhiều lần (idempotent) và hỗ trợ chạy 1 lệnh duy nhất trên Vercel Query Editor.
do $$
begin
  create table if not exists public.muse_events (
    id uuid primary key default gen_random_uuid(),
    type text not null default 'room_waiting',
    room text not null,
    target text not null default 'both',
    status text not null default 'pending' check (status in ('pending', 'sent')),
    created_at timestamptz not null default now(),
    sent_at timestamptz
  );

  alter table public.muse_events
    add column if not exists target text not null default 'both';

  if not exists (
    select 1
    from pg_constraint
    where conname = 'muse_events_target_check'
      and conrelid = 'public.muse_events'::regclass
  ) then
    alter table public.muse_events
      add constraint muse_events_target_check check (target in ('huynh', 'nhu', 'both'));
  end if;

  create index if not exists idx_muse_events_status_created
    on public.muse_events (status, created_at asc);

  create index if not exists idx_muse_events_room_created
    on public.muse_events (room, created_at desc);

  create index if not exists idx_muse_events_room_target_created
    on public.muse_events (room, target, created_at desc);

  alter table public.muse_events enable row level security;
end
$$;
