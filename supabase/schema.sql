-- Run once in Supabase > SQL Editor (choose "Run and enable RLS" if asked).
create table if not exists invitations (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  slug text unique not null,
  occasion text not null,
  title text not null default 'Untitled',
  design jsonb not null,
  event_date date,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists guests (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references invitations(id) on delete cascade,
  name text not null,
  phone text,
  token text unique not null default replace(gen_random_uuid()::text, '-', ''),
  created_at timestamptz not null default now()
);
create table if not exists rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references invitations(id) on delete cascade,
  guest_id uuid references guests(id) on delete cascade,
  name text not null,
  response text not null check (response in ('yes','no','maybe')),
  party_size int not null default 1 check (party_size between 1 and 20),
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (invitation_id, guest_id)
);

alter table invitations enable row level security;
alter table guests enable row level security;
alter table rsvps enable row level security;
drop policy if exists inv_all on invitations; drop policy if exists g_all on guests; drop policy if exists r_sel on rsvps; drop policy if exists r_del on rsvps;
create policy inv_all on invitations for all to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
create policy g_all on guests for all to authenticated
  using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()))
  with check (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));
create policy r_sel on rsvps for select to authenticated using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));
create policy r_del on rsvps for delete to authenticated using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));

-- Public (no login): read a PUBLISHED invitation, and answer it. Nothing else is exposed.
create or replace function public.get_public_invitation(p_slug text, p_token text default null) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', i.id, 'title', i.title, 'design', i.design, 'guest', g.name)
  from invitations i left join guests g on g.invitation_id = i.id and g.token = p_token
  where i.slug = p_slug and i.published
$$;

create or replace function public.submit_rsvp(p_slug text, p_token text, p_name text, p_response text, p_party int, p_note text) returns void
language plpgsql security definer set search_path = public as $$
declare i invitations; g guests; n int := greatest(1, least(coalesce(p_party, 1), 20));
begin
  select * into i from invitations where slug = p_slug and published;
  if i.id is null then raise exception 'Invitation not found'; end if;
  if p_response not in ('yes','no','maybe') then raise exception 'Invalid response'; end if;
  if p_token is not null then select * into g from guests where invitation_id = i.id and token = p_token; end if;
  if g.id is not null then
    insert into rsvps (invitation_id, guest_id, name, response, party_size, note) values (i.id, g.id, g.name, p_response, n, left(p_note, 300))
    on conflict (invitation_id, guest_id) do update set response = excluded.response, party_size = excluded.party_size, note = excluded.note, updated_at = now();
  else
    if coalesce(trim(p_name), '') = '' then raise exception 'Please enter your name'; end if;
    insert into rsvps (invitation_id, name, response, party_size, note) values (i.id, left(trim(p_name), 80), p_response, n, left(p_note, 300));
  end if;
end $$;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on invitations, guests, rsvps to authenticated;
grant execute on function public.get_public_invitation(text, text) to anon, authenticated;
grant execute on function public.submit_rsvp(text, text, text, text, int, text) to anon, authenticated;
