-- Stage 4 (task 1a): email allowlist. Decision D11 in docs/supabase/decisions.md.
--
-- Two independent layers:
--   1. before_user_created Auth hook: an email that is not on the list cannot become
--      an Auth user at all (Google or any other provider).
--   2. A RESTRICTIVE RLS policy on every study table: a user whose email was removed
--      from the list after sign-up can no longer read or write study data. Restrictive
--      policies are ANDed with the existing permissive owner policies, so ownership
--      rules stay exactly as they were.
--
-- The list is managed only from SQL (Dashboard SQL editor or psql). No client role can
-- read or change it.
begin;

create table public.allowed_emails (
    email text primary key
        check (email = pg_catalog.lower(pg_catalog.btrim(email)) and email <> ''),
    note text,
    created_at timestamptz not null default pg_catalog.now()
);
alter table public.allowed_emails enable row level security;
revoke all on table public.allowed_emails from public, anon, authenticated, service_role;

-- ---- layer 1: Auth hook ---------------------------------------------------------
-- Runs as supabase_auth_admin before GoTrue inserts a new auth.users row.
-- Returning {} allows; returning {"error": {...}} rejects with that HTTP status.
create function public.studyhub_before_user_created(event jsonb)
returns jsonb
language plpgsql
stable
set search_path = ''
as $$
declare
    v_email text := pg_catalog.lower(pg_catalog.btrim(coalesce(event->'user'->>'email', '')));
begin
    if v_email <> '' and exists (
        select 1 from public.allowed_emails a where a.email = v_email
    ) then
        return '{}'::jsonb;
    end if;
    return pg_catalog.jsonb_build_object('error', pg_catalog.jsonb_build_object(
        'http_code', 403,
        'message', 'Email này chưa được cấp quyền dùng Ju Study Hub.'));
end;
$$;
revoke all on function public.studyhub_before_user_created(jsonb)
    from public, anon, authenticated, service_role;
grant execute on function public.studyhub_before_user_created(jsonb) to supabase_auth_admin;

grant usage on schema public to supabase_auth_admin;
grant select on table public.allowed_emails to supabase_auth_admin;
create policy allowed_emails_auth_admin_read on public.allowed_emails
    for select to supabase_auth_admin using (true);

-- ---- layer 2: RLS ---------------------------------------------------------------
-- True when the signed JWT's email claim is on the list. SECURITY DEFINER so callers
-- need no access to the list itself; owned by the migration role, which owns the table.
create function public.studyhub_is_allowed()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1 from public.allowed_emails a
        where a.email = pg_catalog.lower(pg_catalog.btrim(coalesce(auth.jwt()->>'email', '')))
    )
$$;
revoke all on function public.studyhub_is_allowed() from public, anon, authenticated, service_role;
grant execute on function public.studyhub_is_allowed() to authenticated, studyhub_quiz_rpc;

create policy quiz_progress_allowlist on public.quiz_progress
    as restrictive for all to authenticated, studyhub_quiz_rpc
    using ((select public.studyhub_is_allowed()))
    with check ((select public.studyhub_is_allowed()));
create policy bookmarks_allowlist on public.bookmarks
    as restrictive for all to authenticated
    using ((select public.studyhub_is_allowed()))
    with check ((select public.studyhub_is_allowed()));
create policy mistakes_allowlist on public.mistakes
    as restrictive for all to authenticated
    using ((select public.studyhub_is_allowed()))
    with check ((select public.studyhub_is_allowed()));
create policy review_rounds_allowlist on public.review_rounds
    as restrictive for all to authenticated
    using ((select public.studyhub_is_allowed()))
    with check ((select public.studyhub_is_allowed()));

commit;
