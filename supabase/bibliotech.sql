begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.biblioteca_admins (
  usuario_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.biblioteca_e_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from private.biblioteca_admins where usuario_id = auth.uid()
  );
$$;

create table if not exists public.biblioteca (
  id integer primary key check (id = 1),
  versao integer not null default 0,
  dados jsonb not null default '{"livros":[],"usuarios":[],"emprestimos":[],"alteracoes":[],"lidas":{}}'
);

insert into public.biblioteca (id) values (1) on conflict (id) do nothing;

alter table public.biblioteca enable row level security;
revoke all on public.biblioteca from public, anon, authenticated;
grant select, update (dados, versao) on public.biblioteca to authenticated;

drop policy if exists biblioteca_leitura_admin on public.biblioteca;
create policy biblioteca_leitura_admin on public.biblioteca
  for select to authenticated using ((select public.biblioteca_e_admin()));

drop policy if exists biblioteca_edicao_admin on public.biblioteca;
create policy biblioteca_edicao_admin on public.biblioteca
  for update to authenticated using ((select public.biblioteca_e_admin()))
  with check ((select public.biblioteca_e_admin()));

create or replace function public.biblioteca_catalogo()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', livro->>'id',
    'titulo', livro->>'titulo',
    'autor', livro->>'autor',
    'categoria', livro->>'categoria',
    'disponivel', not exists (
      select 1 from jsonb_array_elements(b.dados->'emprestimos') as emprestimo
      where emprestimo->>'id' = livro->>'id' and emprestimo->>'situacao' <> 'Devolvido'
    )
  ) order by livro->>'titulo'), '[]'::jsonb)
  from public.biblioteca b
  cross join lateral jsonb_array_elements(b.dados->'livros') as livro
  where b.id = 1 and auth.uid() is not null;
$$;

create or replace function public.biblioteca_contas()
returns table (id uuid, nome text, email text, confirmado_em timestamptz)
language sql stable security definer
set search_path = ''
as $$
  select
    u.id, coalesce(u.raw_user_meta_data->>'nome', ''), u.email::text, u.email_confirmed_at
  from auth.users u
  where public.biblioteca_e_admin() and u.email is not null and u.email_confirmed_at is not null
  order by u.email_confirmed_at desc;
$$;

revoke execute on function public.biblioteca_e_admin() from public, anon, authenticated;
revoke execute on function public.biblioteca_catalogo() from public, anon, authenticated;
revoke execute on function public.biblioteca_contas() from public, anon, authenticated;
grant execute on function public.biblioteca_e_admin() to authenticated;
grant execute on function public.biblioteca_catalogo() to authenticated;
grant execute on function public.biblioteca_contas() to authenticated;

commit;
