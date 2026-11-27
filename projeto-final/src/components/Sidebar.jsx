import { NavLink } from 'react-router-dom';
import './Sidebar.css';

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="brand">
          <div className="brand-icon">B</div>
          <span className="brand-name">BiblioTech</span>
        </div>

        <div className="library-info">
          <span className="library-tag">BIBLIOTECA CENTRAL</span>
          <p className="library-subtitle">Gestão do acervo</p>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/visao-geral" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Visão geral</span>
          </NavLink>
          <NavLink to="/acervo" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Acervo</span>
          </NavLink>
          <NavLink to="/usuarios" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Usuários</span>
          </NavLink>
          <NavLink to="/emprestimos" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Empréstimos</span>
          </NavLink>
          <NavLink to="/historico" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Histórico</span>
          </NavLink>
          <NavLink to="/notificacoes" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <span>Notificações</span>
            <span className="badge">3</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <NavLink to="/ajuda" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span>Central de ajuda</span>
        </NavLink>
        <NavLink to="/" className="nav-item">
          <span>Sair da conta</span>
        </NavLink>
        <p className="version">BiblioTech © 2025 · v1.0</p>
      </div>
    </aside>
  );
}