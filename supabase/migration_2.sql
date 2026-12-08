-- Migration 2: link-preview image, RSVP per function, photo/music storage.
-- Run once in Supabase > SQL Editor AFTER schema.sql (choose "Run and enable RLS" if asked). Safe to re-run.
alter table invitations add column if not exists og_url text;
alter table rsvps add column if not exists functions jsonb;

create or replace function public.get_public_invitation(p_slug text, p_token text default null) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', i.id, 'title', i.title, 'design', i.design, 'og_url', i.og_url, 'guest', g.name)
  from invitations i left join guests g on g.invitation_id = i.id and g.token = p_token
  where i.slug = p_slug and i.published
$$;

drop function if exists public.submit_rsvp(text, text, text, text, int, text);
create or replace function public.submit_rsvp(p_slug text, p_token text, p_name text, p_response text, p_party int, p_note text, p_functions jsonb default null) returns void
language plpgsql security definer set search_path = public as $$
declare i invitations; g guests; n int := greatest(1, least(coalesce(p_party, 1), 20));
begin
  select * into i from invitations where slug = p_slug and published;
  if i.id is null then raise exception 'Invitation not found'; end if;
  if p_response not in ('yes','no','maybe') then raise exception 'Invalid response'; end if;
  if p_token is not null then select * into g from guests where invitation_id = i.id and token = p_token; end if;
  if g.id is not null then
    insert into rsvps (invitation_id, guest_id, name, response, party_size, note, functions) values (i.id, g.id, g.name, p_response, n, left(p_note, 300), p_functions)
    on conflict (invitation_id, guest_id) do update set response = excluded.response, party_size = excluded.party_size, note = excluded.note, functions = excluded.functions, updated_at = now();
  else
    if coalesce(trim(p_name), '') = '' then raise exception 'Please enter your name'; end if;
    insert into rsvps (invitation_id, name, response, party_size, note, functions) values (i.id, left(trim(p_name), 80), p_response, n, left(p_note, 300), p_functions);
  end if;
end $$;
grant execute on function public.get_public_invitation(text, text) to anon, authenticated;
grant execute on function public.submit_rsvp(text, text, text, text, int, text, jsonb) to anon, authenticated;

-- Storage for card photos, music and link-preview pictures (public read; each user writes only inside their own folder)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('invite-media', 'invite-media', true, 8388608, array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/wav','audio/x-m4a'])
on conflict (id) do update set public = true, file_size_limit = 8388608;
drop policy if exists im_sel on storage.objects; drop policy if exists im_ins on storage.objects; drop policy if exists im_upd on storage.objects; drop policy if exists im_del on storage.objects;
create policy im_ins on storage.objects for insert to authenticated with check (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy im_upd on storage.objects for update to authenticated using (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy im_del on storage.objects for delete to authenticated using (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy im_sel on storage.objects for select using (bucket_id = 'invite-media');
