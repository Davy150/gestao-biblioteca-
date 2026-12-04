import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBiblioteca } from "./Biblioteca";
import "./Acervo.css";

const livrosPadrao = [
  {
    id: "LIT-001",
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    isbn: "9788535914849",
    categoria: "Romance",
    editora: "Companhia das Letras",
    ano: "2016",
    localizacao: "Estante A · Prateleira 03",
    descricao:
      "Um dos grandes clássicos da literatura brasileira, narrado por Bento Santiago, que revisita sua juventude e sua relação com Capitu.",
    status: "Disponível",
  },
  {
    id: "LIT-002",
    titulo: "Torto arado",
    autor: "Itamar Vieira Junior",
    isbn: "9788582850947",
    categoria: "Romance",
    editora: "Todavia",
    ano: "2019",
    localizacao: "Estante A · Prateleira 05",
    descricao:
      "Nas profundezas do sertão baiano, as irmãs Bibiana e Belonísia encontram uma velha e misteriosa faca na mala guardada sob a cama da avó.",
    status: "Emprestado",
  },
  {
    id: "LIT-003",
    titulo: "A hora da estrela",
    autor: "Clarice Lispector",
    isbn: "9788532508126",
    categoria: "Literatura",
    editora: "Rocco",
    ano: "1998",
    localizacao: "Estante B · Prateleira 01",
    descricao:
      "A história de Macabéa, uma jovem datilógrafa alagoana que tenta sobreviver no Rio de Janeiro.",
    status: "Disponível",
  },
  {
    id: "INF-018",
    titulo: "O pequeno príncipe",
    autor: "Antoine de Saint-Exupéry",
    isbn: "9788595081512",
    categoria: "Infantojuvenil",
    editora: "HarperCollins",
    ano: "2018",
    localizacao: "Estante D · Prateleira 02",
    descricao:
      "Um piloto cai com seu avião no deserto do Saara e encontra um pequeno príncipe vindo de outro planeta.",
    status: "Disponível",
  },
  {
    id: "LIT-004",
    titulo: "Capitães da areia",
    autor: "Jorge Amado",
    isbn: "9788535914061",
    categoria: "Romance",
    editora: "Companhia das Letras",
    ano: "2008",
    localizacao: "Estante A · Prateleira 04",
    descricao:
      "Retrata a vida de um grupo de meninos de rua que vivem em um trapiche abandonado em Salvador.",
    status: "Emprestado",
  },
  {
    id: "BIO-012",
    titulo: "Quarto de despejo",
    autor: "Carolina Maria de Jesus",
    isbn: "9788508171279",
    categoria: "Biografia",
    editora: "Ática",
    ano: "2014",
    localizacao: "Estante C · Prateleira 02",
    descricao:
      "Diário da catadora de papel Carolina Maria de Jesus, que relata o cotidiano da favela do Canindé em São Paulo.",
    status: "Disponível",
  },
];

