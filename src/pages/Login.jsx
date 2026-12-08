import { useState } from "react";
import { useBiblioteca } from "./contextoBiblioteca";
import "./Login.css";

const emailDemo = "helena.martins@biblioteca.org";
const senhaDemo = "12345678";

export function Login({ onEntrar }) {
  const { livros, usuarios } = useBiblioteca();
  const [email, setEmail] = useState(emailDemo);
  const [senha, setSenha] = useState(senhaDemo);
  const [manterConectado, setManterConectado] = useState(true);
  const [erro, setErro] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim().toLowerCase() !== emailDemo || senha !== senhaDemo) {
      setErro(true);
      return;
    }

    setErro(false);
    onEntrar(manterConectado);
  };

  const testarCredenciaisInvalidas = () => {
    setErro(true);
  };

  const corrigirCredenciais = () => {
    setErro(false);
    setEmail(emailDemo);
    setSenha(senhaDemo);
  };

  return (
    <div className="login-container">
      {/* Lado Esquerdo - Verde Editorial */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-brand-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <span>BiblioTech</span>
        </div>

        <div className="login-hero">
          <h1>
            Mais tempo para
            <br />
            conectar pessoas
            <br />e histórias.
          </h1>
          <p>
            Uma biblioteca organizada transforma o dia de quem cuida — e de quem
            descobre um novo livro.
          </p>

          <div className="login-stats">
            <div className="stat-item">
              <strong>{livros.length}</strong>
              <span>livros no acervo</span>
            </div>
            <div className="stat-item">
              <strong>{usuarios.filter((usuario) => usuario.situacao === "Ativo").length}</strong>
              <span>leitores conectados</span>
            </div>
          </div>
        </div>

        <div className="login-left-footer">BIBLIOTECA CENTRAL / DESDE 2012</div>
      </div>

      {/* Lado Direito - Formulário Editorial */}
      <div className="login-right">
        <div className="login-form-wrapper">
          <h2 className="login-title">Boas-vindas de volta</h2>
          <p className="login-subtitle">Entre para cuidar da sua biblioteca.</p>

          {erro && (
            <div className="login-error-banner">
              E-mail ou senha incorretos.
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (erro) setErro(false);
                }}
                placeholder="helena.martins@biblioteca.org"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                className={erro ? "input-error" : ""}
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  if (erro) setErro(false);
                }}
                placeholder="••••••••"
              />
              <span className={`input-hint ${erro ? "text-error" : ""}`}>
                Mínimo de 8 caracteres.
              </span>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={manterConectado}
                  onChange={(e) => setManterConectado(e.target.checked)}
                />
                <span>Manter conectado</span>
              </label>
            </div>

            <button type="submit" className="btn-login">
              Entrar na biblioteca
            </button>
          </form>

          <div className="login-extra-actions">
            {!erro ? (
              <button
                type="button"
                className="link-teste"
                onClick={testarCredenciaisInvalidas}
              >
                Testar credenciais inválidas
              </button>
            ) : (
              <button
                type="button"
                className="link-corrigir"
                onClick={corrigirCredenciais}
              >
                Corrigir credenciais
              </button>
            )}

            <p className="login-footnote">
              Acesso de demonstração. Use os dados preenchidos para entrar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
