import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Ajuda.css";

const guiasRapidos = [
  {
    id: "acervo",
    titulo: "Gestão do acervo",
    descricao:
      "Cadastre novos exemplares, edite informações bibliográficas e acompanhe a disponibilidade.",
    rota: "/acervo",
    acao: "Ir para Acervo →",
  },
  {
    id: "emprestimos",
    titulo: "Empréstimos e devoluções",
    descricao:
      "Registre retiradas com prazo de 7 dias, acompanhe atrasos e dê baixa nas devoluções.",
    rota: "/emprestimos",
    acao: "Ir para Empréstimos →",
  },
  {
    id: "usuarios",
    titulo: "Cadastro de leitores",
    descricao:
      "Gerencie matrículas, dados de contato e verifique pendências antes de excluir cadastros.",
    rota: "/usuarios",
    acao: "Ir para Usuários →",
  },
];

const perguntasFrequentes = [
  {
    id: 1,
    categoria: "Empréstimos",
    pergunta: "Como registrar um novo empréstimo para um leitor?",
    resposta:
      'Acesse o menu "Empréstimos" e clique em "+ Novo empréstimo". Selecione o usuário ativo, escolha um exemplar disponível no acervo e confirme as datas de retirada e devolução prevista. O status do livro passará automaticamente para "Emprestado".',
  },
  {
    id: 2,
    categoria: "Devoluções",
    pergunta: "O que acontece quando registro a devolução de um livro?",
    resposta:
      'Ao clicar em "Registrar devolução →" na linha do empréstimo ativo ou em atraso, você confirma a data de entrega e pode adicionar observações sobre o estado do exemplar. Assim que confirmado, o livro volta a ficar "Disponível" no acervo e o registro é preservado no histórico.',
  },
  {
    id: 3,
    categoria: "Usuários",
    pergunta: "Por que o sistema bloqueia a exclusão de alguns usuários?",
    resposta:
      'Por segurança e rastreabilidade, leitores que possuem empréstimos ativos ou em atraso não podem ser excluídos. Finalize primeiro todas as devoluções pendentes na tela de "Empréstimos" e, em seguida, realize a exclusão do cadastro.',
  },
  {
    id: 4,
    categoria: "Acervo",
    pergunta: "Como identificar rapidamente quais livros estão disponíveis?",
    resposta:
      'Na tela "Acervo", utilize a aba "Disponíveis" no topo da listagem ou observe a etiqueta verde "Disponível" na coluna Status. Também é possível pesquisar pelo título, autor, código de patrimônio ou ISBN.',
  },
  {
    id: 5,
    categoria: "Histórico",
    pergunta: "Se eu excluir um livro ou usuário, o histórico é apagado?",
    resposta:
      'Não. Todas as movimentações anteriores de empréstimo, devolução e atualização de cadastro permanecem registradas na aba "Histórico" para garantir a auditoria completa da biblioteca.',
  },
];

export function Ajuda() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState("");
  const [abertoId, setAbertoId] = useState(1);

  const togglePergunta = (id) => {
    setAbertoId((prev) => (prev === id ? null : id));
  };

  const perguntasFiltradas = perguntasFrequentes.filter((item) => {
    const termo = busca.toLowerCase();
    return (
      item.pergunta.toLowerCase().includes(termo) ||
      item.resposta.toLowerCase().includes(termo) ||
      item.categoria.toLowerCase().includes(termo)
    );
  });

  return (
    <div className="ajuda-page">
      <div className="ajuda-header-block">
        <h1 className="ajuda-title">Central de ajuda</h1>
        <p className="ajuda-subtitle">
          Guias rápidos, perguntas frequentes e suporte para o dia a dia da
          biblioteca.
        </p>
      </div>

      {/* Barra de Busca */}
      <div className="ajuda-busca-box">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Buscar dúvida por palavra-chave (ex: devolução, exclusão, ISBN)"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Cards de Guias Rápidos */}
      <div className="ajuda-guias-grid">
        {guiasRapidos.map((guia) => (
          <div key={guia.id} className="ajuda-guia-card">
            <div>
              <h2 className="guia-titulo">{guia.titulo}</h2>
              <p className="guia-descricao">{guia.descricao}</p>
            </div>
            <button
              type="button"
              className="btn-acao-link"
              onClick={() => navigate(guia.rota)}
            >
              {guia.acao}
            </button>
          </div>
        ))}
      </div>

      {/* Perguntas Frequentes */}
      <div className="ajuda-faq-card">
        <h2 className="faq-secao-titulo">Perguntas frequentes</h2>
        <p className="faq-secao-sub">
          Clique sobre uma pergunta para ver as orientações detalhadas.
        </p>

        <div className="faq-lista">
          {perguntasFiltradas.length > 0 ? (
            perguntasFiltradas.map((item) => {
              const estaAberto = abertoId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${estaAberto ? "aberto" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-pergunta-btn"
                    aria-expanded={estaAberto}
                    onClick={() => togglePergunta(item.id)}
                  >
                    <div className="faq-pergunta-esq">
                      <span className="faq-tag">{item.categoria}</span>
                      <strong>{item.pergunta}</strong>
                    </div>
                    <span className="faq-seta">{estaAberto ? "−" : "+"}</span>
                  </button>

                  {estaAberto && (
                    <p className="faq-resposta">{item.resposta}</p>
                  )}
                </div>
              );
            })
          ) : (
            <div className="faq-vazio">
              Nenhum tópico encontrado para "{busca}".
            </div>
          )}
        </div>
      </div>

      {/* Banner de Suporte */}
      <div className="ajuda-suporte-banner">
        <div>
          <strong>Ainda precisa de ajuda?</strong>
          <span>
            Entre em contato com o suporte técnico da Biblioteca Central pelo
            e-mail <b>suporte@bibliotech.edu.br</b> ou ramal <b>4022</b>.
          </span>
        </div>

        <button
          type="button"
          className="btn-primario"
          onClick={() => navigate("/visao-geral")}
        >
          Voltar à Visão geral
        </button>
      </div>
    </div>
  );
}
