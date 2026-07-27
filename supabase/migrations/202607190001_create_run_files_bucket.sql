insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'run-files',
  'run-files',
  false,
  15728640,
  array[
    'application/gpx+xml',
    'application/xml',
    'text/xml',
    'application/octet-stream'
  ]
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists
  "Users can upload their own run files"
on storage.objects;

create policy
  "Users can upload their own run files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'run-files'
  and (storage.foldername(name))[1] = (
    select auth.uid()::text
  )
  and lower(storage.extension(name)) in ('gpx', 'fit')
);

drop policy if exists
  "Users can read their own run files"
on storage.objects;

create policy
  "Users can read their own run files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'run-files'
  and (storage.foldername(name))[1] = (
    select auth.uid()::text
  )
);

drop policy if exists
  "Users can delete their own run files"
on storage.objects;

create policy
  "Users can delete their own run files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'run-files'
  and (storage.foldername(name))[1] = (
    select auth.uid()::text
  )
);