export function Acervo() {
  const navigate = useNavigate();
  const biblioteca = useBiblioteca?.() || {};

  // Usa os livros do contexto global se existirem, mantendo estado local sincronizado
  const [livrosLocais, setLivrosLocais] = useState(
    biblioteca.livros && biblioteca.livros.length > 0
      ? biblioteca.livros
      : livrosPadrao,
  );

  // Mantém uma lista local de IDs excluídos caso o contexto global não tenha função removerLivro
  const [idsExcluidos, setIdsExcluidos] = useState([]);

  const livrosAtivos = (
    biblioteca.livros && biblioteca.livros.length > 0
      ? biblioteca.livros
      : livrosLocais
  ).filter((livro) => !idsExcluidos.includes(livro.id));

  // Telas: 'lista' | 'detalhes' | 'formulario' | 'sucesso-salvo' | 'sucesso-excluido'
  const [tela, setTela] = useState("lista");
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [modoEdicao, setModoEdicao] = useState(false);

  // Filtros da listagem
  const [abaAtiva, setAbaAtiva] = useState("Todos");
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

  const abrirDetalhes = (livro) => {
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
    setTela("formulario");
  };

  const handleSalvarLivro = (e) => {
    e.preventDefault();

    const dadosLivro = {
      id: codigo.trim() || `LIT-${Math.floor(100 + Math.random() * 900)}`,
      titulo: titulo.trim(),
      autor: autor.trim(),
      isbn: isbn.trim() || "9788535933390",
      categoria,
      editora: editora.trim() || "Companhia das Letras",
      ano: ano.trim() || "2020",
      localizacao: localizacao.trim() || "Estante A · Prateleira 03",
      descricao: descricao.trim() || "Exemplar cadastrado no acervo.",
      status:
        modoEdicao && livroSelecionado ? livroSelecionado.status : "Disponível",
    };

    if (modoEdicao && livroSelecionado) {
      if (typeof biblioteca.editarLivro === "function") {
        biblioteca.editarLivro(livroSelecionado.id, dadosLivro);
      }
      setLivrosLocais((prev) =>
        prev.map((item) =>
          item.id === livroSelecionado.id ? dadosLivro : item,
        ),
      );
      setLivroSelecionado(dadosLivro);
    } else {
      if (typeof biblioteca.adicionarLivro === "function") {
        biblioteca.adicionarLivro(dadosLivro);
      }
      setLivrosLocais((prev) => [dadosLivro, ...prev]);
    }

    setTela("sucesso-salvo");
  };

  const handleExcluirLivro = () => {
    if (!livroSelecionado) return;

    if (typeof biblioteca.removerLivro === "function") {
      biblioteca.removerLivro(livroSelecionado.id);
    } else if (typeof biblioteca.excluirLivro === "function") {
      biblioteca.excluirLivro(livroSelecionado.id);
    }

    setIdsExcluidos((prev) => [...prev, livroSelecionado.id]);
    setLivrosLocais((prev) =>
      prev.filter((item) => item.id !== livroSelecionado.id),
    );
    setTela("sucesso-excluido");
  };

  // 1. TELA: DETALHES DO EXEMPLAR
  if (tela === "detalhes" && livroSelecionado) {
    const emprestimoAtual = (biblioteca.emprestimos || []).find(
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
                {livroSelecionado.isbn || "9788535914849"}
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
                {livroSelecionado.editora || "Companhia das Letras"} ·{" "}
                {livroSelecionado.ano || "2016"}
              </strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Localização</span>
              <strong className="spec-valor">
                {livroSelecionado.localizacao || "Estante A · Prateleira 03"}
              </strong>
            </div>
          </div>

          <p className="detalhes-descricao">
            {livroSelecionado.descricao ||
              "Um dos grandes clássicos do acervo, disponível para consulta e empréstimo."}
          </p>

          <div className="detalhes-acoes">
            {livroSelecionado.status !== "Disponível" && (
              <button
                type="button"
                className="btn-primario"
                onClick={() => navigate("/emprestimos")}
              >
                Registrar devolução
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
                : "Mariana Costa · Retirada em 18 jun 2025 · Devolução até 25 jun 2025."}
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

    const termo = busca.toLowerCase();
    const bateBusca =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      (livro.isbn && livro.isbn.toLowerCase().includes(termo)) ||
      livro.id.toLowerCase().includes(termo);

    return bateAba && bateCategoria && bateBusca;
  });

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
          onClick={() => setAbaAtiva("Todos")}
        >
          Todos os livros · {totalLivros}
        </button>

        <button
          type="button"
          className={`acervo-aba-btn ${
            abaAtiva === "Disponíveis" ? "active" : ""
          }`}
          onClick={() => setAbaAtiva("Disponíveis")}
        >
          Disponíveis · {totalDisponiveis}
        </button>

        <button
          type="button"
          className={`acervo-aba-btn ${
            abaAtiva === "Emprestados" ? "active" : ""
          }`}
          onClick={() => setAbaAtiva("Emprestados")}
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
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <select
          className="acervo-select-categoria"
          value={categoriaFiltro}
          onChange={(e) => setCategoriaFiltro(e.target.value)}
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
            setBusca("");
            setCategoriaFiltro("Todas");
            setAbaAtiva("Todos");
          }}
        >
          Filtrar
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
              livrosFiltrados.map((livro) => {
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
          <span>Exibindo {livrosFiltrados.length} registros</span>
          <div className="paginacao-simples">
            <span>‹</span>
            <strong>1</strong>
            <span>›</span>
          </div>
        </div>
      </div>

      <p className="acervo-nota-rodape">
        Cada linha representa um exemplar. O status muda automaticamente após
        empréstimos e devoluções.
      </p>
    </div>
  );
}
