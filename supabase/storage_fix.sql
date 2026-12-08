-- Fixes: "new row violates row-level security policy" when uploading a photo, music file or link-preview picture.
-- Run once in Supabase > SQL Editor. Safe to re-run.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('invite-media', 'invite-media', true, 8388608, array['image/jpeg','image/png','image/webp','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/wav','audio/x-m4a'])
on conflict (id) do update set public = true, file_size_limit = 8388608;

drop policy if exists im_sel on storage.objects; drop policy if exists im_ins on storage.objects;
drop policy if exists im_upd on storage.objects; drop policy if exists im_del on storage.objects;
create policy im_sel on storage.objects for select using (bucket_id = 'invite-media');
create policy im_ins on storage.objects for insert to authenticated with check (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy im_upd on storage.objects for update to authenticated using (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy im_del on storage.objects for delete to authenticated using (bucket_id = 'invite-media' and (storage.foldername(name))[1] = auth.uid()::text);

-- check: you should see 4 rows (im_sel, im_ins, im_upd, im_del)
select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'im_%' order by 1;
