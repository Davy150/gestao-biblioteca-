import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Acervo.css';

const livrosIniciais = [
  {
    id: 'LIT-001',
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    isbn: '9788535914849',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2016',
    localizacao: 'Estante A - Prateleira 03',
    descricao:
      'Um dos grandes clássicos da literatura brasileira, narrado por Bento Santiago, que revisita sua juventude e sua relação com Capitu.',
    status: 'Emprestado',
    emprestimoAtual: {
      leitor: 'Mariana Costa',
      retirada: '18 jun 2025',
      devolucao: '25 jun 2025',
    },
  },
  {
    id: 'LIT-014',
    titulo: 'A hora da estrela',
    autor: 'Clarice Lispector',
    isbn: '9788532508126',
    categoria: 'Romance',
    editora: 'Rocco',
    ano: '2017',
    localizacao: 'Estante A - Prateleira 05',
    descricao:
      'A história de Macabéa, uma jovem datilógrafa alagoana vivendo no Rio de Janeiro, narrada por Rodrigo S.M.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
  {
    id: 'LIT-029',
    titulo: 'Torto arado',
    autor: 'Itamar Vieira Junior',
    isbn: '9786580309313',
    categoria: 'Ficção brasileira',
    editora: 'Todavia',
    ano: '2019',
    localizacao: 'Estante B - Prateleira 02',
    descricao:
      'Nas profundezas do sertão baiano, as irmãs Bibiana e Belonísia encontram uma velha e misteriosa faca na mala guardada sob a cama da avó.',
    status: 'Emprestado',
    emprestimoAtual: {
      leitor: 'Mariana Costa',
      retirada: '18 jun 2025',
      devolucao: '25 jun 2025',
    },
  },
  {
    id: 'LIT-042',
    titulo: 'O avesso da pele',
    autor: 'Jeferson Tenório',
    isbn: '9788535933390',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2020',
    localizacao: 'Estante A - Prateleira 03',
    descricao: 'Clássico da literatura brasileira.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
  {
    id: 'LIT-058',
    titulo: 'Quarto de despejo',
    autor: 'Carolina Maria de Jesus',
    isbn: '9788508171279',
    categoria: 'Biografia',
    editora: 'Ática',
    ano: '2014',
    localizacao: 'Estante C - Prateleira 01',
    descricao:
      'Diário da catadora de papel Carolina Maria de Jesus, retratando o cotidiano na favela do Canindé, em São Paulo.',
    status: 'Atrasado',
    emprestimoAtual: {
      leitor: 'Lucas Oliveira',
      retirada: '02 jun 2025',
      devolucao: '12 jun 2025',
    },
  },
  {
    id: 'LIT-073',
    titulo: 'Capitães da Areia',
    autor: 'Jorge Amado',
    isbn: '9788535914061',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2009',
    localizacao: 'Estante A - Prateleira 04',
    descricao:
      'A vida de um grupo de meninos abandonados que crescem nas ruas de Salvador.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
];

const formVazio = {
  id: 'LIT-1285',
  titulo: 'O avesso da pele',
  autor: 'Jeferson Tenório',
  isbn: '9788535933390',
  categoria: 'Romance',
  editora: 'Companhia das Letras',
  ano: '2020',
  localizacao: 'Estante A · Prateleira 03',
  descricao: 'Clássico da literatura brasileira.',
};

export function Acervo() {
  const navigate = useNavigate();

  const [livros, setLivros] = useState(livrosIniciais);
  const [abaAtiva, setAbaAtiva] = useState('Todos');
  const [busca, setBusca] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas as categorias');

  // Telas: 'lista' | 'novo' | 'editar' | 'salvo' | 'detalhes'
  const [tela, setTela] = useState('lista');
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [formData, setFormData] = useState(formVazio);

  const abrirNovoLivro = () => {
    setFormData(formVazio);
    setTela('novo');
  };

  const abrirDetalhes = (livro) => {
    setLivroSelecionado(livro);
    setTela('detalhes');
  };

  const abrirEdicao = (livro) => {
    setLivroSelecionado(livro);
    setFormData({
      id: livro.id,
      titulo: livro.titulo,
      autor: livro.autor,
      isbn: livro.isbn,
      categoria: livro.categoria,
      editora: livro.editora,
      ano: livro.ano,
      localizacao: livro.localizacao,
      descricao: livro.descricao,
    });
    setTela('editar');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSalvarLivro = (e) => {
    e.preventDefault();

    if (tela === 'novo') {
      const novoRegistro = {
        ...formData,
        status: 'Disponível',
        emprestimoAtual: null,
      };
      setLivros((prev) => [novoRegistro, ...prev]);
    } else if (tela === 'editar' && livroSelecionado) {
      setLivros((prev) =>
        prev.map((item) =>
          item.id === livroSelecionado.id ? { ...item, ...formData } : item
        )
      );
      setLivroSelecionado((prev) => ({ ...prev, ...formData }));
    }

    setTela('salvo');
  };

  const handleRegistrarDevolucao = () => {
    if (!livroSelecionado) return;
    const atualizado = {
      ...livroSelecionado,
      status: 'Disponível',
      emprestimoAtual: null,
    };
    setLivros((prev) =>
      prev.map((item) => (item.id === atualizado.id ? atualizado : item))
    );
    setLivroSelecionado(atualizado);
  };

  const handleExcluirLivro = () => {
    if (!livroSelecionado) return;
    setLivros((prev) => prev.filter((item) => item.id !== livroSelecionado.id));
    setLivroSelecionado(null);
    setTela('lista');
  };

  // 1. TELA: NOVO LIVRO / EDITAR LIVRO (Imagem 1 - Esquerda)
  if (tela === 'novo' || tela === 'editar') {
    const ehEdicao = tela === 'editar';
    return (
      <div className="acervo-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela(ehEdicao ? 'detalhes' : 'lista')}
          >
            ← Voltar
          </button>

          <div className="acervo-header-block">
            <h1 className="acervo-title">
              {ehEdicao ? 'Editar livro' : 'Novo livro'}
            </h1>
            <p className="acervo-subtitle">
              {ehEdicao
                ? 'Atualize as informações bibliográficas e os dados do exemplar.'
                : 'Cadastre uma obra e seu exemplar no acervo.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSalvarLivro}>
          <div className="acervo-form-card">
            <h2 className="card-section-title">Informações bibliográficas</h2>
            <p className="card-section-subtitle">
              Os campos com * são obrigatórios.
            </p>

            <div className="acervo-form-grid">
              <div className="campo-grupo">
                <label htmlFor="titulo">Título *</label>
                <input
                  id="titulo"
                  name="titulo"
                  type="text"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="autor">Autor(a) *</label>
                <input
                  id="autor"
                  name="autor"
                  type="text"
                  value={formData.autor}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="isbn">ISBN</label>
                <input
                  id="isbn"
                  name="isbn"
                  type="text"
                  value={formData.isbn}
                  onChange={handleChange}
                />
                <span className="campo-ajuda">
                  13 dígitos, sem espaços ou hífens.
                </span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="categoria">Categoria *</label>
                <select
                  id="categoria"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="Romance">Romance</option>
                  <option value="Ficção brasileira">Ficção brasileira</option>
                  <option value="Biografia">Biografia</option>
                  <option value="História">História</option>
                  <option value="Ciências">Ciências</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="editora">Editora</label>
                <input
                  id="editora"
                  name="editora"
                  type="text"
                  value={formData.editora}
                  onChange={handleChange}
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="ano">Ano de publicação</label>
                <input
                  id="ano"
                  name="ano"
                  type="text"
                  value={formData.ano}
                  onChange={handleChange}
                />
                <span className="campo-ajuda">Use quatro dígitos.</span>
              </div>
            </div>

            <div className="form-section-divider">
              <h2 className="card-section-title">Dados do exemplar</h2>
            </div>

            <div className="acervo-form-grid">
              <div className="campo-grupo">
                <label htmlFor="id">Código de patrimônio *</label>
                <input
                  id="id"
                  name="id"
                  type="text"
                  value={formData.id}
                  onChange={handleChange}
                  required
                />
                <span className="campo-ajuda">
                  Deve ser único para cada exemplar.
                </span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="localizacao">Localização *</label>
                <input
                  id="localizacao"
                  name="localizacao"
                  type="text"
                  value={formData.localizacao}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="campo-grupo campo-full">
                <label htmlFor="descricao">Descrição</label>
                <input
                  id="descricao"
                  name="descricao"
                  type="text"
                  value={formData.descricao}
                  onChange={handleChange}
                />
                <span className="campo-ajuda">
                  Opcional · até 500 caracteres.
                </span>
              </div>
            </div>
          </div>

          <div className="acervo-form-actions">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela(ehEdicao ? 'detalhes' : 'lista')}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primario">
              Salvar livro
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 2. TELA: TUDO CERTO / LIVRO SALVO COM SUCESSO (Imagem 1 - Direita)
  if (tela === 'salvo') {
    return (
      <div className="acervo-page">
        <div className="acervo-header-block">
          <h1 className="acervo-title">Tudo certo</h1>
          <p className="acervo-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Livro salvo com sucesso</h2>
          <p className="sucesso-descricao">
            As informações bibliográficas e os dados do exemplar foram salvos.
          </p>

          <div className="sucesso-acoes">
            <button
              type="button"
              className="btn-primario"
              onClick={() => setTela('lista')}
            >
              Voltar ao acervo
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => navigate('/historico')}
            >
              Ver histórico
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. TELA: DETALHES DO EXEMPLAR (Imagem 2 - Dom Casmurro)
  if (tela === 'detalhes' && livroSelecionado) {
    const statusClass =
      livroSelecionado.status === 'Disponível'
        ? 'badge-disponivel'
        : livroSelecionado.status === 'Atrasado'
        ? 'badge-atrasado'
        : 'badge-emprestado';

    return (
      <div className="acervo-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela('lista')}
          >
            ← Voltar
          </button>

          <div className="acervo-header-block">
            <h1 className="acervo-title">{livroSelecionado.titulo}</h1>
            <p className="acervo-subtitle">
              Detalhes do exemplar · {livroSelecionado.id}
            </p>
          </div>
        </div>

        <div className="detalhes-card">
          <div className="detalhes-card-top">
            <div>
              <h2 className="detalhes-livro-titulo">{livroSelecionado.titulo}</h2>
              <p className="detalhes-livro-autor">{livroSelecionado.autor}</p>
            </div>
            <span className={`status-pill ${statusClass}`}>
              {livroSelecionado.status}
            </span>
          </div>

          <div className="detalhes-grid">
            <div className="dado-item">
              <span className="dado-label">ISBN</span>
              <strong className="dado-valor">{livroSelecionado.isbn}</strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">Categoria</span>
              <strong className="dado-valor">{livroSelecionado.categoria}</strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">Editora / ano</span>
              <strong className="dado-valor">
                {livroSelecionado.editora} · {livroSelecionado.ano}
              </strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">Localização</span>
              <strong className="dado-valor">
                {livroSelecionado.localizacao}
              </strong>
            </div>
          </div>

          {livroSelecionado.descricao && (
            <p className="detalhes-descricao">{livroSelecionado.descricao}</p>
          )}

          <div className="detalhes-acoes">
            {livroSelecionado.status !== 'Disponível' ? (
              <button
                type="button"
                className="btn-primario"
                onClick={handleRegistrarDevolucao}
              >
                Registrar devolução
              </button>
            ) : (
              <button
                type="button"
                className="btn-primario"
                onClick={() => navigate('/emprestimos')}
              >
                Novo empréstimo
              </button>
            )}

            <button
              type="button"
              className="btn-secundario"
              onClick={() => abrirEdicao(livroSelecionado)}
            >
              Editar livro
            </button>

            <button
              type="button"
              className="btn-perigo"
              onClick={handleExcluirLivro}
            >
              Excluir livro
            </button>
          </div>
        </div>

        <div className="detalhes-card">
          {livroSelecionado.emprestimoAtual ? (
            <>
              <h2 className="card-section-title">Empréstimo em andamento</h2>
              <p className="emprestimo-info-texto">
                {livroSelecionado.emprestimoAtual.leitor} · Retirada em{' '}
                {livroSelecionado.emprestimoAtual.retirada} · Devolução até{' '}
                {livroSelecionado.emprestimoAtual.devolucao}.
              </p>
            </>
          ) : (
            <>
              <h2 className="card-section-title">Exemplar disponível</h2>
              <p className="emprestimo-info-texto">
                Este exemplar está na prateleira e pronto para um novo empréstimo.
              </p>
            </>
          )}

          <button
            type="button"
            className="link-historico"
            onClick={() => navigate('/historico')}
          >
            Ver histórico completo →
          </button>
        </div>
      </div>
    );
  }

  // 4. TELA PRINCIPAL: LISTA DO ACERVO
  const livrosFiltrados = livros.filter((livro) => {
    const bateAba =
      abaAtiva === 'Todos' ||
      (abaAtiva === 'Disponíveis' && livro.status === 'Disponível') ||
      (abaAtiva === 'Emprestados' && livro.status === 'Emprestado') ||
      (abaAtiva === 'Atrasados' && livro.status === 'Atrasado');

    const termo = busca.toLowerCase();
    const bateBusca =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      livro.id.toLowerCase().includes(termo);

    const bateCategoria =
      categoriaFiltro === 'Todas as categorias' ||
      livro.categoria === categoriaFiltro;

    return bateAba && bateBusca && bateCategoria;
  });

  return (
    <div className="acervo-page">
      <div className="acervo-topo">
        <div>
          <h1 className="acervo-title">Acervo</h1>
          <p className="acervo-subtitle">
            Consulte, cadastre e acompanhe a situação de todos os exemplares.
          </p>
        </div>

        <button
          type="button"
          className="btn-primario"
          onClick={abrirNovoLivro}
        >
          + Novo livro
        </button>
      </div>

      <div className="acervo-filtros-card">
        <div className="acervo-abas">
          {['Todos', 'Disponíveis', 'Emprestados', 'Atrasados'].map((aba) => (
            <button
              key={aba}
              type="button"
              className={`aba-btn ${abaAtiva === aba ? 'active' : ''}`}
              onClick={() => setAbaAtiva(aba)}
            >
              {aba}
            </button>
          ))}
        </div>

        <div className="acervo-busca-row">
          <input
            type="text"
            className="acervo-input-busca"
            placeholder="Buscar por título, autor ou código (ex: LIT-001)..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

          <select
            className="acervo-select-categoria"
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            <option value="Todas as categorias">Todas as categorias</option>
            <option value="Romance">Romance</option>
            <option value="Ficção brasileira">Ficção brasileira</option>
            <option value="Biografia">Biografia</option>
          </select>
        </div>
      </div>

      <div className="acervo-tabela-card">
        {livrosFiltrados.length === 0 ? (
          <div className="acervo-vazio">
            <p>Nenhum exemplar encontrado com os filtros selecionados.</p>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => {
                setAbaAtiva('Todos');
                setBusca('');
                setCategoriaFiltro('Todas as categorias');
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <table className="acervo-tabela">
            <thead>
              <tr>
                <th>Código</th>
                <th>Título / Autor</th>
                <th>Categoria</th>
                <th>Localização</th>
                <th>Situação</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {livrosFiltrados.map((livro) => {
                const statusClass =
                  livro.status === 'Disponível'
                    ? 'badge-disponivel'
                    : livro.status === 'Atrasado'
                    ? 'badge-atrasado'
                    : 'badge-emprestado';

                return (
                  <tr
                    key={livro.id}
                    className="linha-clicavel"
                    onClick={() => abrirDetalhes(livro)}
                  >
                    <td className="td-codigo">{livro.id}</td>
                    <td>
                      <strong className="td-titulo">{livro.titulo}</strong>
                      <span className="td-autor">{livro.autor}</span>
                    </td>
                    <td>{livro.categoria}</td>
                    <td>{livro.localizacao}</td>
                    <td>
                      <span className={`status-pill ${statusClass}`}>
                        {livro.status}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-ver-detalhes"
                        onClick={(e) => {
                          e.stopPropagation();
                          abrirDetalhes(livro);
                        }}
                      >
                        Ver detalhes
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}