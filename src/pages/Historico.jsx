import { useState } from "react";
import { useBiblioteca } from "./Biblioteca";
import "./Historico.css";

const historicoPadrao = [
  {
    id: 1,
    titulo: "A hora da estrela",
    subtitulo: "Ana Beatriz Santos",
    movimentacao: "Devolução",
    dataHora: "18 jun, 09:42",
    periodo: "18 mai – 18 jun 2025",
    responsavel: "Helena Martins",
  },
  {
    id: 2,
    titulo: "Torto arado",
    subtitulo: "Mariana Costa",
    movimentacao: "Empréstimo",
    dataHora: "18 jun, 09:18",
    periodo: "18 mai – 18 jun 2025",
    responsavel: "Helena Martins",
  },
  {
    id: 3,
    titulo: "Dom Casmurro",
    subtitulo: "Exemplar LIT-001",
    movimentacao: "Cadastro atualizado",
    dataHora: "17 jun, 16:35",
    periodo: "18 mai – 18 jun 2025",
    responsavel: "Helena Martins",
  },
  {
    id: 4,
    titulo: "Sapiens",
    subtitulo: "Rafael Almeida",
    movimentacao: "Empréstimo",
    dataHora: "17 jun, 14:10",
    periodo: "18 mai – 18 jun 2025",
    responsavel: "Paulo Ribeiro",
  },
  {
    id: 5,
    titulo: "O pequeno príncipe",
    subtitulo: "Camila Oliveira",
    movimentacao: "Devolução",
    dataHora: "17 jun, 10:25",
    periodo: "18 mai – 18 jun 2025",
    responsavel: "Helena Martins",
  },
];

export function Historico() {
  const biblioteca = useBiblioteca?.() || {};

  const registrosBase =
    biblioteca.historico && biblioteca.historico.length > 0
      ? biblioteca.historico
      : historicoPadrao;

  const [busca, setBusca] = useState("");
  const [periodoFiltro, setPeriodoFiltro] = useState("18 mai – 18 jun 2025");
  const [tipoFiltro, setTipoFiltro] = useState("Todos");

  const registrosFiltrados = registrosBase.filter((item) => {
    const bateTipo = tipoFiltro === "Todos" || item.movimentacao === tipoFiltro;

    const batePeriodo =
      periodoFiltro === "Todo o período" ||
      !item.periodo ||
      item.periodo === periodoFiltro;

    const termo = busca.toLowerCase();
    const bateBusca =
      item.titulo.toLowerCase().includes(termo) ||
      item.subtitulo.toLowerCase().includes(termo) ||
      item.responsavel.toLowerCase().includes(termo) ||
      item.movimentacao.toLowerCase().includes(termo);

    return bateTipo && batePeriodo && bateBusca;
  });

  return (
    <div className="historico-page">
      <div className="hist-header-block">
        <h1 className="hist-title">Histórico de movimentações</h1>
        <p className="hist-subtitle">
          Rastreabilidade de todas as operações da biblioteca.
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
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <select
          className="hist-select-pill"
          value={periodoFiltro}
          onChange={(e) => setPeriodoFiltro(e.target.value)}
        >
          <option value="18 mai – 18 jun 2025">18 mai – 18 jun 2025</option>
          <option value="Todo o período">Todo o período</option>
        </select>

        <select
          className="hist-select-pill"
          value={tipoFiltro}
          onChange={(e) => setTipoFiltro(e.target.value)}
        >
          <option value="Todos">Tipo: Todos</option>
          <option value="Devolução">Tipo: Devolução</option>
          <option value="Empréstimo">Tipo: Empréstimo</option>
          <option value="Cadastro atualizado">Tipo: Cadastro atualizado</option>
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
              registrosFiltrados.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong className="td-hist-titulo">{item.titulo}</strong>
                    <span className="td-hist-sub">{item.subtitulo}</span>
                  </td>
                  <td>{item.movimentacao}</td>
                  <td className="td-hist-data">{item.dataHora}</td>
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
          <span>Exibindo {registrosFiltrados.length} registros</span>
          <div className="paginacao-simples">
            <span>‹</span>
            <strong>1</strong>
            <span>›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
