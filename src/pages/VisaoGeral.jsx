import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VisaoGeral.css";

const movimentacoesIniciais = [
  {
    id: 1,
    livro: "A hora da estrela",
    usuario: "Ana Beatriz Santos",
    movimentacao: "Devolução",
    data: "18 jun, 09:42",
    responsavel: "Helena Martins",
  },
  {
    id: 2,
    livro: "Torto arado",
    usuario: "Mariana Costa",
    movimentacao: "Empréstimo",
    data: "18 jun, 09:18",
    responsavel: "Helena Martins",
  },
];

export function VisaoGeral() {
  const navigate = useNavigate();
  const [pagina, setPagina] = useState(1);

  return (
    <div className="vg-page">
      {/* Cabeçalho de boas-vindas */}
      <div className="vg-top-header">
        <div>
          <h1 className="vg-greeting">Bom dia, Helena ☀️</h1>
          <p className="vg-date">
            Quarta-feira, 18 de junho de 2025 · Veja como está sua biblioteca.
          </p>
        </div>

        <button
          type="button"
          className="btn-novo-emprestimo"
          onClick={() => navigate("/emprestimos")}
        >
          + Novo empréstimo
        </button>
      </div>

      {/* 4 Cards de métricas */}
      <div className="vg-metrics-grid">
        <div className="metric-card metric-card-highlight">
          <span className="metric-label">Livros no acervo</span>
          <strong className="metric-value">1.284</strong>
          <span className="metric-foot">+32 neste mês</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Disponíveis</span>
          <strong className="metric-value">1.056</strong>
          <span className="metric-foot foot-green">82% do acervo</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Emprestados</span>
          <strong className="metric-value">228</strong>
          <span className="metric-foot foot-amber">
            36 devoluções nesta semana
          </span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Em atraso</span>
          <strong className="metric-value">14</strong>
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
                points="20,136 113,104 206,116 300,62 393,84 486,36 580,54 580,150 20,150"
                fill="url(#areaEditorial)"
              />

              {/* Linha de Empréstimos (sólida) */}
              <polyline
                fill="none"
                stroke="#1e5b4b"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="20,136 113,104 206,116 300,62 393,84 486,36 580,54"
              />

              {/* Linha de Devoluções (tracejada) */}
              <polyline
                fill="none"
                stroke="#588578"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="20,144 113,124 206,130 300,98 393,110 486,74 580,92"
              />
            </svg>

            <div className="chart-x-labels">
              <span>Qui, 12</span>
              <span>Sex, 13</span>
              <span>Sáb, 14</span>
              <span>Dom, 15</span>
              <span>Seg, 16</span>
              <span>Ter, 17</span>
              <span>Qua, 18</span>
            </div>
          </div>
        </div>

        {/* Card Direito - Seu acervo em dia */}
        <div className="chart-card acervo-dia-card">
          <h2 className="chart-title">Seu acervo em dia</h2>

          <div className="acervo-dia-list">
            <div className="acervo-dia-row">
              <span className="status-label green">Disponíveis</span>
              <span className="status-count">1.056 livros</span>
            </div>
            <div className="acervo-dia-row">
              <span className="status-label amber">Emprestados</span>
              <span className="status-count">214 em dia</span>
            </div>
            <div className="acervo-dia-row">
              <span className="status-label red">Atrasados</span>
              <span className="status-count">14 pendentes</span>
            </div>
          </div>

          <div className="progress-segments">
            <span className="seg seg-green" style={{ width: "81%" }} />
            <span className="seg seg-amber" style={{ width: "16%" }} />
            <span className="seg seg-red" style={{ width: "3%" }} />
          </div>

          <p className="acervo-dia-note">
            14 atrasos incluídos nos 228 empréstimos.
          </p>
        </div>
      </div>

      {/* Banner de Alerta */}
      <div className="vg-alert-banner">
        <span>
          14 empréstimos precisam de atenção. Envie um lembrete aos leitores.
        </span>
        <button
          type="button"
          className="alert-link"
          onClick={() => navigate("/emprestimos")}
        >
          Ver atrasados →
        </button>
      </div>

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
              {movimentacoesIniciais.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="book-cell">
                      <strong>{item.livro}</strong>
                      <span>{item.usuario}</span>
                    </div>
                  </td>
                  <td>{item.movimentacao}</td>
                  <td>{item.data}</td>
                  <td className="responsavel-cell">{item.responsavel}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="vg-table-footer">
            <span>Exibindo 2 registros</span>
            <div className="table-pagination">
              <button
                type="button"
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
              >
                ‹
              </button>
              <span className="page-number">{pagina}</span>
              <button
                type="button"
                onClick={() => setPagina((p) => p + 1)}
                disabled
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
