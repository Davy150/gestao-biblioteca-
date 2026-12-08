import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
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

const titulos = {
  "/admin": "Administração",
  "/visao-geral": "Administração",
  "/acervo": "Acervo",
  "/usuarios": "Usuários",
  "/emprestimos": "Empréstimos",
  "/historico": "Histórico",
  "/notificacoes": "Notificações",
  "/ajuda": "Central de ajuda",
};

function Administracao({ onSair }) {
  const { pathname } = useLocation();

  return (
    <div className="admin-layout">
      <Sidebar onSair={onSair} />
      <div className="admin-conteudo">
        <Header paginaAtual={titulos[pathname]} responsavel="Equipe da biblioteca" />
        <main className="admin-pagina">
          <Routes>
            <Route path="/admin" element={<VisaoGeral />} />
            <Route path="/visao-geral" element={<Navigate to="/admin" replace />} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/emprestimos" element={<Emprestimos />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/notificacoes" element={<Notificacoes />} />
            <Route path="/ajuda" element={<Ajuda />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function Demonstracao() {
  const [perfil, setPerfil] = useState(null);
  const { pathname } = useLocation();

  if (!perfil) return pathname === "/" ? <Login onEntrar={setPerfil} /> : <Navigate to="/" replace />;
  if (perfil === "leitor") {
    return pathname === "/catalogo"
      ? <Catalogo onSair={() => setPerfil(null)} />
      : <Navigate to="/catalogo" replace />;
  }
  if (pathname === "/") return <Navigate to="/admin" replace />;

  return <Administracao onSair={() => setPerfil(null)} />;
}

export default function App() {
  return (
    <BibliotecaProvider responsavel="Equipe da biblioteca">
      <BrowserRouter><Demonstracao /></BrowserRouter>
    </BibliotecaProvider>
  );
}
