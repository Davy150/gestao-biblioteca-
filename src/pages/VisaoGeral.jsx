import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBiblioteca } from "./contextoBiblioteca";
import { adicionarDias, converterDataBR, dataBR } from "./datas";
import "./VisaoGeral.css";

const itensPorPagina = 5;

export function VisaoGeral() {
  const navigate = useNavigate();
  const [pagina, setPagina] = useState(1);

  const { livros, historico, dataAtual } = useBiblioteca();
  const hoje = converterDataBR(dataAtual);
  const disponiveis = livros.filter((livro) => livro.status === "Disponível").length;
  const atrasados = livros.filter((livro) => livro.status === "Atrasado").length;
  const emprestados = livros.length - disponiveis;
  const porcentagem = (valor) => livros.length ? Math.round(valor * 100 / livros.length) : 0;
  const totalPaginas = Math.max(1, Math.ceil(historico.length / itensPorPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const recentes = historico.slice((paginaAtual - 1) * itensPorPagina, paginaAtual * itensPorPagina);
  const dias = Array.from({ length: 7 }, (_, indice) => adicionarDias(hoje, indice - 6));
  const contarPorDia = (tipo) => dias.map((dia) => historico.filter(
    (item) => item.movimentacao === tipo && dataBR(new Date(item.data)) === dataBR(dia),
  ).length);
  const retiradas = contarPorDia("Empréstimo");
  const devolucoes = contarPorDia("Devolução");
  const maiorValor = Math.max(1, ...retiradas, ...devolucoes);
  const pontos = (serie) => serie.map((valor, indice) =>
    `${20 + indice * 560 / 6},${150 - valor * 120 / maiorValor}`,
  ).join(" ");

  return (
    <div className="vg-page">
      {/* Cabeçalho de boas-vindas */}
      <div className="vg-top-header">
        <div>
          <h1 className="vg-greeting">Olá, Helena</h1>
          <p className="vg-date">
            {hoje.toLocaleDateString("pt-BR", { dateStyle: "full" })} · Veja como está sua biblioteca.
          </p>
        </div>

        <button
          type="button"
          className="btn-novo-emprestimo"
          onClick={() => navigate("/emprestimos", { state: { novo: true } })}
        >
          + Novo empréstimo
        </button>
      </div>

      {/* 4 Cards de métricas */}
      <div className="vg-metrics-grid">
        <div className="metric-card metric-card-highlight">
          <span className="metric-label">Livros no acervo</span>
          <strong className="metric-value">{livros.length}</strong>
          <span className="metric-foot">Exemplares cadastrados</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Disponíveis</span>
          <strong className="metric-value">{disponiveis}</strong>
          <span className="metric-foot foot-green">{porcentagem(disponiveis)}% do acervo</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Emprestados</span>
          <strong className="metric-value">{emprestados}</strong>
          <span className="metric-foot foot-amber">
            {devolucoes.reduce((total, valor) => total + valor, 0)} devoluções nos últimos 7 dias
          </span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Em atraso</span>
          <strong className="metric-value">{atrasados}</strong>
          <span className="metric-foot foot-red">Precisam de atenção</span>
        </div>
      </div>

      {/* Linha de Gráficos */}
      <div className="vg-charts-grid">
        {/* Gráfico de Área/Linhas - Movimentação da semana */}
        <div className="chart-card">
          <div className="chart-header">
            <h2 className="chart-title">Movimentação da semana</h2>
            <div className="chart-legend">
              <span>
                <i className="dot dot-solid" /> Empréstimos
              </span>
              <span>
                <i className="dot dot-dashed" /> Devoluções
              </span>
            </div>
          </div>

          <div className="line-chart-box">
            <svg viewBox="0 0 600 175" className="weekly-svg">
              <defs>
                <linearGradient id="areaEditorial" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e5b4b" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#1e5b4b" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Linhas de grade horizontais */}
              <line
                x1="20"
                y1="30"
                x2="580"
                y2="30"
                stroke="#ece8df"
                strokeWidth="1"
              />
              <line
                x1="20"
                y1="70"
                x2="580"
                y2="70"
                stroke="#ece8df"
                strokeWidth="1"
              />
              <line
                x1="20"
                y1="110"
                x2="580"
                y2="110"
                stroke="#ece8df"
                strokeWidth="1"
              />
              <line
                x1="20"
                y1="150"
                x2="580"
                y2="150"
                stroke="#ece8df"
                strokeWidth="1"
              />

              {/* Área sombreada */}
              <polygon
                points={`${pontos(retiradas)} 580,150 20,150`}
                fill="url(#areaEditorial)"
              />

              {/* Linha de Empréstimos (sólida) */}
              <polyline
                fill="none"
                stroke="#1e5b4b"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pontos(retiradas)}
              />

              {/* Linha de Devoluções (tracejada) */}
              <polyline
                fill="none"
                stroke="#588578"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pontos(devolucoes)}
              />
            </svg>

            <div className="chart-x-labels">
              {dias.map((dia) => (
                <span key={dia.getTime()}>{dia.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric" })}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Direito - Seu acervo em dia */}
        <div className="chart-card acervo-dia-card">
          <h2 className="chart-title">Seu acervo em dia</h2>

          <div className="acervo-dia-list">
            <div className="acervo-dia-row">
              <span className="status-label green">Disponíveis</span>
              <span className="status-count">{disponiveis} livros</span>
            </div>
            <div className="acervo-dia-row">
              <span className="status-label amber">Emprestados</span>
              <span className="status-count">{emprestados - atrasados} em dia</span>
            </div>
            <div className="acervo-dia-row">
              <span className="status-label red">Atrasados</span>
              <span className="status-count">{atrasados} pendentes</span>
            </div>
          </div>

          <div className="progress-segments">
            <span className="seg seg-green" style={{ width: `${porcentagem(disponiveis)}%` }} />
            <span className="seg seg-amber" style={{ width: `${porcentagem(emprestados - atrasados)}%` }} />
            <span className="seg seg-red" style={{ width: `${porcentagem(atrasados)}%` }} />
          </div>

          <p className="acervo-dia-note">
            {atrasados} de {emprestados} exemplares emprestados estão em atraso.
          </p>
        </div>
      </div>

      {/* Banner de Alerta */}
      {atrasados > 0 && <div className="vg-alert-banner">
        <span>
          {atrasados === 1 ? "1 exemplar precisa de atenção." : `${atrasados} exemplares precisam de atenção.`}
        </span>
        <button
          type="button"
          className="alert-link"
          onClick={() => navigate("/emprestimos", { state: { aba: "Atrasados" } })}
        >
          Ver atrasados →
        </button>
      </div>

      }

      {/* Últimas movimentações */}
      <div className="vg-table-section">
        <div className="table-section-header">
          <h2 className="section-title">Últimas movimentações</h2>
          <button
            type="button"
            className="section-link"
            onClick={() => navigate("/historico")}
          >
            Ver histórico →
          </button>
        </div>

        <div className="vg-table-card">
          <table className="vg-table">
            <thead>
              <tr>
                <th>Livro / usuário</th>
                <th>Movimentação</th>
                <th>Data</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {recentes.length === 0 && <tr><td colSpan={4}>Nenhuma movimentação registrada.</td></tr>}
              {recentes.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="book-cell">
                      <strong>{item.titulo}</strong>
                      <span>{item.subtitulo}</span>
                    </div>
                  </td>
                  <td>{item.movimentacao}</td>
                  <td>{dataBR(new Date(item.data))}</td>
                  <td className="responsavel-cell">{item.responsavel}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="vg-table-footer">
            <span>Exibindo {recentes.length} de {historico.length} registros</span>
            <div className="table-pagination">
              <button
                type="button"
                onClick={() => setPagina(paginaAtual - 1)}
                disabled={paginaAtual === 1}
              >
                ‹
              </button>
              <span className="page-number">{paginaAtual}</span>
              <button
                type="button"
                onClick={() => setPagina(paginaAtual + 1)}
                disabled={paginaAtual === totalPaginas}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
