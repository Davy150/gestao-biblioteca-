import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { VisaoGeral } from './pages/VisaoGeral';
import { Acervo } from './pages/Acervo';
import { Login } from './pages/Login';
import { Usuarios } from './pages/Usuarios';
import { Emprestimos } from './pages/Emprestimos';
import { BibliotecaProvider } from './pages/Biblioteca';
import { Ajuda } from './pages/Ajuda';
import { Notificacoes } from './pages/Notificacoes';

const titulosRotas = {
  '/visao-geral': 'Visão geral',
  '/acervo': 'Acervo',
  '/usuarios': 'Usuários',
  '/emprestimos': 'Empréstimos',
  '/historico': 'Histórico',
  '/notificacoes': 'Notificações',
  '/ajuda': 'Central de ajuda',
};

function LayoutPrincipal() {
  const location = useLocation();
  const isLogin = location.pathname === '/';

  if (isLogin) {
    return (
      <Routes>
        <Route path="/" element={<Login />} />
      </Routes>
    );
  }

  const paginaAtual = titulosRotas[location.pathname] || 'Visão geral';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: '250px' }}>
        <Header paginaAtual={paginaAtual} />
        <main style={{ padding: '32px' }}>
          <Routes>
            <Route path="/visao-geral" element={<VisaoGeral />} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/emprestimos" element={<Emprestimos />} />
            <Route path="/historico" element={<h2>Tela de Histórico (em construção)</h2>} />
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