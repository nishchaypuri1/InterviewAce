create table if not exists public.payments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  razorpay_order_id text not null,
  razorpay_payment_id text,
  razorpay_signature text,
  amount int not null,
  currency text default 'INR',
  plan_type text not null,
  sessions_granted int not null,
  status text default 'pending',
  created_at timestamptz default now()
);
