# BiblioTech

Sistema de gestão de biblioteca em React e Vite. A versão online usa o Supabase para autenticar as contas e guardar os dados da biblioteca.

## Configurar uma biblioteca

1. Crie um projeto no [painel do Supabase](https://supabase.com/dashboard). No projeto, abra **SQL Editor**, cole o conteúdo de `supabase/bibliotech.sql` e execute.
2. Em **Authentication**, habilite o provedor de e-mail, o cadastro de usuários e a opção **Confirm email**. Para enviar confirmações e links de recuperação a usuários fora da equipe do projeto, configure um **SMTP próprio** em **Authentication → Emails → SMTP Settings**. O serviço padrão de e-mail do Supabase é voltado a testes com a equipe do projeto. [Configuração de SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
3. Em **Authentication → URL Configuration**, defina **Site URL** como o endereço HTTPS onde o BiblioTech será publicado. Adicione os endereços de retorno autorizados do site, incluindo `/redefinir-senha`. Para testar no seu computador, adicione também `http://localhost:5173` e `http://localhost:5173/redefinir-senha`.
4. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com a URL e a chave **publishable** do projeto. Use somente a chave pública no frontend. As chaves secretas e `service_role` ficam no servidor.
5. Instale as dependências e inicie o site.

   ```sh
   npm ci
   npm run dev
   ```

## Dar acesso ao primeiro administrador

Crie a conta pelo BiblioTech e confirme o e-mail. Na tela **Authentication → Users** do Supabase, confira o e-mail e copie o UID dessa conta. Em **SQL Editor**, execute o comando abaixo substituindo `UID_DA_CONTA` pelo UID copiado. Saia do BiblioTech e entre novamente.

```sql
insert into private.biblioteca_admins (usuario_id)
select id from auth.users
where id = 'UID_DA_CONTA'::uuid and email_confirmed_at is not null
on conflict do nothing;
```

- A conta de leitor acessa o catálogo. Em **Contas confirmadas**, o administrador pode abrir o formulário de cadastro da biblioteca com o nome e e-mail já preenchidos.
- A área de administração concentra acervo, leitores, empréstimos, devoluções, histórico e notificações. O servidor confere a permissão antes de liberar dados administrativos ou aceitar gravações.
- O banco começa vazio. Os dados de demonstração guardados no navegador pela versão anterior continuam naquele navegador e não são enviados ao Supabase automaticamente.

## Publicar para acessar de outro computador

Execute `npm run build` com a URL e a chave pública configuradas no ambiente da hospedagem. Publique a pasta `dist` em um endereço HTTPS. Configure o servidor para entregar `index.html` nas rotas do aplicativo, incluindo `/redefinir-senha` e `/admin`. Confirme que o endereço de produção está incluído nas URLs autorizadas do Supabase e teste o cadastro e a recuperação de senha com um e-mail seu.

`npm run lint` verifica o código. `npm run build` gera a versão para publicação.
