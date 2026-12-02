import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mascaraCPF, mascaraTelefone, mascaraData } from './mascaras';
import './Usuarios.css';

const usuariosMock = {
  ana: {
    id: 'ana',
    nome: 'Ana Beatriz Santos',
    matricula: 'USR-0018',
    email: 'ana.santos@email.com',
    telefone: '(11) 98872-4310',
    cpf: '***.482.***-**',
    perfil: 'Leitor',
    situacao: 'Ativo',
    dataCadastro: '12/02/2024',
    emprestimosAtivos: 0,
  },
  mariana: {
    id: 'mariana',
    nome: 'Mariana Costa',
    matricula: 'USR-0042',
    email: 'mariana.costa@email.com',
    telefone: '(11) 98872-4310',
    cpf: '***.482.***-**',
    perfil: 'Leitor',
    situacao: 'Ativo',
    dataCadastro: '18/06/2025',
    emprestimosAtivos: 2,
  },
};

export function Usuarios() {
  const navigate = useNavigate();

  // Controla qual usuário está aberto ('ana' = sem empréstimos | 'mariana' = 2 empréstimos)
  const [usuarioAtualKey, setUsuarioAtualKey] = useState('ana');
  const [usuarios, setUsuarios] = useState(usuariosMock);

  // Telas: 'perfil' | 'editar' | 'salvo' | 'confirmar-exclusao' | 'bloqueado' | 'excluido'
  const [tela, setTela] = useState('perfil');

  const usuario = usuarios[usuarioAtualKey];
  const [formData, setFormData] = useState(usuario);

  const trocarUsuario = (key) => {
    setUsuarioAtualKey(key);
    setFormData(usuarios[key]);
    setTela('perfil');
  };

  const abrirEdicao = () => {
    setFormData(usuario);
    setTela('editar');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let valorFormatado = value;

    if (name === 'telefone') valorFormatado = mascaraTelefone(value);
    if (name === 'cpf') valorFormatado = mascaraCPF(value);
    if (name === 'dataCadastro') valorFormatado = mascaraData(value);

    setFormData((prev) => ({ ...prev, [name]: valorFormatado }));
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    setUsuarios((prev) => ({
      ...prev,
      [usuarioAtualKey]: formData,
    }));
    setTela('salvo');
  };

  const handleClicarExcluir = () => {
    if (usuario.emprestimosAtivos > 0) {
      setTela('bloqueado');
    } else {
      setTela('confirmar-exclusao');
    }
  };

  // 1. TELA: PERFIL DO LEITOR
  if (tela === 'perfil') {
    return (
      <div className="usuarios-page">
        <div className="usuarios-top-bar">
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => navigate('/visao-geral')}
          >
            ← Voltar
          </button>

          {/* Seletor rápido para testar os dois fluxos (Ana = exclui | Mariana = bloqueia) */}
          <div className="user-switcher">
            <span>Leitor em visualização:</span>
            <button
              type="button"
              className={usuarioAtualKey === 'ana' ? 'active' : ''}
              onClick={() => trocarUsuario('ana')}
            >
              Ana Beatriz (0 empréstimos)
            </button>
            <button
              type="button"
              className={usuarioAtualKey === 'mariana' ? 'active' : ''}
              onClick={() => trocarUsuario('mariana')}
            >
              Mariana Costa (2 empréstimos)
            </button>
          </div>
        </div>

        <div className="usuarios-header">
          <h1 className="usuarios-title">{usuario.nome}</h1>
          <p className="usuarios-subtitle">
            Perfil do leitor · {usuario.matricula}
          </p>
        </div>

        <div className="perfil-card">
          <div className="perfil-card-header">
            <h2 className="card-section-title">Cadastro ativo</h2>
            <span className="cadastro-desde">Desde {usuario.dataCadastro}</span>
          </div>

          <div className="perfil-dados-grid">
            <div className="dado-item">
              <span className="dado-label">E-mail</span>
              <strong className="dado-valor">{usuario.email}</strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">Telefone</span>
              <strong className="dado-valor">{usuario.telefone}</strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">CPF</span>
              <strong className="dado-valor">{usuario.cpf}</strong>
            </div>
            <div className="dado-item">
              <span className="dado-label">Perfil</span>
              <strong className="dado-valor">{usuario.perfil}</strong>
            </div>
          </div>

          <div className="perfil-acoes">
            <button
              type="button"
              className="btn-primario"
              onClick={() => navigate('/emprestimos')}
            >
              Novo empréstimo
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={abrirEdicao}
            >
              Editar usuário
            </button>
            <button
              type="button"
              className="btn-perigo"
              onClick={handleClicarExcluir}
            >
              Excluir usuário
            </button>
          </div>
        </div>

        <div className="perfil-card">
          {usuario.emprestimosAtivos === 0 ? (
            <>
              <h2 className="card-section-title">Nenhum empréstimo ativo</h2>
              <p className="emprestimo-vazio-texto">
                {usuario.nome.split(' ')[0]} está pronta para sua próxima leitura.
              </p>
            </>
          ) : (
            <>
              <h2 className="card-section-title">
                {usuario.emprestimosAtivos} empréstimos ativos
              </h2>
              <p className="emprestimo-vazio-texto">
                Finalize os empréstimos pendentes antes de remover este cadastro.
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  // 2. TELA: EDITAR USUÁRIO
  if (tela === 'editar') {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela('perfil')}
          >
            ← Voltar
          </button>

          <div className="usuarios-header">
            <h1 className="usuarios-title">Editar usuário</h1>
            <p className="usuarios-subtitle">
              Mantenha os dados atualizados para facilitar os empréstimos.
            </p>
          </div>
        </div>

        <form onSubmit={handleSalvar}>
          <div className="usuarios-form-card">
            <h2 className="card-section-title">Identificação e contato</h2>
            <p className="card-section-subtitle">
              Os campos com * são obrigatórios. Dados usados apenas na gestão da biblioteca.
            </p>

            <div className="usuarios-grid">
              <div className="campo-grupo">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="email">E-mail *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <span className="campo-ajuda">Use um e-mail válido.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="telefone">Telefone *</label>
                <input
                  id="telefone"
                  name="telefone"
                  type="text"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                />
                <span className="campo-ajuda">Inclua o DDD.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="cpf">CPF</label>
                <input
                  id="cpf"
                  name="cpf"
                  type="text"
                  value={formData.cpf}
                  onChange={handleChange}
                />
                <span className="campo-ajuda">Identificação protegida após o cadastro.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="matricula">Matrícula *</label>
                <input
                  id="matricula"
                  name="matricula"
                  type="text"
                  value={formData.matricula}
                  onChange={handleChange}
                  required
                />
                <span className="campo-ajuda">Código único do leitor.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="perfil">Perfil *</label>
                <select
                  id="perfil"
                  name="perfil"
                  value={formData.perfil}
                  onChange={handleChange}
                  required
                >
                  <option value="Leitor">Leitor</option>
                  <option value="Bibliotecária">Bibliotecária</option>
                  <option value="Administrador">Administrador</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="situacao">Situação *</label>
                <select
                  id="situacao"
                  name="situacao"
                  value={formData.situacao}
                  onChange={handleChange}
                  required
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                  <option value="Suspenso">Suspenso</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="dataCadastro">Data de cadastro</label>
                <input
                  id="dataCadastro"
                  name="dataCadastro"
                  type="text"
                  value={formData.dataCadastro}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="usuarios-form-actions">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela('perfil')}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primario">
              Salvar usuário
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 3. TELA: CONFIRMAÇÃO DE EXCLUSÃO
  if (tela === 'confirmar-exclusao') {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela('perfil')}
          >
            ← Voltar
          </button>

          <div className="usuarios-header">
            <h1 className="usuarios-title">Confirmação de exclusão</h1>
            <p className="usuarios-subtitle">Revise os dados antes de continuar.</p>
          </div>
        </div>

        <div className="exclusao-card">
          <h2 className="exclusao-alerta-titulo">Excluir usuário?</h2>
          <p className="exclusao-alerta-texto">
            Esta ação remove o cadastro do leitor. O histórico da biblioteca será preservado.
          </p>

          <div className="exclusao-resumo-box">
            <strong>
              {usuario.nome} · {usuario.matricula}
            </strong>
            <span className="texto-verde">Nenhum empréstimo pendente.</span>
          </div>

          <div className="exclusao-acoes">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela('perfil')}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn-perigo"
              onClick={() => setTela('excluido')}
            >
              Sim, excluir usuário
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. TELA: EXCLUSÃO BLOQUEADA
  if (tela === 'bloqueado') {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela('perfil')}
          >
            ← Voltar
          </button>

          <div className="usuarios-header">
            <h1 className="usuarios-title">Exclusão bloqueada</h1>
            <p className="usuarios-subtitle">Revise os dados antes de continuar.</p>
          </div>
        </div>

        <div className="exclusao-card">
          <h2 className="bloqueio-alerta-titulo">
            Não é possível excluir este usuário
          </h2>
          <p className="exclusao-alerta-texto">
            Finalize todos os empréstimos antes de excluir o cadastro.
          </p>

          <div className="exclusao-resumo-box">
            <strong>
              {usuario.nome} · {usuario.emprestimosAtivos} empréstimos ativos
            </strong>
          </div>

          <div className="exclusao-acoes">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela('perfil')}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn-primario"
              onClick={() => navigate('/emprestimos')}
            >
              Ver empréstimos
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 5. TELA: TUDO CERTO (Cadastro salvo OU Usuário excluído)
  const ehExclusao = tela === 'excluido';

  return (
    <div className="usuarios-page">
      <div className="usuarios-header">
        <h1 className="usuarios-title">Tudo certo</h1>
        <p className="usuarios-subtitle">Ação concluída com segurança.</p>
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

        <h2 className="sucesso-titulo">
          {ehExclusao ? 'Usuário excluído' : 'Cadastro salvo com sucesso'}
        </h2>
        <p className="sucesso-descricao">
          {ehExclusao
            ? `O cadastro de ${usuario.nome} foi removido. O histórico foi preservado.`
            : 'Os dados do usuário foram salvos e já estão disponíveis para consulta.'}
        </p>

        <div className="sucesso-acoes">
          <button
            type="button"
            className="btn-primario"
            onClick={() => setTela('perfil')}
          >
            Voltar aos usuários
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