import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useBiblioteca } from "../pages/contextoBiblioteca";
import "./Sidebar.css";

export function Sidebar({ onSair }) {
  const [aberto, setAberto] = useState(false);
  const { notificacoes } = useBiblioteca();
  const naoLidas = notificacoes.filter((item) => !item.lida).length;
  return (
    <aside className={aberto ? "sidebar sidebar-aberta" : "sidebar"}>
      <button type="button" className="sidebar-toggle" aria-expanded={aberto}
        aria-controls="menu-principal menu-conta" onClick={() => setAberto(!aberto)}>
        {aberto ? "Fechar menu" : "Menu da biblioteca"}
      </button>
      <div className="sidebar-top" id="menu-principal">
        <div className="brand">
          <div className="brand-icon">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <span className="brand-name">BiblioTech</span>
        </div>

        <div className="library-info">
          <span className="library-tag">BIBLIOTECA CENTRAL</span>
          <p className="library-subtitle">Gestão do acervo</p>
        </div>

        <nav className="sidebar-nav" aria-label="Administração" onClick={(evento) => {
          if (evento.target.closest("a")) setAberto(false);
        }}>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Administração</span>
          </NavLink>

          <NavLink
            to="/acervo"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>Acervo</span>
          </NavLink>

          <NavLink
            to="/usuarios"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Usuários</span>
          </NavLink>

          <NavLink to="/contas" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            Contas confirmadas
          </NavLink>

          <NavLink
            to="/emprestimos"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
            </svg>
            <span>Empréstimos</span>
          </NavLink>

          <NavLink
            to="/historico"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Histórico</span>
          </NavLink>

          <NavLink
            to="/notificacoes"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span>Notificações</span>
            {naoLidas > 0 && <span className="badge">{naoLidas}</span>}
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom" id="menu-conta">
        <NavLink
          to="/ajuda"
          onClick={() => setAberto(false)}
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Central de ajuda</span>
        </NavLink>

        <NavLink to="/" className="nav-item" onClick={(evento) => { evento.preventDefault(); onSair(); }}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sair da conta</span>
        </NavLink>

        <p className="version">BiblioTech © 2025 · v1.0</p>
      </div>
    </aside>
  );
}
