import { useState } from "react";
import { supabase } from "../supabase";
import "./Login.css";

const titulos = {
  entrar: "Entrar",
  cadastrar: "Criar conta de leitor",
  recuperar: "Redefinir senha",
  novaSenha: "Escolher nova senha",
};

const errosConhecidos = {
  invalid_credentials: "E-mail ou senha incorretos.",
  email_not_confirmed: "Confirme seu e-mail pelo link enviado pela biblioteca.",
  same_password: "Escolha uma senha diferente da anterior.",
  weak_password: "Escolha uma senha mais forte.",
  over_email_send_rate_limit: "O limite de e-mails foi atingido. Tente novamente mais tarde.",
};

export function Login({ redefinindo = false, onSenhaAlterada }) {
  const [modo, setModo] = useState("entrar");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  const tela = redefinindo ? "novaSenha" : modo;

  function mudarModo(proximo) {
    setModo(proximo);
    setSenha("");
    setErro("");
    setAviso("");
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");
    setAviso("");
    setEnviando(true);
    const endereco = email.trim().toLowerCase();

    try {
      if (tela === "cadastrar") {
        if (!nome.trim()) {
          setErro("Informe seu nome.");
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: endereco,
          password: senha,
          options: { emailRedirectTo: window.location.origin, data: { nome: nome.trim() } },
        });
        if (error) throw error;
        mudarModo("entrar");
        setAviso("Confira sua caixa de entrada e confirme o cadastro pelo link.");
      } else if (tela === "recuperar") {
        const { error } = await supabase.auth.resetPasswordForEmail(endereco, {
          redirectTo: window.location.origin + "/redefinir-senha",
        });
        if (error) throw error;
        setAviso("Se houver uma conta com esse e-mail, você receberá um link para trocar a senha.");
      } else if (tela === "novaSenha") {
        const { error } = await supabase.auth.updateUser({ password: senha });
        if (error) throw error;
        setSenha("");
        onSenhaAlterada();
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: endereco, password: senha });
        if (error) throw error;
      }
    } catch (falha) {
      setErro(errosConhecidos[falha.code] || "Não foi possível concluir agora. Confira os dados e tente novamente.");
    } finally {
      setEnviando(false);
    }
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
          <h2 className="login-title">{titulos[tela]}</h2>
          {erro && <div className="login-error-banner" role="alert">{erro}</div>}
          {aviso && <p role="status">{aviso}</p>}

          <form onSubmit={enviar} className="login-form">
            {tela === "cadastrar" && (
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input id="nome" autoComplete="name" maxLength={120} value={nome}
                  onChange={(e) => setNome(e.target.value)} required />
              </div>
            )}
            {tela !== "novaSenha" && (
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input id="email" type="email" autoComplete="email" value={email}
                  onChange={(e) => setEmail(e.target.value)} required />
              </div>
            )}
            {tela !== "recuperar" && (
              <div className="form-group">
                <label htmlFor="senha">{tela === "novaSenha" ? "Nova senha" : "Senha"}</label>
                <input id="senha" type="password"
                  autoComplete={tela === "entrar" ? "current-password" : "new-password"}
                  minLength={tela === "entrar" ? undefined : 8}
                  value={senha} onChange={(e) => setSenha(e.target.value)} required />
                {tela !== "entrar" && <span className="input-hint">Use pelo menos 8 caracteres.</span>}
              </div>
            )}
            <button type="submit" className="btn-login" disabled={enviando}>
              {tela === "recuperar" ? "Enviar link" : tela === "novaSenha" ? "Salvar senha" : titulos[tela]}
            </button>
          </form>

          {tela !== "novaSenha" && (
            <div className="login-extra-actions">
              {tela === "entrar" ? (
                <>
                  <button type="button" className="link-teste" disabled={enviando} onClick={() => mudarModo("cadastrar")}>Criar conta</button>
                  <button type="button" className="link-teste" disabled={enviando} onClick={() => mudarModo("recuperar")}>Esqueci minha senha</button>
                </>
              ) : (
                <button type="button" className="link-teste" disabled={enviando} onClick={() => mudarModo("entrar")}>Voltar ao login</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
