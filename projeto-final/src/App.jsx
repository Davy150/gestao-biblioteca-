import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { VisaoGeral } from "./pages/VisaoGeral";
import { Acervo } from "./pages/Acervo";
import { Login } from "./pages/Login";
import { Usuarios } from "./pages/Usuarios";

const titulosRotas = {
  "/visao-geral": "Visão geral",
  "/acervo": "Acervo",
  "/usuarios": "Usuários",
  "/emprestimos": "Empréstimos",
  "/historico": "Histórico",
  "/notificacoes": "Notificações",
  "/ajuda": "Central de ajuda",
};

function LayoutPrincipal() {
  const location = useLocation();
  const isLogin = location.pathname === "/";

  if (isLogin) {
    return (
      <Routes>
        <Route path="/" element={<Login />} />
      </Routes>
    );
  }

  const paginaAtual = titulosRotas[location.pathname] || "Visão geral";

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
      }}
    >
      <Sidebar />
      <div style={{ flex: 1, marginLeft: "250px" }}>
        <Header paginaAtual={paginaAtual} />
        <main style={{ padding: "32px" }}>
          <Routes>
            <Route path="/visao-geral" element={<VisaoGeral />} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route
              path="/emprestimos"
              element={<h2>Tela de Empréstimos (em construção)</h2>}
            />
            <Route
              path="/historico"
              element={<h2>Tela de Histórico (em construção)</h2>}
            />
            <Route
              path="/notificacoes"
              element={
                <Route path="/notificacoes" element={<Notificacoes />} />
              }
            />
            <Route
              path="/ajuda"
              element={<h2>Central de Ajuda (em construção)</h2>}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LayoutPrincipal />
    </BrowserRouter>
  );
}

export default App;
