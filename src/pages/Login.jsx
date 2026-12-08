import "./Login.css";

export function Login({ onEntrar }) {
  function entrarComoLeitor(evento) {
    evento.preventDefault();
    evento.currentTarget.reset();
    onEntrar("leitor");
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-brand"><span>BiblioTech</span></div>
        <div className="login-hero">
          <h1>Biblioteca Central</h1>
          <p>Consulte o acervo e veja quais exemplares estão disponíveis.</p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-wrapper">
          <h2 className="login-title">Entrar como leitor</h2>
          <p className="login-subtitle">
            O e-mail serve para testar o formulário. Ele não é salvo nem precisa existir.
          </p>

          <form onSubmit={entrarComoLeitor} className="login-form" autoComplete="off">
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input id="email" type="email" pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                placeholder="leitor@example.com" autoComplete="off" required />
            </div>
            <button type="submit" className="btn-login">Ver catálogo</button>
          </form>

          <div className="login-extra-actions">
            <button type="button" className="link-teste" onClick={() => onEntrar("admin")}>
              Demonstrar administração
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
