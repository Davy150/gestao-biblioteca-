# BiblioTech — Sistema de Gestão de Biblioteca

O BiblioTech acompanha o trabalho no balcão de uma biblioteca. Cada exemplar tem um código próprio. Com ele, a bibliotecária consegue consultar se o livro está na estante, quem o retirou e qual é a data prevista para devolução.

**[Abrir o BiblioTech no navegador](https://gestao-biblioteca.onrender.com/)**

Na tela inicial, clique em **Entrar na biblioteca** com os dados de demonstração já preenchidos. O acervo já contém livros para explorar.

## Experimente um empréstimo

1. Em **Acervo**, abra a aba **Disponíveis** e escolha um exemplar. Anote o código para encontrá-lo depois. Para incluir um livro seu, use **+ Novo livro**.
2. Em **Usuários**, clique em **+ Novo usuário** e cadastre um leitor de exemplo. Depois de salvar, clique em **Registrar empréstimo**. O formulário já abre com esse leitor selecionado.
3. Escolha o exemplar, confira a data de retirada e o prazo de devolução e confirme. Pesquise o código no **Acervo** para ver o status **Emprestado**. Na ficha do leitor, você também encontra o livro e o prazo.
4. Em **Empréstimos**, localize a retirada e clique em **Registrar devolução**. Ao confirmar a entrega, o exemplar volta a ficar **Disponível**. Abra o **Histórico** para consultar as duas movimentações.

## O que mais dá para consultar

- **Acervo** permite pesquisar por título, autor, ISBN ou código do exemplar e filtrar por disponibilidade.
- **Visão geral** mostra quantos exemplares estão disponíveis, emprestados e em atraso, além da movimentação dos últimos sete dias.
- **Notificações** reúne avisos de devoluções previstas para hoje, empréstimos em atraso e novos leitores. Marcar um aviso como lido atualiza o contador do menu.

## Onde os dados ficam

Esta versão usa o armazenamento local do navegador (`localStorage`). Os registros continuam disponíveis ao recarregar a página. Cada navegador mantém seu próprio acervo, e limpar os dados do site remove as alterações feitas nele. Para testar o cadastro, use um nome fictício e um endereço de exemplo, como `leitor@example.com`.

## Como rodar no computador

O projeto usa React, React Router e Vite. Com Git e Node.js 24 instalados, execute no terminal:

```sh
git clone https://github.com/Davy150/gestao-biblioteca-.git
cd gestao-biblioteca-
npm ci
npm run dev
```

No VS Code, abra a pasta `gestao-biblioteca-`. Para acessar o sistema, abra o endereço indicado por **Local** no terminal. No PowerShell do Windows, os comandos equivalentes são `npm.cmd ci` e `npm.cmd run dev`.
