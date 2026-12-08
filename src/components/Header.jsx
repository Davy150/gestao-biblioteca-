import './Header.css';

export function Header({ paginaAtual = 'Administração', responsavel }) {
  return (
    <header className="header">
      <div className="breadcrumb">
        <span className="breadcrumb-root">Biblioteca Central</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{paginaAtual}</span>
      </div>

      <div className="header-right">
        <div className="user-info">
          <span className="user-name">{responsavel}</span>
          <span className="user-role">Administrador</span>
        </div>
      </div>
    </header>
  );
}