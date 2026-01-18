-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  role text not null default 'member' check (role in ('superadmin', 'ketua', 'sekretaris', 'bendahara', 'media', 'member')),
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

-- Profiles RLS policies
create policy "Public profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Create organizations table
create table if not exists public.organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  description text,
  vision text,
  mission text,
  logo_url text,
  cover_image_url text,
  category text check (category in ('Himpunan', 'UKM', 'BEM', 'Komunitas')),
  location text,
  contact_email text,
  contact_phone text,
  is_private boolean default false,
  is_open_member boolean default false,
  open_member_deadline timestamp with time zone,
  member_count integer default 0,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'active', 'suspended')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.organizations enable row level security;

-- Organizations RLS policies
create policy "Organizations are viewable by everyone"
  on public.organizations for select
  using (true);

create policy "Authenticated users can create organizations"
  on public.organizations for insert
  with check (auth.uid() = created_by);

create policy "Superadmins can update organizations"
  on public.organizations for update
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'superadmin'
    )
  );

-- Create organization_members table
create table if not exists public.organization_members (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  role text not null default 'member' check (role in ('ketua', 'sekretaris', 'bendahara', 'media', 'member')),
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(organization_id, user_id)
);

alter table public.organization_members enable row level security;

-- Organization members RLS policies
create policy "Organization members are viewable by everyone"
  on public.organization_members for select
  using (true);

create policy "Users can join organizations"
  on public.organization_members for insert
  with check (auth.uid() = user_id);

create policy "Organization leaders can update member roles"
  on public.organization_members for update
  using (
    exists (
      select 1 from public.organization_members om
      where om.organization_id = organization_members.organization_id
        and om.user_id = auth.uid()
        and om.role in ('ketua', 'sekretaris')
    )
  );

-- Create events table
create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade not null,
  title text not null,
  description text,
  location text,
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  image_url text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.events enable row level security;

-- Events RLS policies
create policy "Events are viewable by everyone"
  on public.events for select
  using (true);

create policy "Organization members can create events"
  on public.events for insert
  with check (
    exists (
      select 1 from public.organization_members
      where organization_members.organization_id = events.organization_id
        and organization_members.user_id = auth.uid()
    )
  );

-- Create announcements table
create table if not exists public.announcements (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade not null,
  title text not null,
  content text not null,
  is_pinned boolean default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.announcements enable row level security;

-- Announcements RLS policies
create policy "Announcements are viewable by everyone"
  on public.announcements for select
  using (true);

create policy "Organization leaders can create announcements"
  on public.announcements for insert
  with check (
    exists (
      select 1 from public.organization_members
      where organization_members.organization_id = announcements.organization_id
        and organization_members.user_id = auth.uid()
        and organization_members.role in ('ketua', 'sekretaris')
    )
  );

-- Create news table
create table if not exists public.news (
  id uuid primary key default uuid_generate_v4(),
  organization_id uuid references public.organizations(id) on delete cascade not null,
  slug text unique not null,
  title text not null,
  content text not null,
  excerpt text,
  cover_image_url text,
  category text,
  tags text[],
  views integer default 0,
  author_id uuid references auth.users(id) on delete set null,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.news enable row level security;

-- News RLS policies
create policy "Published news are viewable by everyone"
  on public.news for select
  using (published_at is not null);

create policy "Media members can create news"
  on public.news for insert
  with check (
    exists (
      select 1 from public.organization_members
      where organization_members.organization_id = news.organization_id
        and organization_members.user_id = auth.uid()
        and organization_members.role = 'media'
    )
  );

-- Create notifications table
create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  message text not null,
  type text not null,
  link text,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notifications enable row level security;

-- Notifications RLS policies
create policy "Users can view their own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "System can create notifications"
  on public.notifications for insert
  with check (true);

-- Create notification_settings table
create table if not exists public.notification_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email_events boolean default true,
  email_announcements boolean default true,
  email_news boolean default false,
  push_events boolean default true,
  push_announcements boolean default true,
  push_news boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notification_settings enable row level security;

-- Notification settings RLS policies
create policy "Users can view their own notification settings"
  on public.notification_settings for select
  using (auth.uid() = user_id);

create policy "Users can update their own notification settings"
  on public.notification_settings for update
  using (auth.uid() = user_id);

-- Create function to handle new user
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.email),
    new.email,
    'member'
  );
  
  insert into public.notification_settings (user_id)
  values (new.id);
  
  return new;
end;
$$;

-- Create trigger for new user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Create indexes for better performance
create index if not exists idx_organizations_slug on public.organizations(slug);
create index if not exists idx_organization_members_org_id on public.organization_members(organization_id);
create index if not exists idx_organization_members_user_id on public.organization_members(user_id);
create index if not exists idx_events_organization_id on public.events(organization_id);
create index if not exists idx_events_start_date on public.events(start_date);
create index if not exists idx_announcements_organization_id on public.announcements(organization_id);
create index if not exists idx_news_slug on public.news(slug);
create index if not exists idx_news_organization_id on public.news(organization_id);
create index if not exists idx_notifications_user_id on public.notifications(user_id);
