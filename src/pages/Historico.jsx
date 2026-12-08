import { useState } from "react";
import { useBiblioteca } from "./contextoBiblioteca";
import { adicionarDias, converterDataBR, dataBR } from "./datas";
import "./Historico.css";

const itensPorPagina = 10;

export function Historico() {
  const { historico } = useBiblioteca();

  const [busca, setBusca] = useState("");
  const [periodoFiltro, setPeriodoFiltro] = useState("Todo o período");
  const [tipoFiltro, setTipoFiltro] = useState("Todos");

  const [pagina, setPagina] = useState(1);
  const inicioDoPeriodo = adicionarDias(converterDataBR(dataBR()), -29).getTime();

  const registrosFiltrados = historico.filter((item) => {
    const bateTipo = tipoFiltro === "Todos" || item.movimentacao === tipoFiltro;

    const batePeriodo = periodoFiltro === "Todo o período" || item.data >= inicioDoPeriodo;

    const termo = busca.toLowerCase();
    const bateBusca =
      item.titulo.toLowerCase().includes(termo) ||
      item.subtitulo.toLowerCase().includes(termo) ||
      item.responsavel.toLowerCase().includes(termo) ||
      item.movimentacao.toLowerCase().includes(termo);

    return bateTipo && batePeriodo && bateBusca;
  });

  const totalPaginas = Math.max(1, Math.ceil(registrosFiltrados.length / itensPorPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicio = (paginaAtual - 1) * itensPorPagina;
  const registrosDaPagina = registrosFiltrados.slice(inicio, inicio + itensPorPagina);

  return (
    <div className="historico-page">
      <div className="hist-header-block">
        <h1 className="hist-title">Histórico de movimentações</h1>
        <p className="hist-subtitle">
          Consulte os empréstimos, as devoluções e as alterações de cadastro.
        </p>
      </div>

      {/* Barra de Busca e Filtros */}
      <div className="hist-filtros-row">
        <div className="hist-busca-box">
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
            placeholder="Buscar livro, leitor ou responsável"
            value={busca}
            onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
          />
        </div>

        <select
          className="hist-select-pill"
          value={periodoFiltro}
          onChange={(e) => { setPeriodoFiltro(e.target.value); setPagina(1); }}
        >
          <option value="Últimos 30 dias">Últimos 30 dias</option>
          <option value="Todo o período">Todo o período</option>
        </select>

        <select
          className="hist-select-pill"
          value={tipoFiltro}
          onChange={(e) => { setTipoFiltro(e.target.value); setPagina(1); }}
        >
          <option value="Todos">Tipo: Todos</option>
          <option value="Devolução">Tipo: Devolução</option>
          <option value="Empréstimo">Tipo: Empréstimo</option>
          {[...new Set(historico.map((item) => item.movimentacao))]
            .filter((tipo) => tipo !== "Empréstimo" && tipo !== "Devolução")
            .map((tipo) => <option key={tipo} value={tipo}>Tipo: {tipo}</option>)}
        </select>
      </div>

      {/* Tabela */}
      <div className="hist-tabela-card">
        <table className="hist-tabela">
          <thead>
            <tr>
              <th>Livro / usuário</th>
              <th>Movimentação</th>
              <th>Data e hora</th>
              <th>Responsável</th>
            </tr>
          </thead>
          <tbody>
            {registrosFiltrados.length > 0 ? (
              registrosDaPagina.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong className="td-hist-titulo">{item.titulo}</strong>
                    <span className="td-hist-sub">{item.subtitulo}</span>
                    {item.observacoes && <span className="td-hist-sub">{item.observacoes}</span>}
                  </td>
                  <td>{item.movimentacao}</td>
                  <td className="td-hist-data">{dataBR(new Date(item.data))}</td>
                  <td className="td-hist-responsavel">{item.responsavel}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="tabela-vazia">
                  Nenhuma movimentação encontrada com os filtros atuais.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="hist-tabela-footer">
          <span>Exibindo {registrosDaPagina.length} de {registrosFiltrados.length} registros</span>
          <div className="paginacao-simples">
            <button type="button" aria-label="Página anterior" disabled={paginaAtual === 1} onClick={() => setPagina(paginaAtual - 1)}>‹</button>
            <strong>{paginaAtual}</strong>
            <button type="button" aria-label="Próxima página" disabled={paginaAtual === totalPaginas} onClick={() => setPagina(paginaAtual + 1)}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
