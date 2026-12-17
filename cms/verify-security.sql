-- Read-only acceptance assertions. Run in the owner's development project SQL editor.
do $$ begin
 if not coalesce((select relrowsecurity from pg_class where oid='public.blog_store'::regclass),false) then raise exception 'RLS is disabled'; end if;
 if has_table_privilege('anon','public.blog_store','SELECT,INSERT,UPDATE,DELETE')
 or has_table_privilege('authenticated','public.blog_store','SELECT,INSERT,UPDATE,DELETE') then raise exception 'Unexpected client table access'; end if;
 if has_function_privilege('anon','public.read_public_blog_store()','EXECUTE')
 or has_function_privilege('authenticated','public.read_public_blog_store()','EXECUTE')
 or has_function_privilege('anon','public.save_blog_store(integer,jsonb)','EXECUTE')
 or has_function_privilege('authenticated','public.save_blog_store(integer,jsonb)','EXECUTE') then raise exception 'Unexpected client RPC access'; end if;
 if not has_table_privilege('service_role','public.blog_store','SELECT')
 or not has_table_privilege('service_role','public.blog_store','UPDATE')
 or not has_function_privilege('service_role','public.save_blog_store(integer,jsonb)','EXECUTE')
 or not has_function_privilege('service_role','public.read_public_blog_store()','EXECUTE') then raise exception 'Missing server grants'; end if;
 if exists(select 1 from pg_proc where oid in ('public.read_public_blog_store()'::regprocedure,'public.save_blog_store(integer,jsonb)'::regprocedure) and prosecdef) then raise exception 'Unexpected security definer'; end if;
 if exists(select 1 from pg_policies where schemaname='public' and tablename='blog_store') then raise exception 'Unexpected policies: this server-only table needs none'; end if;
end $$;
select id,revision,jsonb_array_length(payload->'articles') as article_count from public.blog_store;
