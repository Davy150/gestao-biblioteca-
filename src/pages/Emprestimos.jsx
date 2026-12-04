import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBiblioteca } from "./Biblioteca";
import "./Emprestimos.css";

const livrosPadrao = [
  {
    id: "LIT-001",
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    localizacao: "Estante A · Prateleira 03",
    status: "Disponível",
  },
  {
    id: "LIT-003",
    titulo: "A hora da estrela",
    autor: "Clarice Lispector",
    localizacao: "Estante B · Prateleira 01",
    status: "Disponível",
  },
  {
    id: "INF-018",
    titulo: "O pequeno príncipe",
    autor: "Antoine de Saint-Exupéry",
    localizacao: "Estante D · Prateleira 02",
    status: "Disponível",
  },
  {
    id: "BIO-012",
    titulo: "Quarto de despejo",
    autor: "Carolina Maria de Jesus",
    localizacao: "Estante C · Prateleira 02",
    status: "Disponível",
  },
];

const emprestimosPadrao = [
  {
    id: "LIT-002",
    livro: "Torto arado",
    autor: "Itamar Vieira Junior",
    leitor: "Mariana Costa",
    matricula: "USR-0042",
    retirada: "18 jun 2025",
    devolucaoPrevista: "25 jun 2025",
    situacao: "Emprestado",
  },
  {
    id: "LIT-004",
    livro: "Capitães da areia",
    autor: "Jorge Amado",
    leitor: "João Pedro Lima",
    matricula: "USR-0031",
    retirada: "08 jun 2025",
    devolucaoPrevista: "15 jun 2025",
    situacao: "Em atraso",
  },
  {
    id: "HIS-009",
    livro: "Sapiens",
    autor: "Yuval Noah Harari",
    leitor: "Rafael Almeida",
    matricula: "USR-0027",
    retirada: "20 jun 2025",
    devolucaoPrevista: "27 jun 2025",
    situacao: "Emprestado",
  },
  {
    id: "LIT-015",
    livro: "1984",
    autor: "George Orwell",
    leitor: "Lucas Ferreira",
    matricula: "USR-0051",
    retirada: "09 jun 2025",
    devolucaoPrevista: "16 jun 2025",
    situacao: "Em atraso",
  },
  {
    id: "LIT-019",
    livro: "O cortiço",
    autor: "Aluísio Azevedo",
    leitor: "Beatriz Souza",
    matricula: "USR-0063",
    retirada: "10 jun 2025",
    devolucaoPrevista: "17 jun 2025",
    situacao: "Em atraso",
  },
];

function formatarData(valor) {
  const nums = valor.replace(/\D/g, "").slice(0, 8);
  if (nums.length <= 2) return nums;
  if (nums.length <= 4) return `${nums.slice(0, 2)}/${nums.slice(2)}`;
  return `${nums.slice(0, 2)}/${nums.slice(2, 4)}/${nums.slice(4)}`;
}

function converterDataBR(dataStr) {
  const partes = dataStr.split("/");
  if (partes.length !== 3 || partes[2].length !== 4) return null;
  const [dia, mes, ano] = partes.map(Number);
  return new Date(ano, mes - 1, dia);
}

