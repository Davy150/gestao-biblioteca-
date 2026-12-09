import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useState } from "react";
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
import { useBiblioteca } from "./pages/contextoBiblioteca";

const titulos = {
  "/visao-geral": "Visão geral",
  "/acervo": "Acervo",
  "/usuarios": "Usuários",
  "/emprestimos": "Empréstimos",
  "/historico": "Histórico",
  "/notificacoes": "Notificações",
  "/ajuda": "Central de ajuda",
};
const chaveSessao = "bibliotech_sessao_demo";

function LayoutPrincipal() {
  const location = useLocation();
  const { erro } = useBiblioteca();
  const [conectado, setConectado] = useState(() =>
    localStorage.getItem(chaveSessao) === "ativa" || sessionStorage.getItem(chaveSessao) === "ativa",
  );
  const isLogin = location.pathname === "/";

  const entrar = (manterConectado) => {
    const storage = manterConectado ? localStorage : sessionStorage;
    storage.setItem(chaveSessao, "ativa");
    setConectado(true);
  };
  const sair = () => {
    localStorage.removeItem(chaveSessao);
    sessionStorage.removeItem(chaveSessao);
    setConectado(false);
  };

  if (isLogin) {
    if (!conectado) return <Login onEntrar={entrar} />;
    const destino = titulos[location.state?.destino] ? location.state.destino : "/visao-geral";
    return <Navigate to={destino} replace />;
  }
  if (!conectado) {
    return <Navigate to="/" replace state={{ destino: location.pathname }} />;
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f6f3ec",
      }}
    >
      <Sidebar onSair={sair} />
      <div style={{ flex: 1, marginLeft: "250px" }}>
        <Header paginaAtual={titulos[location.pathname]} />
        <main style={{ padding: "28px 32px" }}>
          {erro && <p role="alert">{erro}</p>}
          <Routes>
            <Route path="/visao-geral" element={<VisaoGeral />} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/emprestimos" element={<Emprestimos key={location.key} />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/notificacoes" element={<Notificacoes />} />
            <Route path="/ajuda" element={<Ajuda />} />
            <Route path="*" element={<Navigate to="/visao-geral" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BibliotecaProvider>
      <BrowserRouter>
        <LayoutPrincipal />
      </BrowserRouter>
    </BibliotecaProvider>
  );
}

export default App;
