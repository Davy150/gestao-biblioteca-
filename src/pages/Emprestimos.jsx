import { paginar } from "./paginar";
import { Paginacao } from "../components/Paginacao";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useBiblioteca } from "./contextoBiblioteca";
import { mascaraData } from "./mascaras";
import { adicionarDias, converterDataBR, dataBR } from "./datas";
import "./Emprestimos.css";

export function Emprestimos() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { livros, usuarios, emprestimos: registros, registrarEmprestimo, registrarDevolucao } = useBiblioteca();
  const livrosDisponiveis = livros.filter((livro) => livro.status === "Disponível");
  const leitores = usuarios.filter((usuario) => usuario.situacao === "Ativo" && usuario.emprestimosAtivos < 3);
  const devolucaoInicial = registros.find((item) => item.registroId === state?.devolucao && item.situacao !== "Devolvido");

  const [abaAtiva, setAbaAtiva] = useState(state?.aba || "Ativos");
  const [pagina, setPagina] = useState(1);
  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("Vencimento");
  const [tela, setTela] = useState(devolucaoInicial ? "devolucao" : state?.novo ? "novo" : "lista");
  const [itemSelecionado, setItemSelecionado] = useState(devolucaoInicial);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(() => leitores.find((item) => item.id === state?.usuarioId)?.id || "");
  const [livroSelecionado, setLivroSelecionado] = useState(() => livrosDisponiveis.find((item) => item.id === state?.livroId)?.id || "");
  const [dataEmprestimo, setDataEmprestimo] = useState(() => dataBR());
  const [devolucaoPrevista, setDevolucaoPrevista] = useState(() => dataBR(adicionarDias(new Date(), 7)));
  const [dataDevolucao, setDataDevolucao] = useState(() => dataBR());
  const [observacoes, setObservacoes] = useState("");
  const [erro, setErro] = useState("");

  const abrirNovoEmprestimo = () => {
    setErro("");
    setUsuarioSelecionado("");
    setLivroSelecionado("");
    setDataEmprestimo(dataBR());
    setDevolucaoPrevista(dataBR(adicionarDias(new Date(), 7)));
    setTela("novo");
  };

  const handleConfirmarEmprestimo = (e) => {
    e.preventDefault();
    const retirada = converterDataBR(dataEmprestimo);
    const prazo = converterDataBR(devolucaoPrevista);
    if (!retirada || !prazo || prazo <= retirada || retirada > converterDataBR(dataBR())) {
      setErro("Informe datas válidas. A retirada deve ser até hoje e o prazo deve ser posterior à retirada.");
      return;
    }

    const livro = livrosDisponiveis.find((item) => item.id === livroSelecionado);
    const leitor = leitores.find((item) => item.id === usuarioSelecionado);
    if (!livro || !leitor) {
      setErro("Selecione um exemplar disponível e um usuário ativo com menos de 3 empréstimos.");
      return;
    }

    const conflito = registros.some((item) => item.id === livro.id &&
      converterDataBR(item.dataDevolucao) > retirada);
    if (conflito) {
      setErro("A retirada deve ser na data da última devolução deste exemplar ou depois dela.");
      return;
    }

    const registro = {
      registroId: crypto.randomUUID(),
      id: livro.id,
      livro: livro.titulo,
      autor: livro.autor,
      leitor: leitor.nome,
      matricula: leitor.id,
      retirada: dataEmprestimo,
      devolucaoPrevista,
      situacao: "Emprestado",
    };
    if (!registrarEmprestimo(registro)) return;
    setItemSelecionado(registro);
    setTela("sucesso-emprestimo");
  };

  const abrirDevolucao = (item) => {
    setItemSelecionado(item);
    setDataDevolucao(dataBR());
    setObservacoes("");
    setErro("");
    setTela("devolucao");
  };

  const handleConfirmarDevolucao = (e) => {
    e.preventDefault();
    const entrega = converterDataBR(dataDevolucao);
    const retirada = converterDataBR(itemSelecionado.retirada);
    if (!entrega || (retirada && entrega < retirada) || entrega > converterDataBR(dataBR())) {
      setErro("Informe uma data válida entre a retirada e hoje.");
      return;
    }
    if (!registrarDevolucao(itemSelecionado.registroId, dataDevolucao, observacoes.trim())) return;
    setTela("sucesso-devolucao");
  };

  // 1. TELA: NOVO EMPRÉSTIMO
  if (tela === "novo") {
    const livroAtualObj = livrosDisponiveis.find(
      (l) => l.id === livroSelecionado,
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
                  <option value="">{leitores.length ? "Selecione um leitor" : "Nenhum usuário elegível"}</option>
                  {leitores.map((leitor) => (
                    <option key={leitor.id} value={leitor.id}>{leitor.nome} · {leitor.id}</option>
                  ))}
                </select>
                <span className="campo-ajuda">Cadastro ativo · Limite de 3 empréstimos.</span>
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
                  <option value="">{livrosDisponiveis.length ? "Selecione um exemplar" : "Nenhum exemplar disponível"}</option>
                  {livrosDisponiveis.map((livro) => (
                    <option key={livro.id} value={livro.id}>{livro.titulo} · {livro.id}</option>
                  ))}
                </select>
                {livroAtualObj?.localizacao && (
                  <span className="campo-ajuda">Disponível · {livroAtualObj.localizacao}</span>
                )}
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
                      const formatada = mascaraData(e.target.value);
                      setDataEmprestimo(formatada);
                      const data = converterDataBR(formatada);
                      if (data) setDevolucaoPrevista(dataBR(adicionarDias(data, 7)));
                      setErro("");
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
                    className={erro ? "input-error" : ""}
                    value={devolucaoPrevista}
                    onChange={(e) => {
                      const formatada = mascaraData(e.target.value);
                      setDevolucaoPrevista(formatada);
                      setErro("");
                    }}
                    required
                  />
                  <span
                    className={`campo-ajuda ${erro ? "text-error" : ""}`}
                  >
                    A data deve ser posterior à retirada.
                  </span>
                </div>
              </div>
            </div>

            <div className="prazo-info-banner">
              <strong>Prazo sugerido de 7 dias</strong>
              <span>
                Após confirmar, o livro ficará indisponível para novos
                empréstimos.
              </span>
            </div>
          </div>

          <div className="emp-form-footer">
            {erro && <p role="alert">{erro}</p>}
            <div className="emp-footer-right">
              <button
                type="button"
                className="btn-secundario"
                onClick={() => setTela("lista")}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-primario" disabled={!usuarioSelecionado || !livroSelecionado}>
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
            {itemSelecionado.livro} agora está emprestado para{" "}
            {itemSelecionado.leitor}. Devolução prevista:{" "}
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
                    setDataDevolucao(mascaraData(e.target.value))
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
            {erro && <p role="alert">{erro}</p>}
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
      if (ordenacao === "Mais recentes") {
        return (converterDataBR(b.retirada)?.getTime() ?? 0) -
          (converterDataBR(a.retirada)?.getTime() ?? 0);
      }
      return (converterDataBR(a.devolucaoPrevista)?.getTime() ?? Infinity) -
        (converterDataBR(b.devolucaoPrevista)?.getTime() ?? Infinity);
    });

  const resultado = paginar(listaFiltrada, pagina);

  return (
    <div className="emprestimos-page">
      <div className="emp-topo">
        <div>
          <h1 className="emp-title">
            {ehAtrasados ? "Empréstimos em atraso" : "Empréstimos"}
          </h1>
          <p className="emp-subtitle">
            {ehAtrasados
              ? `Acompanhe os prazos vencidos e registre as devoluções.`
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
              onClick={() => { setAbaAtiva("Atrasados"); setPagina(1); }}
            >
              Atrasados · {totalAtrasados}
            </button>
            <button
              type="button"
              className="emp-aba-btn"
              onClick={() => { setAbaAtiva("Ativos"); setPagina(1); }}
            >
              Todos · {totalAtivos}
            </button>
            <button
              type="button"
              className="emp-aba-btn"
              onClick={() => { setAbaAtiva("Devolvidos"); setPagina(1); }}
            >
              Devolvidos
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className={`emp-aba-btn ${abaAtiva === "Ativos" ? "active" : ""}`}
              onClick={() => { setAbaAtiva("Ativos"); setPagina(1); }}
            >
              Ativos · {totalAtivos}
            </button>
            <button
              type="button"
              className={`emp-aba-btn ${
                abaAtiva === "Atrasados" ? "active" : ""
              }`}
              onClick={() => { setAbaAtiva("Atrasados"); setPagina(1); }}
            >
              Atrasados · {totalAtrasados}
            </button>
            <button
              type="button"
              className={`emp-aba-btn ${
                abaAtiva === "Devolvidos" ? "active" : ""
              }`}
              onClick={() => { setAbaAtiva("Devolvidos"); setPagina(1); }}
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
            onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
          />
        </div>

        <select
          className="emp-select-vencimento"
          value={ordenacao}
          onChange={(e) => { setOrdenacao(e.target.value); setPagina(1); }}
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
              resultado.itens.map((item) => {
                const badgeClass =
                  item.situacao === "Em atraso"
                    ? "badge-atraso"
                    : item.situacao === "Devolvido"
                      ? "badge-devolvido"
                      : "badge-emprestado";

                return (
                  <tr key={item.registroId}>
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
          <span>Exibindo {resultado.itens.length} de {listaFiltrada.length} registros</span>
          <Paginacao atual={resultado.atual} totalPaginas={resultado.totalPaginas} onChange={setPagina} />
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
