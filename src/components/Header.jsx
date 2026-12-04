import './Header.css';

export function Header({ paginaAtual = 'Visão geral' }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span className="breadcrumb-root">Biblioteca Central</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{paginaAtual}</span>
      </div>

      <div className="topbar-right">
        <div className="user-profile">
          <span className="user-name">Helena Martins</span>
          <span className="user-role">Bibliotecária</span>
        </div>
      </div>
    </header>
  );
}