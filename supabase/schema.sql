-- Supabase schema for SketchChat
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  email text,
  status text default 'Available',
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references public.profiles(id) on delete cascade,
  to_user uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz default now(),
  unique (from_user, to_user)
);

create table if not exists public.friendships (
  user_id uuid not null references public.profiles(id) on delete cascade,
  friend_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, friend_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  body text,
  image_url text,
  created_at timestamptz default now()
);

create index if not exists messages_sender_receiver_idx
  on public.messages (sender_id, receiver_id, created_at);

create index if not exists friend_requests_to_user_idx
  on public.friend_requests (to_user, status);

alter table public.profiles enable row level security;
alter table public.friend_requests enable row level security;
alter table public.friendships enable row level security;
alter table public.messages enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  using (auth.role() = 'authenticated');

create policy "Users can insert their profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Friend requests are viewable by participants"
  on public.friend_requests for select
  using (auth.uid() in (from_user, to_user));

create policy "Users can send friend requests"
  on public.friend_requests for insert
  with check (auth.uid() = from_user);

create policy "Recipients can update friend requests"
  on public.friend_requests for update
  using (auth.uid() = to_user);

create policy "Participants can delete friend requests"
  on public.friend_requests for delete
  using (auth.uid() in (from_user, to_user));

create policy "Users can view their friendships"
  on public.friendships for select
  using (auth.uid() = user_id);

create policy "Users can insert their friendships"
  on public.friendships for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their friendships"
  on public.friendships for delete
  using (auth.uid() = user_id);

create policy "Participants can view messages"
  on public.messages for select
  using (auth.uid() in (sender_id, receiver_id));

create policy "Senders can insert messages"
  on public.messages for insert
  with check (auth.uid() = sender_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.email
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.accept_friend_request(request_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_from uuid;
  v_to uuid;
begin
  select from_user, to_user
    into v_from, v_to
    from public.friend_requests
   where id = request_id and status = 'pending';

  if v_to is null or v_to != auth.uid() then
    raise exception 'Not authorized to accept this request';
  end if;

  update public.friend_requests
     set status = 'accepted'
   where id = request_id;

  insert into public.friendships (user_id, friend_id)
  values (v_from, v_to), (v_to, v_from)
  on conflict do nothing;
end;
$$;
