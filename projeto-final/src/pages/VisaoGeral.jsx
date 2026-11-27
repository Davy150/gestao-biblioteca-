import './VisaoGeral.css';

export function VisaoGeral() {
  return (
    <div className="visao-geral">
      {/* Cabeçalho da página */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Bom dia, Helena ☀️</h1>
          <p className="page-subtitle">
            Quarta-feira, 18 de junho de 2025 · Veja como está sua biblioteca.
          </p>
        </div>
        <button className="btn-primary">+ Novo empréstimo</button>
      </div>

      {/* 4 Cards de Métricas */}
      <div className="metrics-grid">
        <div className="metric-card">
          <span className="metric-label">Livros no acervo</span>
          <strong className="metric-value">1.284</strong>
          <span className="metric-sub purple">+32 neste mês</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Disponíveis</span>
          <strong className="metric-value">1.056</strong>
          <span className="metric-sub green">82% do acervo</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Emprestados</span>
          <strong className="metric-value">228</strong>
          <span className="metric-sub orange">36 devoluções nesta semana</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Em atraso</span>
          <strong className="metric-value">14</strong>
          <span className="metric-sub red">Precisam de atenção</span>
        </div>
      </div>

      {/* Linha do Gráfico + Status do Acervo */}
      <div className="charts-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">Movimentação da semana</h2>
            <div className="chart-legend">
              <span className="legend-item">
                <i className="dot purple-dot"></i> Empréstimos
              </span>
              <span className="legend-item">
                <i className="dot green-dot"></i> Devoluções
              </span>
            </div>
          </div>

          <div className="chart-container">
            <svg viewBox="0 0 600 160" className="line-chart">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Linhas horizontais de grade */}
              <line x1="20" y1="30" x2="580" y2="30" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="20" y1="75" x2="580" y2="75" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="20" y1="120" x2="580" y2="120" stroke="#f1f5f9" strokeWidth="1" />

              {/* Área sombreada abaixo da linha roxa */}
              <polygon
                points="30,118 120,88 210,100 300,52 390,74 480,32 570,48 570,145 30,145"
                fill="url(#areaGrad)"
              />

              {/* Linha roxa (Empréstimos) */}
              <polyline
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="30,118 120,88 210,100 300,52 390,74 480,32 570,48"
              />

              {/* Linha verde tracejada (Devoluções) */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="30,126 120,108 210,116 300,86 390,98 480,66 570,84"
              />
            </svg>

            <div className="chart-days">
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

        <div className="panel-card">
          <h2 className="panel-title">Seu acervo em dia</h2>

          <div className="status-list">
            <div className="status-row">
              <span className="status-label green">Disponíveis</span>
              <span className="status-count">1.056 livros</span>
            </div>
            <div className="status-row">
              <span className="status-label orange">Emprestados</span>
              <span className="status-count">214 em dia</span>
            </div>
            <div className="status-row">
              <span className="status-label red">Atrasados</span>
              <span className="status-count">14 pendentes</span>
            </div>
          </div>

          <div className="progress-bar-group">
            <div className="bar-segment green-bg" style={{ width: '80%' }}></div>
            <div className="bar-segment orange-bg" style={{ width: '16%' }}></div>
            <div className="bar-segment red-bg" style={{ width: '4%' }}></div>
          </div>

          <p className="status-footnote">
            14 atrasos incluídos nos 228 empréstimos.
          </p>
        </div>
      </div>

      {/* Banner de Alerta */}
      <div className="alert-banner">
        <span>14 empréstimos precisam de atenção. Envie um lembrete aos leitores.</span>
        <a href="#" className="alert-link">Ver atrasados →</a>
      </div>

      {/* Últimas Movimentações */}
      <div className="movements-section">
        <div className="section-header">
          <h2 className="section-title">Últimas movimentações</h2>
          <a href="#" className="section-link">Ver histórico →</a>
        </div>

        <div className="table-card">
          <table className="movements-table">
            <thead>
              <tr>
                <th>Livro / usuário</th>
                <th>Movimentação</th>
                <th>Data</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="book-title">A hora da estrela</div>
                  <div className="book-user">Ana Beatriz Santos</div>
                </td>
                <td>Devolução</td>
                <td>18 jun, 09:42</td>
                <td><span className="resp-link">Helena Martins</span></td>
              </tr>
              <tr>
                <td>
                  <div className="book-title">Torto arado</div>
                  <div className="book-user">Mariana Costa</div>
                </td>
                <td>Empréstimo</td>
                <td>18 jun, 09:18</td>
                <td><span className="resp-link">Helena Martins</span></td>
              </tr>
            </tbody>
          </table>

          <div className="table-footer">
            <span>Exibindo 2 registros</span>
            <div className="pagination">
              <button disabled>&lt;</button>
              <span className="page-num">1</span>
              <button disabled>&gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}