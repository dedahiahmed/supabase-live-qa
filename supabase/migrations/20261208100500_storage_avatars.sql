-- A public bucket for profile pictures: images only, 1 MB max.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 1048576, array['image/jpeg', 'image/png', 'image/webp']);

-- You can only upload into your own folder: avatars/<your user id>/photo.jpg
create policy "Users upload their own avatar"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

-- The profile keeps the path of the picture, which must be in the user's own folder.
alter table public.profiles
  add column avatar_path text check (avatar_path like id::text || '/%');

grant update (avatar_path) on public.profiles to authenticated;
