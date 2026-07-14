create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null,
  short_description text not null default '',
  description text not null default '',
  cover_image_url text,
  technologies text[] not null default '{}',
  reference_urls text[] not null default '{}',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order integer not null default 0
);

alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;

create policy "Users can see their own admin record"
on public.admin_users for select to authenticated
using (auth.uid() = user_id);

create policy "Visitors can read published projects"
on public.projects for select
using (is_published or public.is_admin());

create policy "Admins manage projects"
on public.projects for all to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Visitors can read images for published projects"
on public.project_images for select
using (
  public.is_admin() or exists (
    select 1 from public.projects
    where projects.id = project_images.project_id and projects.is_published
  )
);

create policy "Admins manage project images"
on public.project_images for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Preserve the projects already visible on the portfolio. Their existing local
-- images continue working until they are replaced through the Cloudinary uploader.
insert into public.projects (slug, title, short_description, description, cover_image_url, technologies, is_published, sort_order)
values
  ('carebridge', 'CareBridge', 'A platform connecting elderly individuals with caregivers through GPS-based search, health assessments, and a caregiving knowledge forum.', 'Care Bridge is a platform designed to connect elderly individuals with suitable caregivers. It features a self-health assessment tool and stores health data from village health volunteers, making it easier to track health status and review historical records.', '/projects/carebridge.png', array['PHP', 'Laravel', 'MySQL'], true, 1),
  ('cpvc-news', 'CPVC News', 'A central hub for campus news, events, student achievements, and announcements.', 'The website provides campus news, event updates, student achievements, and important announcements in one place.', '/projects/cpvc-blog/1.png', array['PHP', 'FastRoute', 'MySQL'], true, 2),
  ('group-portfolio', 'Group Portfolio Website', 'A unified portfolio for a team to present its work, skills, and achievements.', 'A digital platform designed to showcase a group''s collaborative work, member profiles, skills, and achievements.', '/projects/group-port/6.png', array['React', 'TypeScript', 'Bootstrap'], true, 3),
  ('gooderhealth', 'GooderHealth', 'A breathtaking view of the mountains.', 'A breathtaking view of the mountains.', '/project4.jpg', '{}', true, 4),
  ('educational-media-development', 'Educational Media Development Website', 'An educational media project supporting engaging online learning resources.', 'The team developed an educational media project to improve engagement, retention, and the learning experience for students and teachers.', '/projects/cpvc-media/1.png', '{}', true, 5),
  ('cyber-security', 'Cyber Security', 'A deep dive into the world of cyber security.', 'A deep dive into the world of cyber security.', '/project6.jpg', '{}', true, 6)
on conflict (slug) do nothing;

insert into public.project_images (project_id, image_url, sort_order)
select projects.id, images.image_url, images.sort_order
from (values
  ('carebridge', '/projects/carebridge.png', 0),
  ('carebridge', '/projects/about.png', 1),
  ('carebridge', '/projects/caregiver.png', 2),
  ('carebridge', '/projects/notify.png', 3),
  ('carebridge', '/projects/chat.png', 4),
  ('carebridge', '/projects/profile.png', 5),
  ('carebridge', '/projects/edit-profile.png', 6)
) as images(slug, image_url, sort_order)
join public.projects on projects.slug = images.slug
where not exists (
  select 1 from public.project_images
  where project_images.project_id = projects.id and project_images.image_url = images.image_url
);
