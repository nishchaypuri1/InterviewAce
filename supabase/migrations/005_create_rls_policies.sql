alter table public.profiles enable row level security;
alter table public.sessions enable row level security;
alter table public.questions enable row level security;
alter table public.payments enable row level security;

create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Users can view own sessions" on public.sessions for select using (auth.uid() = user_id);
create policy "Users can insert own sessions" on public.sessions for insert with check (auth.uid() = user_id);

create policy "Users can view own questions" on public.questions for select using (auth.uid() = (select user_id from public.sessions where id = session_id));
create policy "Users can insert questions in own sessions" on public.questions for insert with check (auth.uid() = (select user_id from public.sessions where id = session_id));

create policy "Users can view own payments" on public.payments for select using (auth.uid() = user_id);
