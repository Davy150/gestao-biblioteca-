import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { VisaoGeral } from "./pages/VisaoGeral";
import { Acervo } from "./pages/Acervo";
import { Login } from "./pages/Login";
import { Usuarios } from "./pages/Usuarios";
import { Emprestimos } from "./pages/Emprestimos";
import { Historico } from "./pages/Historico";
import { Notificacoes } from "./pages/Notificacoes";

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

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f6f3ec",
      }}
    >
      <Sidebar />
      <div style={{ flex: 1, marginLeft: "250px" }}>
        <main style={{ padding: "28px 32px" }}>
          <Routes>
            <Route path="/visao-geral" element={<VisaoGeral />} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/emprestimos" element={<Emprestimos />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/notificacoes" element={<Notificacoes />} />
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
