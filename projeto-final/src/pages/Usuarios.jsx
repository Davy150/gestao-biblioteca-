import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Usuarios.css';

export function Usuarios() {
  const navigate = useNavigate();
  const [salvoComSucesso, setSalvoComSucesso] = useState(false);

  const [formData, setFormData] = useState({
    nome: 'Mariana Costa',
    email: 'mariana.costa@email.com',
    telefone: '(11) 98872-4310',
    cpf: '***.482.***-**',
    matricula: 'USR-0042',
    perfil: 'Leitor',
    situacao: 'Ativo',
    dataCadastro: '18/06/2025',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSalvar = (e) => {
    e.preventDefault();
    setSalvoComSucesso(true);
  };

  const handleVoltar = () => {
    if (salvoComSucesso) {
      setSalvoComSucesso(false);
    } else {
      navigate('/visao-geral');
    }
  };

  if (salvoComSucesso) {
    return (
      <div className="usuarios-page">
        <div className="usuarios-header">
          <h1 className="usuarios-title">Tudo certo</h1>
          <p className="usuarios-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Cadastro salvo com sucesso</h2>
          <p className="sucesso-descricao">
            Os dados do usuário foram salvos e já estão disponíveis para consulta.
          </p>

          <div className="sucesso-acoes">
            <button
              type="button"
              className="btn-primario"
              onClick={() => setSalvoComSucesso(false)}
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

  return (
    <div className="usuarios-page">
      <div>
        <button type="button" className="btn-voltar-link" onClick={handleVoltar}>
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
            onClick={() => navigate('/visao-geral')}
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