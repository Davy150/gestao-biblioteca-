import { useState } from 'react';
import './Acervo.css';

const livrosIniciais = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', categoria: 'Romance', codigo: 'LIT-001', status: 'Disponível' },
  { id: 2, titulo: 'Torto arado', autor: 'Itamar Vieira Junior', categoria: 'Romance', codigo: 'LIT-002', status: 'Emprestado' },
  { id: 3, titulo: 'A hora da estrela', autor: 'Clarice Lispector', categoria: 'Literatura', codigo: 'LIT-003', status: 'Disponível' },
  { id: 4, titulo: 'O pequeno príncipe', autor: 'Antoine de Saint-Exupéry', categoria: 'Infantojuvenil', codigo: 'INF-018', status: 'Disponível' },
  { id: 5, titulo: 'Capitães da areia', autor: 'Jorge Amado', categoria: 'Romance', codigo: 'LIT-004', status: 'Emprestado' },
  { id: 6, titulo: 'Quarto de despejo', autor: 'Carolina Maria de Jesus', categoria: 'Biografia', codigo: 'BIO-012', status: 'Disponível' },
  { id: 7, titulo: 'Vidas Secas', autor: 'Graciliano Ramos', categoria: 'Literatura', codigo: 'LIT-005', status: 'Disponível' },
  { id: 8, titulo: '1984', autor: 'George Orwell', categoria: 'Ficção', codigo: 'FIC-009', status: 'Emprestado' },
];

export function Acervo() {
  const [abaAtiva, setAbaAtiva] = useState('todos');
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');
  const [estadoTabela, setEstadoTabela] = useState('normal'); // 'normal' | 'vazio' | 'carregando' | 'erro'
  const [pagina, setPagina] = useState(1);
  const itensPorPagina = 6;

  // Filtragem combinada (Aba + Busca + Categoria)
  const livrosFiltrados = livrosIniciais.filter((livro) => {
    const bateAba =
      abaAtiva === 'todos' ||
      (abaAtiva === 'disponiveis' && livro.status === 'Disponível') ||
      (abaAtiva === 'emprestados' && livro.status === 'Emprestado');

    const termo = busca.toLowerCase();
    const bateBusca =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      livro.codigo.toLowerCase().includes(termo);

    const bateCategoria =
      categoriaSelecionada === 'Todas' || livro.categoria === categoriaSelecionada;

    return bateAba && bateBusca && bateCategoria;
  });

  const totalPaginas = Math.max(1, Math.ceil(livrosFiltrados.length / itensPorPagina));
  const indiceInicial = (pagina - 1) * itensPorPagina;
  const livrosVisiveis = livrosFiltrados.slice(indiceInicial, indiceInicial + itensPorPagina);

  const handleTrocarAba = (novaAba) => {
    setAbaAtiva(novaAba);
    setEstadoTabela('normal');
    setPagina(1);
  };

  return (
    <div className="acervo-page">
      {/* Cabeçalho */}
      <div className="acervo-header">
        <div>
          <h1 className="acervo-title">Acervo</h1>
          <p className="acervo-subtitle">
            Organize os livros e acompanhe a disponibilidade de cada exemplar.
          </p>
        </div>
        <button
          className="btn-novo-livro"
          onClick={() => alert('Modal de cadastro de novo livro (em breve!)')}
        >
          + Novo livro
        </button>
      </div>

      {/* Abas de filtro */}
      <div className="acervo-tabs">
        <button
          className={`tab-btn ${abaAtiva === 'todos' ? 'active' : ''}`}
          onClick={() => handleTrocarAba('todos')}
        >
          Todos os livros · 1.284
        </button>
        <button
          className={`tab-btn ${abaAtiva === 'disponiveis' ? 'active' : ''}`}
          onClick={() => handleTrocarAba('disponiveis')}
        >
          Disponíveis · 1.056
        </button>
        <button
          className={`tab-btn ${abaAtiva === 'emprestados' ? 'active' : ''}`}
          onClick={() => handleTrocarAba('emprestados')}
        >
          Emprestados · 228
        </button>
      </div>

      {/* Barra de Busca e Filtro */}
      <div className="acervo-filters">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por título, autor ou ISBN"
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              setEstadoTabela('normal');
              setPagina(1);
            }}
          />
        </div>

        <select
          className="category-select"
          value={categoriaSelecionada}
          onChange={(e) => {
            setCategoriaSelecionada(e.target.value);
            setEstadoTabela('normal');
            setPagina(1);
          }}
        >
          <option value="Todas">Categoria: Todas</option>
          <option value="Romance">Categoria: Romance</option>
          <option value="Literatura">Categoria: Literatura</option>
          <option value="Infantojuvenil">Categoria: Infantojuvenil</option>
          <option value="Biografia">Categoria: Biografia</option>
          <option value="Ficção">Categoria: Ficção</option>
        </select>

        <button
          className="btn-filtrar"
          onClick={() => {
            setEstadoTabela('normal');
            setPagina(1);
          }}
        >
          Filtrar
        </button>
      </div>

      {/* Tabela do Acervo */}
      <div className="acervo-table-card">
        {estadoTabela === 'carregando' && (
          <div className="table-state">Carregando exemplares do acervo...</div>
        )}

        {estadoTabela === 'erro' && (
          <div className="table-state error">
            Falha de conexão ao carregar os livros.{' '}
            <button onClick={() => setEstadoTabela('normal')}>Tentar novamente</button>
          </div>
        )}

        {(estadoTabela === 'vazio' || (estadoTabela === 'normal' && livrosVisiveis.length === 0)) && (
          <div className="table-state">
            Nenhum livro encontrado para os filtros selecionados.{' '}
            <button
              onClick={() => {
                setBusca('');
                setCategoriaSelecionada('Todas');
                setAbaAtiva('todos');
                setEstadoTabela('normal');
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}

        {estadoTabela === 'normal' && livrosVisiveis.length > 0 && (
          <>
            <table className="acervo-table">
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
                {livrosVisiveis.map((livro) => (
                  <tr key={livro.id}>
                    <td className="td-titulo">{livro.titulo}</td>
                    <td className="td-texto">{livro.autor}</td>
                    <td className="td-texto">{livro.categoria}</td>
                    <td className="td-texto">{livro.codigo}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          livro.status === 'Disponível' ? 'disponivel' : 'emprestado'
                        }`}
                      >
                        {livro.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-detalhes"
                        onClick={() => alert(`Detalhes de: ${livro.titulo} (${livro.codigo})`)}
                      >
                        Ver detalhes →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="acervo-table-footer">
              <span>Exibindo {livrosVisiveis.length} registros</span>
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
          </>
        )}
      </div>

      {/* Notas e links de teste de estados (conforme Figma) */}
      <div className="acervo-notes">
        <p>Cada linha representa um exemplar. O status muda automaticamente após empréstimos e devoluções.</p>
        <div className="state-links">
          <button onClick={() => setEstadoTabela('vazio')}>Sem resultados</button>
          <button onClick={() => setEstadoTabela('carregando')}>Carregamento</button>
          <button onClick={() => setEstadoTabela('erro')}>Falha de conexão</button>
          {estadoTabela !== 'normal' && (
            <button onClick={() => setEstadoTabela('normal')} className="reset-link">
              (Voltar à lista normal)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}