-- EchoText Supabase schema
-- Run this in Supabase SQL Editor after creating a project.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users profile (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  avatar_url text,
  accessibility_prefs jsonb default '{
    "tts_enabled": true,
    "tts_speed": 1,
    "tts_voice_id": null,
    "font_family": "opendyslexic",
    "font_size": 18,
    "line_height": 1.5,
    "letter_spacing": 0,
    "word_prediction": true,
    "read_back_before_send": false,
    "simple_mode": false
  }'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Contacts: who has added whom
create table public.contacts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  contact_user_id uuid references public.profiles(id) on delete set null,
  contact_email text,
  contact_phone text,
  display_name text,
  on_echotext boolean default false,
  created_at timestamptz default now(),
  unique(user_id, contact_user_id),
  unique(user_id, contact_email),
  unique(user_id, contact_phone)
);

-- Conversations: 1:1 for MVP
create table public.conversations (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Conversation participants (2 per conversation for 1:1)
create table public.conversation_participants (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  unique(conversation_id, user_id)
);

-- Messages
create table public.messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now(),
  read_at timestamptz
);

-- Indexes
create index idx_messages_conversation_created on public.messages(conversation_id, created_at desc);
create index idx_conversation_participants_user on public.conversation_participants(user_id);
create index idx_contacts_user on public.contacts(user_id);

-- RLS
alter table public.profiles enable row level security;
alter table public.contacts enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;

-- Profiles: users can read/update own
create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Contacts: own contacts only
create policy "Users can manage own contacts" on public.contacts for all using (auth.uid() = user_id);

-- Conversations: participants only
create policy "Participants can read conversation" on public.conversations for select
  using (exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = conversations.id and cp.user_id = auth.uid()
  ));
create policy "Participants can insert conversation" on public.conversations for insert with check (true);

create policy "Participants can read cp" on public.conversation_participants for select
  using (user_id = auth.uid() or exists (
    select 1 from public.conversation_participants cp2
    where cp2.conversation_id = conversation_participants.conversation_id and cp2.user_id = auth.uid()
  ));
create policy "Participants can insert cp" on public.conversation_participants for insert with check (user_id = auth.uid());

-- Messages: conversation participants can read/write
create policy "Participants can read messages" on public.messages for select
  using (exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = messages.conversation_id and cp.user_id = auth.uid()
  ));
create policy "Participants can insert messages" on public.messages for insert
  with check (
    sender_id = auth.uid() and exists (
      select 1 from public.conversation_participants cp
      where cp.conversation_id = messages.conversation_id and cp.user_id = auth.uid()
    )
  );
create policy "Participants can update messages (read_at)" on public.messages for update
  using (exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = messages.conversation_id and cp.user_id = auth.uid()
  ));

-- Trigger: create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
