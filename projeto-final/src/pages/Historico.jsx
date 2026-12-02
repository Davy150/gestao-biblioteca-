import { useState } from 'react';
import './Historico.css';

const movimentacoesIniciais = [
  {
    id: 1,
    livro: 'A hora da estrela',
    subtitulo: 'Ana Beatriz Santos',
    movimentacao: 'Devolução',
    dataHora: '18 jun, 09:42',
    periodo: '18 mai – 18 jun 2025',
    responsavel: 'Helena Martins',
  },
  {
    id: 2,
    livro: 'Torto arado',
    subtitulo: 'Mariana Costa',
    movimentacao: 'Empréstimo',
    dataHora: '18 jun, 09:18',
    periodo: '18 mai – 18 jun 2025',
    responsavel: 'Helena Martins',
  },
  {
    id: 3,
    livro: 'Dom Casmurro',
    subtitulo: 'Exemplar LIT-001',
    movimentacao: 'Cadastro atualizado',
    dataHora: '17 jun, 16:35',
    periodo: '18 mai – 18 jun 2025',
    responsavel: 'Helena Martins',
  },
  {
    id: 4,
    livro: 'Sapiens',
    subtitulo: 'Rafael Almeida',
    movimentacao: 'Empréstimo',
    dataHora: '17 jun, 14:10',
    periodo: '18 mai – 18 jun 2025',
    responsavel: 'Paulo Ribeiro',
  },
  {
    id: 5,
    livro: 'O pequeno príncipe',
    subtitulo: 'Camila Oliveira',
    movimentacao: 'Devolução',
    dataHora: '17 jun, 10:25',
    periodo: '18 mai – 18 jun 2025',
    responsavel: 'Helena Martins',
  },
  {
    id: 6,
    livro: 'Capitães da areia',
    subtitulo: 'Lucas Ferreira',
    movimentacao: 'Empréstimo',
    dataHora: '16 jun, 15:50',
    periodo: 'Últimos 7 dias',
    responsavel: 'Paulo Ribeiro',
  },
];

export function Historico() {
  const [busca, setBusca] = useState('');
  const [periodo, setPeriodo] = useState('18 mai – 18 jun 2025');
  const [tipoFiltro, setTipoFiltro] = useState('Todos');
  const [pagina, setPagina] = useState(1);
  const itensPorPagina = 5;

  const registrosFiltrados = movimentacoesIniciais.filter((item) => {
    const termo = busca.toLowerCase();
    const bateBusca =
      item.livro.toLowerCase().includes(termo) ||
      item.subtitulo.toLowerCase().includes(termo) ||
      item.responsavel.toLowerCase().includes(termo);

    const bateTipo = tipoFiltro === 'Todos' || item.movimentacao === tipoFiltro;

    const batePeriodo =
      periodo === '18 mai – 18 jun 2025' || item.periodo === periodo;

    return bateBusca && bateTipo && batePeriodo;
  });

  const totalPaginas = Math.max(1, Math.ceil(registrosFiltrados.length / itensPorPagina));
  const indiceInicial = (pagina - 1) * itensPorPagina;
  const registrosVisiveis = registrosFiltrados.slice(indiceInicial, indiceInicial + itensPorPagina);

  return (
    <div className="historico-page">
      <div className="historico-header">
        <h1 className="historico-title">Histórico de movimentações</h1>
        <p className="historico-subtitle">
          Rastreabilidade de todas as operações da biblioteca.
        </p>
      </div>

      {/* Barra de Busca e Filtros */}
      <div className="historico-filters">
        <div className="historico-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar livro, leitor ou responsável"
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              setPagina(1);
            }}
          />
        </div>

        <select
          className="historico-select"
          value={periodo}
          onChange={(e) => {
            setPeriodo(e.target.value);
            setPagina(1);
          }}
        >
          <option value="18 mai – 18 jun 2025">18 mai – 18 jun 2025</option>
          <option value="Últimos 7 dias">Últimos 7 dias</option>
        </select>

        <select
          className="historico-select"
          value={tipoFiltro}
          onChange={(e) => {
            setTipoFiltro(e.target.value);
            setPagina(1);
          }}
        >
          <option value="Todos">Tipo: Todos</option>
          <option value="Devolução">Tipo: Devolução</option>
          <option value="Empréstimo">Tipo: Empréstimo</option>
          <option value="Cadastro atualizado">Tipo: Cadastro atualizado</option>
        </select>
      </div>

      {/* Tabela de Histórico */}
      <div className="historico-table-card">
        {registrosVisiveis.length === 0 ? (
          <div className="historico-empty">
            Nenhuma movimentação encontrada para os filtros selecionados.{' '}
            <button
              type="button"
              onClick={() => {
                setBusca('');
                setTipoFiltro('Todos');
                setPeriodo('18 mai – 18 jun 2025');
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <table className="historico-table">
              <thead>
                <tr>
                  <th>Livro / usuário</th>
                  <th>Movimentação</th>
                  <th>Data e hora</th>
                  <th>Responsável</th>
                </tr>
              </thead>
              <tbody>
                {registrosVisiveis.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="historico-livro">{item.livro}</div>
                      <div className="historico-sub">{item.subtitulo}</div>
                    </td>
                    <td className="historico-texto">{item.movimentacao}</td>
                    <td className="historico-texto">{item.dataHora}</td>
                    <td>
                      <span
                        className="historico-responsavel"
                        onClick={() => setBusca(item.responsavel)}
                        title="Filtrar por este responsável"
                      >
                        {item.responsavel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="historico-table-footer">
              <span>Exibindo {registrosVisiveis.length} registros</span>
              <div className="pagination">
                <button
                  type="button"
                  onClick={() => setPagina((p) => Math.max(1, p - 1))}
                  disabled={pagina === 1}
                >
                
                </button>
                <span className="page-num">{pagina}</span>
                <button
                  type="button"
                  onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                  disabled={pagina === totalPaginas}
                >
                  
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}