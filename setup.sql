create table public.responses (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  role text not null check (length(role) < 80),
  purpose text not null check (length(purpose) < 80),
  source text not null check (length(source) < 80),
  decider text not null check (length(decider) < 80),
  posture text not null check (length(posture) < 80),
  barrier text not null check (length(barrier) < 80),
  r_cost int not null check (r_cost between 1 and 5),
  r_repay int not null check (r_repay between 1 and 5),
  r_speed int not null check (r_speed between 1 and 5),
  r_collateral int not null check (r_collateral between 1 and 5),
  r_risk int not null check (r_risk between 1 and 5),
  comment text check (length(comment) <= 500)
);
create table public.admins (user_id uuid primary key references auth.users on delete cascade);
alter table public.responses enable row level security;
alter table public.admins enable row level security;

create function public.is_admin() returns boolean
language sql security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

grant insert on public.responses to anon, authenticated;
grant select on public.responses to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

create policy "guests can submit" on public.responses for insert to anon, authenticated with check (true);
create policy "admins can read" on public.responses for select to authenticated using (public.is_admin());
