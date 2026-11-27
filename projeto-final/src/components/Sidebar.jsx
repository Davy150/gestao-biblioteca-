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
          <a href="#" className="nav-item active">
            <span>Visão geral</span>
          </a>
          <a href="#" className="nav-item">
            <span>Acervo</span>
          </a>
          <a href="#" className="nav-item">
            <span>Usuários</span>
          </a>
          <a href="#" className="nav-item">
            <span>Empréstimos</span>
          </a>
          <a href="#" className="nav-item">
            <span>Histórico</span>
          </a>
          <a href="#" className="nav-item">
            <span>Notificações</span>
            <span className="badge">3</span>
          </a>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <a href="#" className="nav-item">
          <span>Central de ajuda</span>
        </a>
        <a href="#" className="nav-item">
          <span>Sair da conta</span>
        </a>
        <p className="version">BiblioTech © 2025 · v1.0</p>
      </div>
    </aside>
  );
}