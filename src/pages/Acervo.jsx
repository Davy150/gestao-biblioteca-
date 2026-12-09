import { paginar } from "./paginar";
import { Paginacao } from "../components/Paginacao";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBiblioteca } from "./contextoBiblioteca";
import "./Acervo.css";

export function Acervo() {
  const navigate = useNavigate();
  const { livros: livrosAtivos, emprestimos, salvarCadastro } = useBiblioteca();

  // Telas: 'lista' | 'detalhes' | 'formulario' | 'sucesso-salvo' | 'sucesso-excluido'
  const [tela, setTela] = useState("lista");
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [modoEdicao, setModoEdicao] = useState(false);

  // Filtros da listagem
  const [abaAtiva, setAbaAtiva] = useState("Todos");
  const [pagina, setPagina] = useState(1);
  const [busca, setBusca] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");

  // Estados do formulário Novo / Editar livro
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoria, setCategoria] = useState("Romance");
  const [editora, setEditora] = useState("");
  const [ano, setAno] = useState("");
  const [codigo, setCodigo] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  const abrirDetalhes = (livro) => {
    setErro("");
    setLivroSelecionado(livro);
    setTela("detalhes");
  };

  const abrirNovoLivro = () => {
    setModoEdicao(false);
    setLivroSelecionado(null);
    setTitulo("");
    setAutor("");
    setIsbn("");
    setCategoria("Romance");
    setEditora("");
    setAno("");
    setCodigo("");
    setLocalizacao("");
    setDescricao("");
    setErro("");
    setTela("formulario");
  };

  const abrirEditarLivro = (livro) => {
    setModoEdicao(true);
    setLivroSelecionado(livro);
    setTitulo(livro.titulo || "");
    setAutor(livro.autor || "");
    setIsbn(livro.isbn || "");
    setCategoria(livro.categoria || "Romance");
    setEditora(livro.editora || "");
    setAno(livro.ano || "");
    setCodigo(livro.id || "");
    setLocalizacao(livro.localizacao || "");
    setDescricao(livro.descricao || "");
    setErro("");
    setTela("formulario");
  };

  const handleSalvarLivro = (e) => {
    e.preventDefault();

    const id = codigo.trim().toUpperCase();
    if (!id || !titulo.trim() || !autor.trim()) {
      setErro("Preencha o título, o autor e o código do exemplar.");
      return;
    }
    if (!modoEdicao && (livrosAtivos.some((livro) => livro.id.toUpperCase() === id) ||
        emprestimos.some((item) => item.id.toUpperCase() === id))) {
      setErro("Esse código já está em uso.");
      return;
    }
    if ((isbn.trim() && !/^\d{13}$/.test(isbn.trim())) || (ano.trim() && !/^\d{4}$/.test(ano.trim()))) {
      setErro("Confira o ISBN (13 dígitos) e o ano (4 dígitos).");
      return;
    }

    const dadosLivro = {
      id: modoEdicao ? livroSelecionado.id : id,
      titulo: titulo.trim(),
      autor: autor.trim(),
      isbn: isbn.trim(),
      categoria,
      editora: editora.trim(),
      ano: ano.trim(),
      localizacao: localizacao.trim(),
      descricao: descricao.trim(),
    };

    if (!salvarCadastro("livros", dadosLivro, modoEdicao ? "Cadastro atualizado" : "Livro cadastrado")) return;
    setLivroSelecionado(dadosLivro);
    setTela("sucesso-salvo");
  };

  const handleExcluirLivro = () => {
    if (livroSelecionado.status !== "Disponível" ||
        !window.confirm(`Excluir o exemplar "${livroSelecionado.titulo}"?`)) return;

    if (!salvarCadastro("livros", livroSelecionado, "Livro excluído")) return;
    setTela("sucesso-excluido");
  };

  // 1. TELA: DETALHES DO EXEMPLAR
  if (tela === "detalhes" && livroSelecionado) {
    const emprestimoAtual = emprestimos.find(
      (emp) => emp.id === livroSelecionado.id && emp.situacao !== "Devolvido",
    );

    return (
      <div className="acervo-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("lista")}
          >
            ← Voltar
          </button>

          <div className="acervo-header-block">
            <h1 className="acervo-title">{livroSelecionado.titulo}</h1>
            <p className="acervo-subtitle">
              Detalhes do exemplar · {livroSelecionado.id}
            </p>
          </div>
        </div>

        <div className="acervo-detalhes-card">
          <div className="detalhes-topo">
            <div>
              <h2 className="detalhes-livro-titulo">
                {livroSelecionado.titulo}
              </h2>
              <p className="detalhes-livro-autor">{livroSelecionado.autor}</p>
            </div>

            <span
              className={`acervo-pill ${
                livroSelecionado.status === "Disponível"
                  ? "badge-disponivel"
                  : "badge-emprestado"
              }`}
            >
              {livroSelecionado.status}
            </span>
          </div>

          <div className="detalhes-specs-grid">
            <div className="spec-item">
              <span className="spec-label">ISBN</span>
              <strong className="spec-valor">
                {livroSelecionado.isbn || "—"}
              </strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Categoria</span>
              <strong className="spec-valor">
                {livroSelecionado.categoria}
              </strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Editora / ano</span>
              <strong className="spec-valor">
                {livroSelecionado.editora || "—"} ·{" "}
                {livroSelecionado.ano || "—"}
              </strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Localização</span>
              <strong className="spec-valor">
                {livroSelecionado.localizacao || "—"}
              </strong>
            </div>
          </div>

          <p className="detalhes-descricao">
            {livroSelecionado.descricao ||
              "Sem descrição."}
          </p>

          <div className="detalhes-acoes">
            {emprestimoAtual ? (
              <button
                type="button"
                className="btn-primario"
                onClick={() => navigate("/emprestimos", { state: { devolucao: emprestimoAtual.registroId } })}
              >
                Registrar devolução
              </button>
            ) : (
              <button
                type="button"
                className="btn-primario"
                onClick={() => navigate("/emprestimos", { state: { novo: true, livroId: livroSelecionado.id } })}
              >
                Emprestar exemplar
              </button>
            )}

            <button
              type="button"
              className="btn-secundario"
              onClick={() => abrirEditarLivro(livroSelecionado)}
            >
              Editar livro
            </button>

            <button
              type="button"
              className="btn-perigo"
              onClick={handleExcluirLivro}
              disabled={livroSelecionado.status !== "Disponível"}
            >
              Excluir livro
            </button>
          </div>
        </div>

        {livroSelecionado.status !== "Disponível" && (
          <div className="acervo-emprestimo-card">
            <h3>Empréstimo em andamento</h3>
            <p>
              {emprestimoAtual
                ? `${emprestimoAtual.leitor} · Retirada em ${emprestimoAtual.retirada} · Devolução até ${emprestimoAtual.devolucaoPrevista}.`
                : "Consulte o registro em Empréstimos."}
            </p>
            <button
              type="button"
              className="btn-acao-link"
              onClick={() => navigate("/historico")}
            >
              Ver histórico completo →
            </button>
          </div>
        )}
      </div>
    );
  }

  // 2. TELA: NOVO LIVRO / EDITAR LIVRO
  if (tela === "formulario") {
    return (
      <div className="acervo-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela(modoEdicao ? "detalhes" : "lista")}
          >
            ← Voltar
          </button>

          <div className="acervo-header-block">
            <h1 className="acervo-title">
              {modoEdicao ? "Editar livro" : "Novo livro"}
            </h1>
            <p className="acervo-subtitle">
              {modoEdicao
                ? "Atualize as informações bibliográficas e os dados do exemplar."
                : "Cadastre uma obra e seu exemplar no acervo."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSalvarLivro}>
          {erro && <p role="alert">{erro}</p>}
          <div className="acervo-form-card">
            <div className="form-secao">
              <h2 className="form-secao-titulo">Informações bibliográficas</h2>
              <p className="form-secao-aviso">
                Os campos com * são obrigatórios.
              </p>

              <div className="form-grid-2">
                <div className="campo-grupo">
                  <label htmlFor="titulo">Título *</label>
                  <input
                    id="titulo"
                    type="text"
                    placeholder="O avesso da pele"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    required
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="autor">Autor(a) *</label>
                  <input
                    id="autor"
                    type="text"
                    placeholder="Jeferson Tenório"
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                    required
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="isbn">ISBN</label>
                  <input
                    id="isbn"
                    type="text"
                    placeholder="9788535933390"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                  />
                  <span className="campo-ajuda">
                    13 dígitos, sem espaços ou hífens.
                  </span>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="categoria">Categoria *</label>
                  <select
                    id="categoria"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                  >
                    <option value="Romance">Romance</option>
                    <option value="Literatura">Literatura</option>
                    <option value="Infantojuvenil">Infantojuvenil</option>
                    <option value="Biografia">Biografia</option>
                    <option value="Tecnologia">Tecnologia</option>
                    <option value="Ficção brasileira">Ficção brasileira</option>
                  </select>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="editora">Editora</label>
                  <input
                    id="editora"
                    type="text"
                    placeholder="Companhia das Letras"
                    value={editora}
                    onChange={(e) => setEditora(e.target.value)}
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="ano">Ano de publicação</label>
                  <input
                    id="ano"
                    type="text"
                    placeholder="2020"
                    maxLength={4}
                    value={ano}
                    onChange={(e) => setAno(e.target.value)}
                  />
                  <span className="campo-ajuda">Use quatro dígitos.</span>
                </div>
              </div>
            </div>

            <div className="form-secao">
              <h2 className="form-secao-titulo">Dados do exemplar</h2>

              <div className="form-grid-2">
                <div className="campo-grupo">
                  <label htmlFor="codigo">Código de patrimônio *</label>
                  <input
                    id="codigo"
                    type="text"
                    placeholder="LIT-1285"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    required
                    disabled={modoEdicao}
                  />
                  <span className="campo-ajuda">
                    Deve ser único para cada exemplar.
                  </span>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="localizacao">Localização *</label>
                  <input
                    id="localizacao"
                    type="text"
                    placeholder="Estante A · Prateleira 03"
                    value={localizacao}
                    onChange={(e) => setLocalizacao(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="campo-grupo" style={{ marginTop: "16px" }}>
                <label htmlFor="descricao">Descrição</label>
                <input
                  id="descricao"
                  type="text"
                  placeholder="Clássico da literatura brasileira."
                  maxLength={500}
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
                <span className="campo-ajuda">
                  Opcional · até 500 caracteres.
                </span>
              </div>
            </div>
          </div>

          <div className="acervo-form-footer">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela(modoEdicao ? "detalhes" : "lista")}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primario">
              Salvar livro
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 3. TELA: TUDO CERTO / LIVRO SALVO COM SUCESSO
  if (tela === "sucesso-salvo") {
    return (
      <div className="acervo-page">
        <div className="acervo-header-block">
          <h1 className="acervo-title">Tudo certo</h1>
          <p className="acervo-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1e563f"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Livro salvo com sucesso</h2>
          <p className="sucesso-descricao">
            As informações bibliográficas e os dados do exemplar foram salvos.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => setTela("lista")}
            >
              Voltar ao acervo
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => navigate("/historico")}
            >
              Ver histórico
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. TELA: TUDO CERTO / LIVRO EXCLUÍDO
  if (tela === "sucesso-excluido" && livroSelecionado) {
    return (
      <div className="acervo-page">
        <div className="acervo-header-block">
          <h1 className="acervo-title">Tudo certo</h1>
          <p className="acervo-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1e563f"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Livro excluído</h2>
          <p className="sucesso-descricao">
            {livroSelecionado.titulo} · {livroSelecionado.id} foi removido do
            acervo. As movimentações anteriores foram preservadas.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => {
                setLivroSelecionado(null);
                setTela("lista");
              }}
            >
              Voltar ao acervo
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => navigate("/historico")}
            >
              Ver histórico
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 5. TELA PRINCIPAL: LISTAGEM DO ACERVO
  const totalLivros = livrosAtivos.length;
  const totalDisponiveis = livrosAtivos.filter(
    (l) => l.status === "Disponível",
  ).length;
  const totalEmprestados = livrosAtivos.filter(
    (l) => l.status !== "Disponível",
  ).length;

  const categoriasUnicas = [
    "Todas",
    ...Array.from(new Set(livrosAtivos.map((l) => l.categoria))),
  ];

  const livrosFiltrados = livrosAtivos.filter((livro) => {
    const bateAba =
      abaAtiva === "Todos" ||
      (abaAtiva === "Disponíveis" && livro.status === "Disponível") ||
      (abaAtiva === "Emprestados" && livro.status !== "Disponível");

    const bateCategoria =
      categoriaFiltro === "Todas" || livro.categoria === categoriaFiltro;

    const termo = busca.trim().toLowerCase();
    const bateBusca =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      (livro.isbn && livro.isbn.toLowerCase().includes(termo)) ||
      livro.id.toLowerCase().includes(termo);

    return bateAba && bateCategoria && bateBusca;
  });

  const resultado = paginar(livrosFiltrados, pagina);

  return (
    <div className="acervo-page">
      <div className="acervo-topo">
        <div>
          <h1 className="acervo-title">Acervo</h1>
          <p className="acervo-subtitle">
            Organize os livros e acompanhe a disponibilidade de cada exemplar.
          </p>
        </div>

        <button type="button" className="btn-primario" onClick={abrirNovoLivro}>
          + Novo livro
        </button>
      </div>

      {/* Abas */}
      <div className="acervo-abas">
        <button
          type="button"
          className={`acervo-aba-btn ${abaAtiva === "Todos" ? "active" : ""}`}
          onClick={() => { setAbaAtiva("Todos"); setPagina(1); }}
        >
          Todos os livros · {totalLivros}
        </button>

        <button
          type="button"
          className={`acervo-aba-btn ${
            abaAtiva === "Disponíveis" ? "active" : ""
          }`}
          onClick={() => { setAbaAtiva("Disponíveis"); setPagina(1); }}
        >
          Disponíveis · {totalDisponiveis}
        </button>

        <button
          type="button"
          className={`acervo-aba-btn ${
            abaAtiva === "Emprestados" ? "active" : ""
          }`}
          onClick={() => { setAbaAtiva("Emprestados"); setPagina(1); }}
        >
          Emprestados · {totalEmprestados}
        </button>
      </div>

      {/* Barra de Busca e Filtro */}
      <div className="acervo-busca-row">
        <div className="acervo-busca-box">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por título, autor ou ISBN"
            value={busca}
            onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
          />
        </div>

        <select
          className="acervo-select-categoria"
          value={categoriaFiltro}
          onChange={(e) => { setCategoriaFiltro(e.target.value); setPagina(1); }}
        >
          {categoriasUnicas.map((cat) => (
            <option key={cat} value={cat}>
              Categoria: {cat}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn-secundario"
          onClick={() => {
            setPagina(1);
            setBusca("");
            setCategoriaFiltro("Todas");
            setAbaAtiva("Todos");
          }}
        >
          Limpar filtros
        </button>
      </div>

      {/* Tabela */}
      <div className="acervo-tabela-card">
        <table className="acervo-tabela">
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Categoria</th>
              <th>Código</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {livrosFiltrados.length > 0 ? (
              resultado.itens.map((livro) => {
                const ehDisponivel = livro.status === "Disponível";
                return (
                  <tr
                    key={livro.id}
                    className="acervo-linha-clicavel"
                    onClick={() => abrirDetalhes(livro)}
                  >
                    <td className="td-titulo-principal">{livro.titulo}</td>
                    <td>{livro.autor}</td>
                    <td>{livro.categoria}</td>
                    <td className="td-codigo">{livro.id}</td>
                    <td>
                      <span
                        className={`acervo-pill ${
                          ehDisponivel ? "badge-disponivel" : "badge-emprestado"
                        }`}
                      >
                        {livro.status}
                      </span>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="btn-acao-link"
                        onClick={() => abrirDetalhes(livro)}
                      >
                        Ver detalhes →
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="tabela-vazia">
                  Nenhum livro encontrado com os filtros atuais.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="acervo-tabela-footer">
          <span>Exibindo {resultado.itens.length} de {livrosFiltrados.length} registros</span>
          <Paginacao atual={resultado.atual} totalPaginas={resultado.totalPaginas} onChange={setPagina} />
        </div>
      </div>

      <p className="acervo-nota-rodape">
        Cada linha representa um exemplar. O status muda automaticamente após
        empréstimos e devoluções.
      </p>
    </div>
  );
}
