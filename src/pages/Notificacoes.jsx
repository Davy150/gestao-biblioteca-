import { useState } from "react";
import { useBiblioteca } from "./Biblioteca";
import "./Notificacoes.css";

const notificacoesPadrao = [
  {
    id: 1,
    titulo: "14 empréstimos estão em atraso",
    descricao: "Confira os prazos vencidos e entre em contato com os leitores.",
    tempo: "Há 12 minutos",
    lida: false,
  },
  {
    id: 2,
    titulo: "8 devoluções previstas para hoje",
    descricao: "Prepare-se para receber os exemplares e atualizar o acervo.",
    tempo: "Hoje, 08:00",
    lida: false,
  },
  {
    id: 3,
    titulo: "Novo usuário cadastrado",
    descricao: "Ana Beatriz Santos já pode realizar empréstimos.",
    tempo: "Ontem, 16:30",
    lida: false,
  },
  {
    id: 4,
    titulo: "Resumo semanal disponível",
    descricao: "36 devoluções e 48 empréstimos registrados na semana.",
    tempo: "16 jun, 08:00",
    lida: true,
  },
];

export function Notificacoes() {
  const biblioteca = useBiblioteca?.() || {};

  const [notificacoesLocais, setNotificacoesLocais] = useState(
    biblioteca.notificacoes && biblioteca.notificacoes.length > 0
      ? biblioteca.notificacoes
      : notificacoesPadrao,
  );

  const [abaAtiva, setAbaAtiva] = useState("Todas");

  const listaNotificacoes =
    biblioteca.notificacoes && biblioteca.notificacoes.length > 0
      ? biblioteca.notificacoes
      : notificacoesLocais;

  const naoLidasCount = listaNotificacoes.filter((n) => !n.lida).length;

  const marcarComoLida = (id) => {
    if (typeof biblioteca.marcarNotificacaoLida === "function") {
      biblioteca.marcarNotificacaoLida(id);
    }
    setNotificacoesLocais((prev) =>
      prev.map((item) => (item.id === id ? { ...item, lida: true } : item)),
    );
  };

  const marcarTodasComoLidas = () => {
    if (typeof biblioteca.marcarTodasNotificacoesLidas === "function") {
      biblioteca.marcarTodasNotificacoesLidas();
    }
    setNotificacoesLocais((prev) =>
      prev.map((item) => ({ ...item, lida: true })),
    );
  };

  const notificacoesFiltradas = listaNotificacoes.filter((item) => {
    if (abaAtiva === "NaoLidas") return !item.lida;
    return true;
  });

  return (
    <div className="notificacoes-page">
      <div className="noti-header-block">
        <h1 className="noti-title">Notificações</h1>
        <p className="noti-subtitle">
          Novidades e pendências que merecem sua atenção.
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
          Não lidas · {naoLidasCount}
        </button>
      </div>

      {/* Card principal de notificações */}
      <div className="noti-lista-card">
        {notificacoesFiltradas.length > 0 ? (
          notificacoesFiltradas.map((item) => (
            <div
              key={item.id}
              className={`noti-item ${!item.lida ? "nao-lida" : "lida"}`}
              onClick={() => !item.lida && marcarComoLida(item.id)}
              title={!item.lida ? "Clique para marcar como lida" : ""}
            >
              <strong className="noti-item-titulo">{item.titulo}</strong>
              <p className="noti-item-descricao">{item.descricao}</p>
              <span className="noti-item-tempo">{item.tempo}</span>
            </div>
          ))
        ) : (
          <div className="noti-vazia">
            Nenhuma notificação não lida no momento.
          </div>
        )}
      </div>

      {/* Botão inferior */}
      <div className="noti-footer-actions">
        <button
          type="button"
          className="btn-secundario"
          onClick={marcarTodasComoLidas}
          disabled={naoLidasCount === 0}
        >
          Marcar todas como lidas
        </button>
      </div>
    </div>
  );
}
