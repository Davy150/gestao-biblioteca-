import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './VisaoGeral.css';

const movimentacoesIniciais = [
  {
    id: 1,
    livro: 'A hora da estrela',
    usuario: 'Ana Beatriz Santos',
    tipo: 'Devolução',
    data: '18 jun, 09:42',
    responsavel: 'Helena Martins',
  },
  {
    id: 2,
    livro: 'Torto arado',
    usuario: 'Mariana Costa',
    tipo: 'Empréstimo',
    data: '18 jun, 09:18',
    responsavel: 'Helena Martins',
  },
  {
    id: 3,
    livro: 'Dom Casmurro',
    usuario: 'Lucas Oliveira',
    tipo: 'Empréstimo',
    data: '17 jun, 17:05',
    responsavel: 'Helena Martins',
  },
  {
    id: 4,
    livro: 'O Pequeno Príncipe',
    usuario: 'Beatriz Lima',
    tipo: 'Devolução',
    data: '17 jun, 15:30',
    responsavel: 'Helena Martins',
  },
];

export function VisaoGeral() {
  const navigate = useNavigate();
  const [pagina, setPagina] = useState(1);
  const itensPorPagina = 2;

  const totalPaginas = Math.ceil(movimentacoesIniciais.length / itensPorPagina);
  const indiceInicial = (pagina - 1) * itensPorPagina;
  const registrosVisiveis = movimentacoesIniciais.slice(
    indiceInicial,
    indiceInicial + itensPorPagina
  );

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
        <button
          className="btn-primary"
          onClick={() => navigate('/emprestimos')}
        >
          + Novo empréstimo
        </button>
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

              <line x1="20" y1="30" x2="580" y2="30" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="20" y1="75" x2="580" y2="75" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="20" y1="120" x2="580" y2="120" stroke="#f1f5f9" strokeWidth="1" />

              <polygon
                points="30,118 120,88 210,100 300,52 390,74 480,32 570,48 570,145 30,145"
                fill="url(#areaGrad)"
              />

              <polyline
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="30,118 120,88 210,100 300,52 390,74 480,32 570,48"
              />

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
        <Link to="/emprestimos" className="alert-link">
          Ver atrasados →
        </Link>
      </div>

      {/* Últimas Movimentações */}
      <div className="movements-section">
        <div className="section-header">
          <h2 className="section-title">Últimas movimentações</h2>
          <Link to="/historico" className="section-link">
            Ver histórico →
          </Link>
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
              {registrosVisiveis.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="book-title">{item.livro}</div>
                    <div className="book-user">{item.usuario}</div>
                  </td>
                  <td>{item.tipo}</td>
                  <td>{item.data}</td>
                  <td>
                    <span className="resp-link">{item.responsavel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="table-footer">
            <span>Exibindo {registrosVisiveis.length} registros</span>
            <div className="pagination">
              <button
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
              >
                &lt;
              </button>
              <span className="page-num">{pagina}</span>
              <button
                onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}