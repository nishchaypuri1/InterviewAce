create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  phone text,
  avatar_url text,
  plan_type text default 'free',
  sessions_used int default 0,
  sessions_limit int default 2,
  plan_expires_at timestamptz,
  preferred_language text default 'english',
  streak_count int default 0,
  last_session_date timestamptz,
  total_sessions int default 0,
  average_score numeric(4,1) default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
