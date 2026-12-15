create table public.progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null
);
alter table public.progress enable row level security;
revoke all on table public.progress from anon, authenticated;
grant select, insert, update on table public.progress to authenticated;
create policy own_profile on public.progress for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
