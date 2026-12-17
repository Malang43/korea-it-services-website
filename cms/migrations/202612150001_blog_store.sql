-- Owner executes once in the SQL editor of a FREE Supabase project. No execution by this batch.
create table if not exists public.blog_store (
 id text primary key check (id='main'), revision integer not null default 0,
 payload jsonb not null check (octet_length(payload::text)<=8000000)
);
alter table public.blog_store enable row level security;
revoke all on public.blog_store from public, anon, authenticated;
grant select, update on public.blog_store to service_role;
insert into public.blog_store(id,payload) values ('main','{"articles":[],"schedule":{"timeZone":"Asia/Seoul","publicationTime":"09:00"}}') on conflict do nothing;
create or replace function public.save_blog_store(expected_revision integer,next_payload jsonb)
returns void language plpgsql security invoker set search_path='' as $$
begin
 update public.blog_store set payload=next_payload, revision=revision+1 where id='main' and revision=expected_revision;
 if not found then raise sqlstate 'PT409' using message='Revision conflict'; end if;
end; $$;
revoke execute on function public.save_blog_store(integer,jsonb) from public, anon, authenticated;
grant execute on function public.save_blog_store(integer,jsonb) to service_role;
-- Server-only projection: exclude drafts from public-delivery cache/egress.
create or replace function public.read_public_blog_store()
returns jsonb language sql stable security invoker set search_path='' as $$
 select coalesce(jsonb_agg(a.value),'[]'::jsonb) from public.blog_store b,
 lateral jsonb_array_elements(b.payload->'articles') a where b.id='main' and a.value->>'status'='approved';
$$;
revoke execute on function public.read_public_blog_store() from public, anon, authenticated;
grant execute on function public.read_public_blog_store() to service_role;
