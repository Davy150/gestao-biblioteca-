import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBiblioteca } from "./Biblioteca";
import "./Usuarios.css";

const usuariosPadrao = [
  {
    id: "USR-0843",
    nome: "Gabriel Rocha",
    email: "gabriel.rocha@email.com",
    telefone: "(11) 98872-4310",
    cpf: "***.482.***-**",
    perfil: "Leitor",
    situacao: "Ativo",
    dataCadastro: "18/06/2025",
    emprestimosAtivos: 0,
    emprestimosTexto: "Nenhum",
  },
  {
    id: "USR-0042",
    nome: "Mariana Costa",
    email: "mariana.costa@email.com",
    telefone: "(11) 98872-4310",
    cpf: "***.482.***-**",
    perfil: "Leitor",
    situacao: "Ativo",
    dataCadastro: "18/06/2025",
    emprestimosAtivos: 2,
    emprestimosTexto: "2 ativos",
  },
  {
    id: "USR-0031",
    nome: "João Pedro Lima",
    email: "joao.lima@email.com",
    telefone: "(11) 97412-8890",
    cpf: "***.915.***-**",
    perfil: "Leitor",
    situacao: "Ativo",
    dataCadastro: "12/05/2025",
    emprestimosAtivos: 1,
    emprestimosTexto: "1 em atraso",
  },
  {
    id: "USR-0018",
    nome: "Ana Beatriz Santos",
    email: "ana.santos@email.com",
    telefone: "(11) 99123-4455",
    cpf: "***.304.***-**",
    perfil: "Leitor",
    situacao: "Ativo",
    dataCadastro: "03/04/2025",
    emprestimosAtivos: 0,
    emprestimosTexto: "Nenhum",
  },
  {
    id: "USR-0027",
    nome: "Rafael Almeida",
    email: "rafael.almeida@email.com",
    telefone: "(11) 96543-2109",
    cpf: "***.771.***-**",
    perfil: "Professor",
    situacao: "Ativo",
    dataCadastro: "20/03/2025",
    emprestimosAtivos: 1,
    emprestimosTexto: "1 ativo",
  },
  {
    id: "USR-0064",
    nome: "Camila Oliveira",
    email: "camila.oliveira@email.com",
    telefone: "(11) 95544-3322",
    cpf: "***.619.***-**",
    perfil: "Leitor",
    situacao: "Inativo",
    dataCadastro: "10/01/2025",
    emprestimosAtivos: 0,
    emprestimosTexto: "Nenhum",
  },
];

function formatarTelefone(valor) {
  const nums = valor.replace(/\D/g, "").slice(0, 11);
  if (nums.length <= 2) return nums;
  if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
  return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
}

function formatarData(valor) {
  const nums = valor.replace(/\D/g, "").slice(0, 8);
  if (nums.length <= 2) return nums;
  if (nums.length <= 4) return `${nums.slice(0, 2)}/${nums.slice(2)}`;
  return `${nums.slice(0, 2)}/${nums.slice(2, 4)}/${nums.slice(4)}`;
}

