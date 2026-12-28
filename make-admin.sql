-- Run after creating your user. Change the email first.
insert into public.admins select id from auth.users where email = 'you@example.com';
