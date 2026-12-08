import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "./supabase";
import { BibliotecaProvider } from "./pages/Biblioteca";
import { Ajuda } from "./pages/Ajuda";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { VisaoGeral } from "./pages/VisaoGeral";
import { Acervo } from "./pages/Acervo";
import { Login } from "./pages/Login";
import { Usuarios } from "./pages/Usuarios";
import { Emprestimos } from "./pages/Emprestimos";
import { Historico } from "./pages/Historico";
import { Notificacoes } from "./pages/Notificacoes";
import { Catalogo } from "./pages/Catalogo";
import { Contas } from "./pages/Contas";

const titulos = {
  "/admin": "Administração",
  "/visao-geral": "Administração",
  "/acervo": "Acervo",
  "/usuarios": "Usuários",
  "/contas": "Contas confirmadas",
  "/emprestimos": "Empréstimos",
  "/historico": "Histórico",
  "/notificacoes": "Notificações",
  "/ajuda": "Central de ajuda",
};

function Administracao({ user, onSair }) {
  const { pathname } = useLocation();
  const responsavel = user.email;

  return (
    <BibliotecaProvider key={user.id} responsavel={responsavel}>
      <div className="admin-layout">
        <Sidebar onSair={onSair} />
        <div className="admin-conteudo">
          <Header paginaAtual={titulos[pathname]} responsavel={responsavel} />
          <main className="admin-pagina">
            <Routes>
              <Route path="/admin" element={<VisaoGeral />} />
              <Route path="/visao-geral" element={<Navigate to="/admin" replace />} />
              <Route path="/acervo" element={<Acervo />} />
              <Route path="/usuarios" element={<Usuarios />} />
              <Route path="/contas" element={<Contas />} />
              <Route path="/emprestimos" element={<Emprestimos />} />
              <Route path="/historico" element={<Historico />} />
              <Route path="/notificacoes" element={<Notificacoes />} />
              <Route path="/ajuda" element={<Ajuda />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BibliotecaProvider>
  );
}

function BibliotecaOnline() {
  const [sessao, setSessao] = useState(undefined);
  const [acesso, setAcesso] = useState(null);
  const [recuperando, setRecuperando] = useState(false);
  const [erroSessao, setErroSessao] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = sessao?.user;

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((evento, proxima) => {
      if (evento === "PASSWORD_RECOVERY") setRecuperando(true);
      setSessao(proxima);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user?.id || !user.email_confirmed_at) return;
    let ativo = true;
    supabase.rpc("biblioteca_e_admin").then(({ data, error }) => {
      if (ativo) setAcesso({ id: user.id, admin: data === true, erro: Boolean(error) });
    });
    return () => { ativo = false; };
  }, [user?.id, user?.email_confirmed_at]);

  async function sair() {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) {
      setErroSessao("Não foi possível sair. Tente novamente.");
      return;
    }
    setErroSessao("");
    setAcesso(null);
    navigate("/", { replace: true });
  }

  if (sessao === undefined) return <p role="status">Carregando sessão…</p>;
  if (pathname === "/redefinir-senha" || recuperando) {
    if (!user) {
      return <main><h1>Link de recuperação inválido ou vencido</h1><a href="/">Pedir outro link</a></main>;
    }
    return <Login redefinindo onSenhaAlterada={() => {
      setRecuperando(false);
      navigate("/", { replace: true });
    }} />;
  }
  if (!user || !user.email_confirmed_at) {
    return pathname === "/" ? <Login /> : <Navigate to="/" replace />;
  }
  if (acesso?.id !== user.id) return <p role="status">Conferindo acesso…</p>;
  if (acesso.erro) return <p role="alert">Não foi possível conferir seu acesso. Recarregue a página.</p>;
  if (pathname === "/") return <Navigate to={acesso.admin ? "/admin" : "/catalogo"} replace />;

  return (
    <>
      {erroSessao && <p role="alert">{erroSessao}</p>}
      {acesso.admin ? <Administracao user={user} onSair={sair} /> : (
        pathname === "/catalogo" ? <Catalogo key={user.id} onSair={sair} /> : <Navigate to="/catalogo" replace />
      )}
    </>
  );
}

export default function App() {
  if (!supabase) {
    return (
      <main>
        <h1>Conecte o BiblioTech ao Supabase</h1>
        <p>Preencha o arquivo .env.local com a URL do projeto e a chave pública. Veja os passos no README.</p>
      </main>
    );
  }

  return <BrowserRouter><BibliotecaOnline /></BrowserRouter>;
}