export function Usuarios() {
  const navigate = useNavigate();
  const biblioteca = useBiblioteca?.() || {};

  const [usuarios, setUsuarios] = useState(
    biblioteca.usuarios && biblioteca.usuarios.length > 0
      ? biblioteca.usuarios
      : usuariosPadrao,
  );

  // Telas: 'lista' | 'perfil' | 'formulario' | 'sucesso-salvo' | 'confirmar-exclusao' | 'exclusao-bloqueada' | 'sucesso-excluido'
  const [tela, setTela] = useState("lista");
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [modoEdicao, setModoEdicao] = useState(false);

  // Filtros da listagem
  const [abaAtiva, setAbaAtiva] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [situacaoFiltro, setSituacaoFiltro] = useState("Todas");

  // Estados do formulário Novo / Editar usuário
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [matricula, setMatricula] = useState("");
  const [perfil, setPerfil] = useState("Leitor");
  const [situacao, setSituacao] = useState("Ativo");
  const [dataCadastro, setDataCadastro] = useState("18/06/2025");
  const [erros, setErros] = useState({ nome: false, email: false });

  const abrirPerfil = (usuario) => {
    setUsuarioSelecionado(usuario);
    setTela("perfil");
  };

  const abrirNovoUsuario = () => {
    setModoEdicao(false);
    setUsuarioSelecionado(null);
    setNome("");
    setEmail("");
    setTelefone("");
    setCpf("");
    setMatricula(
      `USR-${String(Math.floor(100 + Math.random() * 899)).padStart(4, "0")}`,
    );
    setPerfil("Leitor");
    setSituacao("Ativo");
    setDataCadastro("18/06/2025");
    setErros({ nome: false, email: false });
    setTela("formulario");
  };

  const abrirEditarUsuario = (usuario) => {
    setModoEdicao(true);
    setUsuarioSelecionado(usuario);
    setNome(usuario.nome || "");
    setEmail(usuario.email || "");
    setTelefone(usuario.telefone || "");
    setCpf(usuario.cpf || "***.482.***-**");
    setMatricula(usuario.id || "");
    setPerfil(usuario.perfil || "Leitor");
    setSituacao(usuario.situacao || "Ativo");
    setDataCadastro(usuario.dataCadastro || "18/06/2025");
    setErros({ nome: false, email: false });
    setTela("formulario");
  };

  const handleSalvarUsuario = (e) => {
    e.preventDefault();

    const nomeInvalido = !nome.trim();
    const emailInvalido =
      !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (nomeInvalido || emailInvalido) {
      setErros({ nome: nomeInvalido, email: emailInvalido });
      return;
    }

    const dadosUsuario = {
      id: matricula.trim() || `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim() || "(11) 98872-4310",
      cpf: cpf.trim() || "***.482.***-**",
      perfil,
      situacao,
      dataCadastro: dataCadastro.trim() || "18/06/2025",
      emprestimosAtivos:
        modoEdicao && usuarioSelecionado
          ? usuarioSelecionado.emprestimosAtivos
          : 0,
      emprestimosTexto:
        modoEdicao && usuarioSelecionado
          ? usuarioSelecionado.emprestimosTexto
          : "Nenhum",
    };

    if (modoEdicao && usuarioSelecionado) {
      if (typeof biblioteca.editarUsuario === "function") {
        biblioteca.editarUsuario(usuarioSelecionado.id, dadosUsuario);
      }
      setUsuarios((prev) =>
        prev.map((u) => (u.id === usuarioSelecionado.id ? dadosUsuario : u)),
      );
      setUsuarioSelecionado(dadosUsuario);
    } else {
      if (typeof biblioteca.adicionarUsuario === "function") {
        biblioteca.adicionarUsuario(dadosUsuario);
      }
      setUsuarios((prev) => [dadosUsuario, ...prev]);
    }

    setTela("sucesso-salvo");
  };

  const iniciarExclusao = (usuario) => {
    setUsuarioSelecionado(usuario);
    if (usuario.emprestimosAtivos > 0) {
      setTela("exclusao-bloqueada");
    } else {
      setTela("confirmar-exclusao");
    }
  };

  const confirmarExclusao = () => {
    if (!usuarioSelecionado) return;

    if (typeof biblioteca.removerUsuario === "function") {
      biblioteca.removerUsuario(usuarioSelecionado.id);
    }

    setUsuarios((prev) => prev.filter((u) => u.id !== usuarioSelecionado.id));
    setTela("sucesso-excluido");
  };

  // 1. TELA: PERFIL DO USUÁRIO
  if (tela === "perfil" && usuarioSelecionado) {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("lista")}
          >
            ← Voltar
          </button>

          <div className="usr-header-block">
            <h1 className="usr-title">{usuarioSelecionado.nome}</h1>
            <p className="usr-subtitle">
              Perfil do usuário · {usuarioSelecionado.id}
            </p>
          </div>
        </div>

        <div className="usr-card">
          <div className="perfil-topo">
            <div>
              <h2 className="perfil-nome">{usuarioSelecionado.nome}</h2>
              <p className="perfil-email">{usuarioSelecionado.email}</p>
            </div>

            <span
              className={`usr-pill ${
                usuarioSelecionado.situacao === "Ativo"
                  ? "badge-ativo"
                  : "badge-inativo"
              }`}
            >
              {usuarioSelecionado.situacao}
            </span>
          </div>

          <div className="perfil-specs-grid">
            <div className="spec-item">
              <span className="spec-label">Matrícula</span>
              <strong className="spec-valor">{usuarioSelecionado.id}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Telefone</span>
              <strong className="spec-valor">
                {usuarioSelecionado.telefone}
              </strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">CPF</span>
              <strong className="spec-valor">{usuarioSelecionado.cpf}</strong>
            </div>

            <div className="spec-item">
              <span className="spec-label">Perfil / Cadastro</span>
              <strong className="spec-valor">
                {usuarioSelecionado.perfil} · {usuarioSelecionado.dataCadastro}
              </strong>
            </div>
          </div>

          <p className="perfil-status-emp">
            Empréstimos vinculados:{" "}
            <strong>{usuarioSelecionado.emprestimosTexto}</strong>
          </p>

          <div className="perfil-acoes">
            <button
              type="button"
              className="btn-primario"
              onClick={() => abrirEditarUsuario(usuarioSelecionado)}
            >
              Editar usuário
            </button>

            <button
              type="button"
              className="btn-perigo"
              onClick={() => iniciarExclusao(usuarioSelecionado)}
            >
              Excluir usuário
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. TELA: NOVO USUÁRIO / EDITAR USUÁRIO
  if (tela === "formulario") {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela(modoEdicao ? "perfil" : "lista")}
          >
            ← Voltar
          </button>

          <div className="usr-header-block">
            <h1 className="usr-title">
              {modoEdicao ? "Editar usuário" : "Novo usuário"}
            </h1>
            <p className="usr-subtitle">
              Mantenha os dados atualizados para facilitar os empréstimos.
            </p>
          </div>
        </div>

        <form onSubmit={handleSalvarUsuario} noValidate>
          <div className="usr-card">
            <h2 className="form-secao-titulo">Identificação e contato</h2>
            <p className="form-secao-aviso">
              Os campos com * são obrigatórios. Dados usados apenas na gestão da
              biblioteca.
            </p>

            <div className="form-grid-2">
              <div className="campo-grupo">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  id="nome"
                  type="text"
                  className={erros.nome ? "input-error" : ""}
                  placeholder="Mariana Costa"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    if (erros.nome) setErros({ ...erros, nome: false });
                  }}
                />
                {erros.nome && (
                  <span className="campo-erro">
                    Informe o nome completo do usuário.
                  </span>
                )}
              </div>

              <div className="campo-grupo">
                <label htmlFor="email">E-mail *</label>
                <input
                  id="email"
                  type="email"
                  className={erros.email ? "input-error" : ""}
                  placeholder="mariana.costa@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (erros.email) setErros({ ...erros, email: false });
                  }}
                />
                {erros.email ? (
                  <span className="campo-erro">
                    Informe um e-mail válido, como nome@exemplo.com.
                  </span>
                ) : (
                  <span className="campo-ajuda">Use um e-mail válido.</span>
                )}
              </div>

              <div className="campo-grupo">
                <label htmlFor="telefone">Telefone *</label>
                <input
                  id="telefone"
                  type="text"
                  placeholder="(11) 98872-4310"
                  value={telefone}
                  onChange={(e) =>
                    setTelefone(formatarTelefone(e.target.value))
                  }
                />
                <span className="campo-ajuda">Inclua o DDD.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="cpf">CPF</label>
                <input
                  id="cpf"
                  type="text"
                  placeholder="***.482.***-**"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  disabled={modoEdicao}
                />
                <span className="campo-ajuda">
                  Identificação protegida após o cadastro.
                </span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="matricula">Matrícula *</label>
                <input
                  id="matricula"
                  type="text"
                  placeholder="USR-0042"
                  value={matricula}
                  onChange={(e) => setMatricula(e.target.value)}
                  disabled={modoEdicao}
                />
                <span className="campo-ajuda">Código único do leitor.</span>
              </div>

              <div className="campo-grupo">
                <label htmlFor="perfil">Perfil *</label>
                <select
                  id="perfil"
                  value={perfil}
                  onChange={(e) => setPerfil(e.target.value)}
                >
                  <option value="Leitor">Leitor</option>
                  <option value="Professor">Professor</option>
                  <option value="Bibliotecário">Bibliotecário</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="situacao">Situação *</label>
                <select
                  id="situacao"
                  value={situacao}
                  onChange={(e) => setSituacao(e.target.value)}
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="dataCadastro">Data de cadastro</label>
                <input
                  id="dataCadastro"
                  type="text"
                  value={dataCadastro}
                  onChange={(e) =>
                    setDataCadastro(formatarData(e.target.value))
                  }
                />
              </div>
            </div>
          </div>

          <div className="usr-form-footer">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela(modoEdicao ? "perfil" : "lista")}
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

  // 3. TELA: TUDO CERTO / CADASTRO SALVO COM SUCESSO
  if (tela === "sucesso-salvo") {
    return (
      <div className="usuarios-page">
        <div className="usr-header-block">
          <h1 className="usr-title">Tudo certo</h1>
          <p className="usr-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1e563f"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Cadastro salvo com sucesso</h2>
          <p className="sucesso-descricao">
            Os dados do usuário foram salvos e já estão disponíveis para
            consulta.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => setTela("lista")}
            >
              Voltar aos usuários
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => navigate("/historico")}
            >
              Ver histórico
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. TELA: CONFIRMAÇÃO DE EXCLUSÃO (SEM PENDÊNCIAS)
  if (tela === "confirmar-exclusao" && usuarioSelecionado) {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("perfil")}
          >
            ← Voltar
          </button>

          <div className="usr-header-block">
            <h1 className="usr-title">Confirmação de exclusão</h1>
            <p className="usr-subtitle">Revise os dados antes de continuar.</p>
          </div>
        </div>

        <div className="usr-card">
          <h2 className="alerta-titulo-vermelho">Excluir usuário?</h2>
          <p className="alerta-texto">
            Esta ação remove o cadastro do leitor. O histórico da biblioteca
            será preservado.
          </p>

          <div className="alerta-box-destaque">
            <strong>
              {usuarioSelecionado.nome} · {usuarioSelecionado.id}
            </strong>
            <span className="texto-verde-status">
              Nenhum empréstimo pendente.
            </span>
          </div>

          <div className="alerta-acoes">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela("perfil")}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn-perigo"
              onClick={confirmarExclusao}
            >
              Sim, excluir usuário
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 5. TELA: EXCLUSÃO BLOQUEADA (COM EMPRÉSTIMOS ATIVOS)
  if (tela === "exclusao-bloqueada" && usuarioSelecionado) {
    return (
      <div className="usuarios-page">
        <div>
          <button
            type="button"
            className="btn-voltar-link"
            onClick={() => setTela("perfil")}
          >
            ← Voltar
          </button>

          <div className="usr-header-block">
            <h1 className="usr-title">Exclusão bloqueada</h1>
            <p className="usr-subtitle">Revise os dados antes de continuar.</p>
          </div>
        </div>

        <div className="usr-card">
          <h2 className="alerta-titulo-laranja">
            Não é possível excluir este usuário
          </h2>
          <p className="alerta-texto">
            Finalize todos os empréstimos antes de excluir o cadastro.
          </p>

          <div className="alerta-box-destaque">
            <strong>
              {usuarioSelecionado.nome} · {usuarioSelecionado.emprestimosTexto}
            </strong>
          </div>

          <div className="alerta-acoes">
            <button
              type="button"
              className="btn-secundario"
              onClick={() => setTela("perfil")}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn-primario"
              onClick={() => navigate("/emprestimos")}
            >
              Ver empréstimos
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 6. TELA: TUDO CERTO / USUÁRIO EXCLUÍDO
  if (tela === "sucesso-excluido" && usuarioSelecionado) {
    return (
      <div className="usuarios-page">
        <div className="usr-header-block">
          <h1 className="usr-title">Tudo certo</h1>
          <p className="usr-subtitle">Ação concluída com segurança.</p>
        </div>

        <div className="sucesso-card">
          <div className="sucesso-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1e563f"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <h2 className="sucesso-titulo">Usuário excluído</h2>
          <p className="sucesso-descricao">
            O cadastro de {usuarioSelecionado.nome} foi removido. O histórico
            foi preservado.
          </p>

          <div className="sucesso-acoes-coluna">
            <button
              type="button"
              className="btn-primario"
              onClick={() => {
                setUsuarioSelecionado(null);
                setTela("lista");
              }}
            >
              Voltar aos usuários
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => navigate("/historico")}
            >
              Ver histórico
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 7. TELA PRINCIPAL: LISTAGEM DE USUÁRIOS
  const totalUsuarios = usuarios.length;
  const totalAtivos = usuarios.filter((u) => u.situacao === "Ativo").length;
  const totalInativos = usuarios.filter((u) => u.situacao !== "Ativo").length;

  const usuariosFiltrados = usuarios.filter((u) => {
    const bateAba =
      abaAtiva === "Todos" ||
      (abaAtiva === "Ativos" && u.situacao === "Ativo") ||
      (abaAtiva === "Inativos" && u.situacao !== "Ativo");

    const bateSituacao =
      situacaoFiltro === "Todas" || u.situacao === situacaoFiltro;

    const termo = busca.toLowerCase();
    const bateBusca =
      u.nome.toLowerCase().includes(termo) ||
      u.email.toLowerCase().includes(termo) ||
      u.id.toLowerCase().includes(termo);

    return bateAba && bateSituacao && bateBusca;
  });

  return (
    <div className="usuarios-page">
      <div className="usr-topo">
        <div>
          <h1 className="usr-title">Usuários</h1>
          <p className="usr-subtitle">
            Pessoas conectadas à leitura. Gerencie cadastros e empréstimos.
          </p>
        </div>

        <button
          type="button"
          className="btn-primario"
          onClick={abrirNovoUsuario}
        >
          + Novo usuário
        </button>
      </div>

      {/* Abas */}
      <div className="usr-abas">
        <button
          type="button"
          className={`usr-aba-btn ${abaAtiva === "Todos" ? "active" : ""}`}
          onClick={() => setAbaAtiva("Todos")}
        >
          Todos os usuários · {totalUsuarios}
        </button>

        <button
          type="button"
          className={`usr-aba-btn ${abaAtiva === "Ativos" ? "active" : ""}`}
          onClick={() => setAbaAtiva("Ativos")}
        >
          Ativos · {totalAtivos}
        </button>

        <button
          type="button"
          className={`usr-aba-btn ${abaAtiva === "Inativos" ? "active" : ""}`}
          onClick={() => setAbaAtiva("Inativos")}
        >
          Inativos · {totalInativos}
        </button>
      </div>

      {/* Busca e Filtro */}
      <div className="usr-busca-row">
        <div className="usr-busca-box">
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
            placeholder="Buscar por nome, e-mail ou matrícula"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <select
          className="usr-select-situacao"
          value={situacaoFiltro}
          onChange={(e) => setSituacaoFiltro(e.target.value)}
        >
          <option value="Todas">Situação: Todas</option>
          <option value="Ativo">Situação: Ativo</option>
          <option value="Inativo">Situação: Inativo</option>
        </select>
      </div>

      {/* Tabela */}
      <div className="usr-tabela-card">
        <table className="usr-tabela">
          <thead>
            <tr>
              <th>Nome / e-mail</th>
              <th>Matrícula</th>
              <th>Empréstimos</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.length > 0 ? (
              usuariosFiltrados.map((usuario) => (
                <tr
                  key={usuario.id}
                  className="usr-linha-clicavel"
                  onClick={() => abrirPerfil(usuario)}
                >
                  <td>
                    <strong className="td-usr-nome">{usuario.nome}</strong>
                    <span className="td-usr-email">{usuario.email}</span>
                  </td>
                  <td className="td-matricula">{usuario.id}</td>
                  <td>{usuario.emprestimosTexto}</td>
                  <td>{usuario.situacao}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn-acao-link"
                      onClick={() => abrirPerfil(usuario)}
                    >
                      Ver perfil →
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="tabela-vazia">
                  Nenhum usuário encontrado com os filtros atuais.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="usr-tabela-footer">
          <span>Exibindo {usuariosFiltrados.length} registros</span>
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
