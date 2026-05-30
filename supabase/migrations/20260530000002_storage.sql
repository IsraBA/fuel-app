-- Private bucket for fill-up photos. Files are stored under a per-user folder
-- (path = "<user_id>/<filename>"), and RLS limits access to your own folder.

insert into storage.buckets (id, name, public)
values ('fuel-photos', 'fuel-photos', false)
on conflict (id) do nothing;

create policy "own photos: read" on storage.objects
  for select using (
    bucket_id = 'fuel-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "own photos: upload" on storage.objects
  for insert with check (
    bucket_id = 'fuel-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "own photos: delete" on storage.objects
  for delete using (
    bucket_id = 'fuel-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
