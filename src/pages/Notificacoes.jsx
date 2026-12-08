import { useState } from "react";
import { useBiblioteca } from "./contextoBiblioteca";
import "./Notificacoes.css";

export function Notificacoes() {
  const { notificacoes, marcarNotificacoesLidas } = useBiblioteca();
  const [abaAtiva, setAbaAtiva] = useState("Todas");
  const naoLidas = notificacoes.filter((item) => !item.lida);
  const notificacoesFiltradas = abaAtiva === "NaoLidas" ? naoLidas : notificacoes;

  return (
    <div className="notificacoes-page">
      <div className="noti-header-block">
        <h1 className="noti-title">Notificações</h1>
        <p className="noti-subtitle">
          Consulte os prazos de devolução e os novos cadastros.
        </p>
      </div>

      {/* Abas */}
      <div className="noti-abas">
        <button
          type="button"
          className={`noti-aba-btn ${abaAtiva === "Todas" ? "active" : ""}`}
          onClick={() => setAbaAtiva("Todas")}
        >
          Todas
        </button>

        <button
          type="button"
          className={`noti-aba-btn ${abaAtiva === "NaoLidas" ? "active" : ""}`}
          onClick={() => setAbaAtiva("NaoLidas")}
        >
          Não lidas · {naoLidas.length}
        </button>
      </div>

      {/* Card principal de notificações */}
      <div className="noti-lista-card">
        {notificacoesFiltradas.length > 0 ? (
          notificacoesFiltradas.map((item) => (
            <div
              key={item.id}
              className={`noti-item ${!item.lida ? "nao-lida" : "lida"}`}
              role={!item.lida ? "button" : undefined}
              tabIndex={!item.lida ? 0 : undefined}
              onClick={!item.lida ? () => marcarNotificacoesLidas([item.id]) : undefined}
              onKeyDown={!item.lida ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  marcarNotificacoesLidas([item.id]);
                }
              } : undefined}
              title={!item.lida ? "Clique para marcar como lida" : ""}
            >
              <strong className="noti-item-titulo">{item.titulo}</strong>
              <p className="noti-item-descricao">{item.descricao}</p>
              <span className="noti-item-tempo">{item.tempo}</span>
            </div>
          ))
        ) : (
          <div className="noti-vazia">
            {abaAtiva === "NaoLidas" ? "Nenhuma notificação não lida no momento." : "Nenhuma notificação no momento."}
          </div>
        )}
      </div>

      {/* Botão inferior */}
      <div className="noti-footer-actions">
        <button
          type="button"
          className="btn-secundario"
          onClick={() => marcarNotificacoesLidas(naoLidas.map((item) => item.id))}
          disabled={naoLidas.length === 0}
        >
          Marcar todas como lidas
        </button>
      </div>
    </div>
  );
}
