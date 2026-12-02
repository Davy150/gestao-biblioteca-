import { useState } from 'react';
import './Notificacoes.css';

const notificacoesIniciais = [
  {
    id: 1,
    titulo: '14 empréstimos estão em atraso',
    descricao: 'Confira os prazos vencidos e entre em contato com os leitores.',
    horario: 'Há 12 minutos',
    lida: false,
  },
  {
    id: 2,
    titulo: '8 devoluções previstas para hoje',
    descricao: 'Prepare-se para receber os exemplares e atualizar o acervo.',
    horario: 'Hoje, 08:00',
    lida: false,
  },
  {
    id: 3,
    titulo: 'Novo usuário cadastrado',
    descricao: 'Ana Beatriz Santos já pode realizar empréstimos.',
    horario: 'Ontem, 16:30',
    lida: false,
  },
  {
    id: 4,
    titulo: 'Resumo semanal disponível',
    descricao: '36 devoluções e 48 empréstimos registrados na semana.',
    horario: '16 jun, 08:00',
    lida: true,
  },
];

export function Notificacoes() {
  const [notificacoes, setNotificacoes] = useState(notificacoesIniciais);
  const [abaAtiva, setAbaAtiva] = useState('todas');

  const naoLidas = notificacoes.filter((n) => !n.lida).length;

  const notificacoesVisiveis =
    abaAtiva === 'nao-lidas'
      ? notificacoes.filter((n) => !n.lida)
      : notificacoes;

  const marcarComoLida = (id) => {
    setNotificacoes((lista) =>
      lista.map((n) => (n.id === id ? { ...n, lida: true } : n))
    );
  };

  const marcarTodasComoLidas = () => {
    setNotificacoes((lista) => lista.map((n) => ({ ...n, lida: true })));
  };

  return (
    <div className="notif-page">
      {/* Cabeçalho */}
      <div>
        <h1 className="notif-title">Notificações</h1>
        <p className="notif-subtitle">
          Novidades e pendências que merecem sua atenção.
        </p>
      </div>

      {/* Abas */}
      <div className="notif-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={abaAtiva === 'todas'}
          className={`notif-tab ${abaAtiva === 'todas' ? 'active' : ''}`}
          onClick={() => setAbaAtiva('todas')}
        >
          Todas
        </button>
        <button
          role="tab"
          aria-selected={abaAtiva === 'nao-lidas'}
          className={`notif-tab ${abaAtiva === 'nao-lidas' ? 'active' : ''}`}
          onClick={() => setAbaAtiva('nao-lidas')}
        >
          Não lidas · {naoLidas}
        </button>
      </div>

      {/* Lista */}
      <div className="notif-card">
        {notificacoesVisiveis.length === 0 ? (
          <div className="notif-vazio">
            Você está em dia. Não há notificações não lidas.
          </div>
        ) : (
          <ul className="notif-lista">
            {notificacoesVisiveis.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  className={`notif-item ${n.lida ? 'lida' : 'nao-lida'}`}
                  onClick={() => marcarComoLida(n.id)}
                >
                  <span className="notif-item-titulo">{n.titulo}</span>
                  <span className="notif-item-descricao">{n.descricao}</span>
                  <span className="notif-item-horario">{n.horario}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <button
          type="button"
          className="notif-btn-marcar"
          onClick={marcarTodasComoLidas}
          disabled={naoLidas === 0}
        >
          Marcar todas como lidas
        </button>
      </div>
    </div>
  );
}