export function Emprestimos() {
  const navigate = useNavigate();
  const biblioteca = useBiblioteca?.() || {};

  const [livrosLocais, setLivrosLocais] = useState(
    biblioteca.livros && biblioteca.livros.length > 0
      ? biblioteca.livros
      : livrosPadrao,
  );

  const [registrosLocais, setRegistrosLocais] = useState(
    biblioteca.emprestimos && biblioteca.emprestimos.length > 0
      ? biblioteca.emprestimos
      : emprestimosPadrao,
  );

  const livros =
    biblioteca.livros && biblioteca.livros.length > 0
      ? biblioteca.livros
      : livrosLocais;

  const registros =
    biblioteca.emprestimos && biblioteca.emprestimos.length > 0
      ? biblioteca.emprestimos
      : registrosLocais;

  const livrosDisponiveis = livros.filter((l) => l.status === "Disponível");

  const [abaAtiva, setAbaAtiva] = useState("Ativos");
  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("Vencimento");

  // Telas: 'lista' | 'novo' | 'sucesso-emprestimo' | 'devolucao' | 'sucesso-devolucao'
  const [tela, setTela] = useState("lista");
  const [itemSelecionado, setItemSelecionado] = useState(null);

  // Estados do formulário Novo Empréstimo
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(
    "Mariana Costa · USR-0042",
  );
  const [livroSelecionado, setLivroSelecionado] = useState(
    "Dom Casmurro · LIT-001",
  );
  const [dataEmprestimo, setDataEmprestimo] = useState("18/06/2025");
  const [devolucaoPrevista, setDevolucaoPrevista] = useState("25/06/2025");
  const [erroPrazo, setErroPrazo] = useState(false);

  // Estados do formulário Registrar Devolução
  const [dataDevolucao, setDataDevolucao] = useState("18/06/2025");
  const [observacoes, setObservacoes] = useState("Exemplar em bom estado.");

  const abrirNovoEmprestimo = () => {
    setErroPrazo(false);
    if (livrosDisponiveis.length > 0) {
      setLivroSelecionado(
        `${livrosDisponiveis[0].titulo} · ${livrosDisponiveis[0].id}`,
      );
    }
    setTela("novo");
  };

  const validarDatas = (inicioStr, fimStr) => {
    const dtInicio = converterDataBR(inicioStr);
    const dtFim = converterDataBR(fimStr);
    if (!dtInicio || !dtFim) return false;
    return dtFim <= dtInicio;
  };

  const handleConfirmarEmprestimo = (e) => {
    e.preventDefault();

    if (erroPrazo || validarDatas(dataEmprestimo, devolucaoPrevista)) {
      setErroPrazo(true);
      return;
    }

    const [tituloLivro, codigoLivro] = livroSelecionado.split(" · ");
    const [nomeLeitor, matriculaLeitor] = usuarioSelecionado.split(" · ");
    const livroObj = livros.find((l) => l.id === codigoLivro);

    const novoRegistro = {
      id: codigoLivro || `LIT-${Math.floor(100 + Math.random() * 900)}`,
      livro: tituloLivro || "Dom Casmurro",
      autor: livroObj ? livroObj.autor : "Machado de Assis",
      leitor: nomeLeitor || "Mariana Costa",
      matricula: matriculaLeitor || "USR-0042",
      retirada: dataEmprestimo,
      devolucaoPrevista: devolucaoPrevista,
      situacao: "Emprestado",
    };

    if (typeof biblioteca.registrarEmprestimo === "function") {
      biblioteca.registrarEmprestimo(novoRegistro);
    }

    setRegistrosLocais((prev) => [novoRegistro, ...prev]);
    setLivrosLocais((prev) =>
      prev.map((l) =>
        l.id === novoRegistro.id ? { ...l, status: "Emprestado" } : l,
      ),
    );
    setItemSelecionado(novoRegistro);
    setTela("sucesso-emprestimo");
  };

  const abrirDevolucao = (item) => {
    setItemSelecionado(item);
    setDataDevolucao("18/06/2025");
    setObservacoes("Exemplar em bom estado.");
    setTela("devolucao");
  };

  const handleConfirmarDevolucao = (e) => {
    e.preventDefault();
    if (!itemSelecionado) return;

    if (typeof biblioteca.registrarDevolucao === "function") {
      biblioteca.registrarDevolucao(itemSelecionado.id);
    }

    setRegistrosLocais((prev) =>
      prev.map((reg) =>
        reg.id === itemSelecionado.id && reg.situacao !== "Devolvido"
          ? { ...reg, situacao: "Devolvido" }
          : reg,
      ),
    );
    setLivrosLocais((prev) =>
      prev.map((l) =>
        l.id === itemSelecionado.id ? { ...l, status: "Disponível" } : l,
      ),
    );
    setTela("sucesso-devolucao");
  };

  // 1. TELA: NOVO EMPRÉSTIMO
  if (tela === "novo") {
    const livroAtualObj = livrosDisponiveis.find(
      (l) => `${l.titulo} · ${l.id}` === livroSelecionado,
    );

    return (
      <div className="emprestimos-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("lista")}
          >
            ← Voltar
          </button>

          <div className="emp-header-block">
            <h1 className="emp-title">Novo empréstimo</h1>
            <p className="emp-subtitle">
              Conecte um livro a uma nova história.
            </p>
          </div>
        </div>

        <form onSubmit={handleConfirmarEmprestimo}>
          <div className="emp-form-card">
            <div className="emp-step-block">
              <h2 className="step-title">1. Selecione o leitor</h2>
              <div className="campo-grupo">
                <label htmlFor="usuario">Usuário *</label>
                <select
                  id="usuario"
                  value={usuarioSelecionado}
                  onChange={(e) => setUsuarioSelecionado(e.target.value)}
                >
                  <option value="Mariana Costa · USR-0042">
                    Mariana Costa · USR-0042
                  </option>
                  <option value="Ana Beatriz Santos · USR-0018">
                    Ana Beatriz Santos · USR-0018
                  </option>
                  <option value="Rafael Almeida · USR-0027">
                    Rafael Almeida · USR-0027
                  </option>
                  <option value="Gabriel Rocha · USR-0843">
                    Gabriel Rocha · USR-0843
                  </option>
                </select>
                <span className="campo-ajuda">
                  Cadastro ativo · 2 empréstimos atuais · Limite de 3.
                </span>
              </div>
            </div>

            <div className="emp-step-block">
              <h2 className="step-title">2. Escolha um exemplar disponível</h2>
              <div className="campo-grupo">
                <label htmlFor="livro">Livro / código *</label>
                <select
                  id="livro"
                  value={livroSelecionado}
                  onChange={(e) => setLivroSelecionado(e.target.value)}
                >
                  {livrosDisponiveis.length > 0 ? (
                    livrosDisponiveis.map((l) => (
                      <option key={l.id} value={`${l.titulo} · ${l.id}`}>
                        {l.titulo} · {l.id}
                      </option>
                    ))
                  ) : (
                    <option value="Dom Casmurro · LIT-001">
                      Dom Casmurro · LIT-001
                    </option>
                  )}
                </select>
                <span className="campo-ajuda">
                  Disponível ·{" "}
                  {livroAtualObj
                    ? livroAtualObj.localizacao
                    : "Estante A · Prateleira 03"}
                </span>
              </div>
            </div>

            <div className="emp-step-block">
              <h2 className="step-title">3. Defina o prazo</h2>
              <div className="emp-prazo-grid">
                <div className="campo-grupo">
                  <label htmlFor="dataEmprestimo">Data do empréstimo *</label>
                  <input
                    id="dataEmprestimo"
                    type="text"
                    value={dataEmprestimo}
                    onChange={(e) => {
                      const formatada = formatarData(e.target.value);
                      setDataEmprestimo(formatada);
                      setErroPrazo(validarDatas(formatada, devolucaoPrevista));
                    }}
                    required
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="devolucaoPrevista">
                    Devolução prevista *
                  </label>
                  <input
                    id="devolucaoPrevista"
                    type="text"
                    className={erroPrazo ? "input-error" : ""}
                    value={devolucaoPrevista}
                    onChange={(e) => {
                      const formatada = formatarData(e.target.value);
                      setDevolucaoPrevista(formatada);
                      setErroPrazo(validarDatas(dataEmprestimo, formatada));
                    }}
                    required
                  />
                  <span
                    className={`campo-ajuda ${erroPrazo ? "text-error" : ""}`}
                  >
                    A data deve ser posterior à retirada.
                  </span>
                </div>
              </div>
            </div>

            <div className="prazo-info-banner">
              <strong>Prazo de 7 dias · 1 exemplar selecionado</strong>
              <span>
                Após confirmar, o livro ficará indisponível para novos
                empréstimos.
              </span>
            </div>
          </div>

          <div className="emp-form-footer">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setErroPrazo(!erroPrazo)}
            >
              Visualizar validação de prazo
            </button>

            <div className="emp-footer-right">
              <button
                type="button"
                className="btn-secundario"
                onClick={() => setTela("lista")}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-primario">
                Confirmar empréstimo
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // 2. TELA: TUDO CERTO / EMPRÉSTIMO REGISTRADO
  if (tela === "sucesso-emprestimo") {
    return (
      <div className="emprestimos-page">
        <div className="emp-header-block">
          <h1 className="emp-title">Tudo certo</h1>
          <p className="emp-subtitle">Ação concluída com segurança.</p>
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

          <h2 className="sucesso-titulo">Empréstimo registrado!</h2>
          <p className="sucesso-descricao">
            {livroSelecionado} agora está emprestado para{" "}
            {usuarioSelecionado.split(" · ")[0]}. Devolução prevista:{" "}
            {devolucaoPrevista}.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => navigate("/acervo")}
            >
              Ver acervo atualizado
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

  // 3. TELA: REGISTRAR DEVOLUÇÃO
  if (tela === "devolucao" && itemSelecionado) {
    return (
      <div className="emprestimos-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("lista")}
          >
            ← Voltar
          </button>

          <div className="emp-header-block">
            <h1 className="emp-title">Registrar devolução</h1>
            <p className="emp-subtitle">
              Confira o exemplar antes de confirmar a entrada.
            </p>
          </div>
        </div>

        <form onSubmit={handleConfirmarDevolucao}>
          <div className="emp-form-card">
            <h2 className="devolucao-livro-titulo">{itemSelecionado.livro}</h2>
            <p className="devolucao-livro-sub">
              {itemSelecionado.autor} · Exemplar {itemSelecionado.id}
            </p>

            <div className="devolucao-resumo-grid">
              <div className="dado-item">
                <span className="dado-label">Leitor</span>
                <strong className="dado-valor">{itemSelecionado.leitor}</strong>
              </div>
              <div className="dado-item">
                <span className="dado-label">Retirada</span>
                <strong className="dado-valor">
                  {itemSelecionado.retirada}
                </strong>
              </div>
              <div className="dado-item">
                <span className="dado-label">Devolução prevista</span>
                <strong className="dado-valor">
                  {itemSelecionado.devolucaoPrevista}
                </strong>
              </div>
            </div>

            <div className="devolucao-campos">
              <div className="campo-grupo">
                <label htmlFor="dataDevolucao">Data da devolução *</label>
                <input
                  id="dataDevolucao"
                  type="text"
                  value={dataDevolucao}
                  onChange={(e) =>
                    setDataDevolucao(formatarData(e.target.value))
                  }
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="observacoes">Observações</label>
                <input
                  id="observacoes"
                  type="text"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                />
                <span className="campo-ajuda">
                  Opcional · registre danos ou observações importantes.
                </span>
              </div>
            </div>

            <p className="devolucao-nota-verde">
              A devolução libera o exemplar no acervo e preserva o histórico.
            </p>
          </div>

          <div className="devolucao-actions">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela("lista")}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primario">
              Confirmar devolução
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 4. TELA: TUDO CERTO / DEVOLUÇÃO REGISTRADA
  if (tela === "sucesso-devolucao" && itemSelecionado) {
    return (
      <div className="emprestimos-page">
        <div className="emp-header-block">
          <h1 className="emp-title">Tudo certo</h1>
          <p className="emp-subtitle">Ação concluída com segurança.</p>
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

          <h2 className="sucesso-titulo">Devolução registrada!</h2>
          <p className="sucesso-descricao">
            {itemSelecionado.livro} · {itemSelecionado.id} foi devolvido por{" "}
            {itemSelecionado.leitor} e já está disponível no acervo.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => navigate("/acervo")}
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

  // 5. TELA PRINCIPAL: LISTA DE EMPRÉSTIMOS
  const ehAtrasados = abaAtiva === "Atrasados";

  const totalAtivos = registros.filter(
    (r) => r.situacao === "Emprestado" || r.situacao === "Em atraso",
  ).length;
  const totalAtrasados = registros.filter(
    (r) => r.situacao === "Em atraso",
  ).length;

  const listaFiltrada = registros
    .filter((item) => {
      const bateAba =
        (abaAtiva === "Ativos" &&
          (item.situacao === "Emprestado" || item.situacao === "Em atraso")) ||
        (abaAtiva === "Atrasados" && item.situacao === "Em atraso") ||
        (abaAtiva === "Devolvidos" && item.situacao === "Devolvido");

      const termo = busca.toLowerCase();
      const bateBusca =
        item.livro.toLowerCase().includes(termo) ||
        item.leitor.toLowerCase().includes(termo) ||
        item.matricula.toLowerCase().includes(termo);

      return bateAba && bateBusca;
    })
    .sort((a, b) => {
      if (ordenacao === "Leitor (A-Z)") {
        return a.leitor.localeCompare(b.leitor);
      }
      return 0;
    });

  return (
    <div className="emprestimos-page">
      <div className="emp-topo">
        <div>
          <h1 className="emp-title">
            {ehAtrasados ? "Empréstimos em atraso" : "Empréstimos"}
          </h1>
          <p className="emp-subtitle">
            {ehAtrasados
              ? `${totalAtrasados} leitores precisam de um lembrete. Acompanhe e registre as devoluções.`
              : "Acompanhe retiradas, prazos e devoluções em um só lugar."}
          </p>
        </div>

        <button
          type="button"
          className="btn-primario"
          onClick={abrirNovoEmprestimo}
        >
          + Novo empréstimo
        </button>
      </div>

      {/* Abas */}
      <div className="emp-abas">
        {ehAtrasados ? (
          <>
            <button
              type="button"
              className="emp-aba-btn active"
              onClick={() => setAbaAtiva("Atrasados")}
            >
              Atrasados · {totalAtrasados}
            </button>
            <button
              type="button"
              className="emp-aba-btn"
              onClick={() => setAbaAtiva("Ativos")}
            >
              Todos · {totalAtivos}
            </button>
            <button
              type="button"
              className="emp-aba-btn"
              onClick={() => setAbaAtiva("Devolvidos")}
            >
              Devolvidos
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className={`emp-aba-btn ${abaAtiva === "Ativos" ? "active" : ""}`}
              onClick={() => setAbaAtiva("Ativos")}
            >
              Ativos · {totalAtivos}
            </button>
            <button
              type="button"
              className={`emp-aba-btn ${
                abaAtiva === "Atrasados" ? "active" : ""
              }`}
              onClick={() => setAbaAtiva("Atrasados")}
            >
              Atrasados · {totalAtrasados}
            </button>
            <button
              type="button"
              className={`emp-aba-btn ${
                abaAtiva === "Devolvidos" ? "active" : ""
              }`}
              onClick={() => setAbaAtiva("Devolvidos")}
            >
              Devolvidos
            </button>
          </>
        )}
      </div>

      {/* Barra de Busca e Filtro */}
      <div className="emp-busca-row">
        <div className="emp-busca-box">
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
            placeholder="Buscar por livro, leitor ou matrícula"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <select
          className="emp-select-vencimento"
          value={ordenacao}
          onChange={(e) => setOrdenacao(e.target.value)}
        >
          <option value="Vencimento">Vencimento</option>
          <option value="Mais recentes">Mais recentes</option>
          <option value="Leitor (A-Z)">Leitor (A-Z)</option>
        </select>
      </div>

      {/* Tabela */}
      <div className="emp-tabela-card">
        <table className="emp-tabela">
          <thead>
            <tr>
              <th>Livro</th>
              <th>Leitor</th>
              <th>Devolução prevista</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {listaFiltrada.length > 0 ? (
              listaFiltrada.map((item) => {
                const badgeClass =
                  item.situacao === "Em atraso"
                    ? "badge-atraso"
                    : item.situacao === "Devolvido"
                      ? "badge-devolvido"
                      : "badge-emprestado";

                return (
                  <tr key={`${item.id}-${item.matricula}`}>
                    <td>
                      <strong className="td-livro-titulo">{item.livro}</strong>
                      <span className="td-livro-autor">{item.autor}</span>
                    </td>
                    <td>{item.leitor}</td>
                    <td>{item.devolucaoPrevista}</td>
                    <td>
                      <span className={`emp-pill ${badgeClass}`}>
                        {item.situacao}
                      </span>
                    </td>
                    <td>
                      {item.situacao !== "Devolvido" ? (
                        <button
                          type="button"
                          className="btn-acao-link"
                          onClick={() => abrirDevolucao(item)}
                        >
                          Registrar devolução →
                        </button>
                      ) : (
                        <span className="texto-concluido">Concluído</span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="tabela-vazia">
                  Nenhum registro encontrado nesta aba.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="emp-tabela-footer">
          <span>Exibindo {listaFiltrada.length} registros</span>
          <div className="paginacao-simples">
            <span>‹</span>
            <strong>1</strong>
            <span>›</span>
          </div>
        </div>
      </div>

      {/* Card informativo inferior exclusivo da aba Atrasados */}
      {ehAtrasados && (
        <div className="emp-info-card">
          <strong>Atraso não altera a disponibilidade do exemplar.</strong>
          <p>
            O livro permanece emprestado até o registro da devolução. O
            histórico é preservado.
          </p>
        </div>
      )}
    </div>
  );
}
