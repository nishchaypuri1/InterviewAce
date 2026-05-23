create table if not exists public.questions (
  id uuid default gen_random_uuid() primary key,
  session_id uuid references public.sessions(id) on delete cascade not null,
  question_number int not null,
  question_text text not null,
  user_answer text,
  ai_feedback text,
  score numeric(3,1),
  strengths text,
  weaknesses text,
  better_answer text,
  tip text,
  time_taken_seconds int,
  answered_at timestamptz,
  created_at timestamptz default now()
);
