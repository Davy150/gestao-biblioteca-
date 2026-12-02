import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Ajuda.css';

const perguntasFrequentes = [
  {
    id: 1,
    categoria: 'Empréstimos',
    pergunta: 'Qual é o prazo padrão de empréstimo e o limite por leitor?',
    resposta:
      'Cada leitor ativo pode retirar até 3 exemplares simultaneamente, com prazo padrão de 7 dias corridos (ajustável no momento do registro).',
  },
  {
    id: 2,
    categoria: 'Empréstimos',
    pergunta: 'O que acontece quando um empréstimo entra em atraso?',
    resposta:
      'O exemplar permanece marcado como indisponível no acervo e aparece na aba "Atrasados" até que a devolução seja registrada. O histórico é preservado integralmente.',
  },
  {
    id: 3,
    categoria: 'Acervo',
    pergunta: 'Como cadastrar ou editar um exemplar no acervo?',
    resposta:
      'Acesse a aba "Acervo" no menu lateral e clique em "+ Novo livro". Para editar ou dar baixa, clique sobre qualquer linha da tabela para abrir os detalhes do exemplar.',
  },
  {
    id: 4,
    categoria: 'Usuários',
    pergunta: 'Posso excluir um leitor que possui livros emprestados?',
    resposta:
      'Não. Por segurança, o sistema bloqueia a exclusão de cadastros com empréstimos ativos ou em atraso até que todos os exemplares sejam devolvidos.',
  },
];

export function Ajuda() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');
  const [abertoId, setAbertoId] = useState(1);

  const faqFiltrado = perguntasFrequentes.filter(
    (item) =>
      item.pergunta.toLowerCase().includes(busca.toLowerCase()) ||
      item.resposta.toLowerCase().includes(busca.toLowerCase()) ||
      item.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="ajuda-page">
      <div className="ajuda-topo">
        <div>
          <h1 className="ajuda-title">Central de ajuda</h1>
          <p className="ajuda-subtitle">
            Guias rápidos, regras da biblioteca e suporte para a equipe.
          </p>
        </div>
      </div>

      {/* Barra de busca */}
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
          placeholder="Buscar dúvida por palavra-chave (ex: prazo, atraso, devolução)..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Atalhos rápidos */}
      <div className="ajuda-atalhos-grid">
        <div className="atalho-card" onClick={() => navigate('/emprestimos')}>
          <strong>Registrar empréstimo ou devolução</strong>
          <p>Gerencie retiradas, prazos e baixas de exemplares.</p>
          <span>Ir para Empréstimos →</span>
        </div>

        <div className="atalho-card" onClick={() => navigate('/acervo')}>
          <strong>Consultar e cadastrar obras</strong>
          <p>Atualize localização, ISBN e disponibilidade do catálogo.</p>
          <span>Ir para Acervo →</span>
        </div>

        <div className="atalho-card" onClick={() => navigate('/usuarios')}>
          <strong>Gerenciar leitores</strong>
          <p>Cadastre novos usuários e acompanhe pendências.</p>
          <span>Ir para Usuários →</span>
        </div>
      </div>

      {/* Perguntas Frequentes (FAQ) */}
      <div className="ajuda-faq-card">
        <h2 className="faq-section-title">Perguntas frequentes</h2>

        {faqFiltrado.length === 0 ? (
          <p className="faq-vazio">Nenhuma dúvida encontrada para "{busca}".</p>
        ) : (
          <div className="faq-lista">
            {faqFiltrado.map((item) => {
              const aberto = abertoId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${aberto ? 'aberto' : ''}`}
                  onClick={() => setAbertoId(aberto ? null : item.id)}
                >
                  <div className="faq-pergunta-row">
                    <div>
                      <span className="faq-tag">{item.categoria}</span>
                      <h3>{item.pergunta}</h3>
                    </div>
                    <span className="faq-seta">{aberto ? '−' : '+'}</span>
                  </div>
                  {aberto && <p className="faq-resposta">{item.resposta}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Rodapé de suporte */}
      <div className="ajuda-suporte-banner">
        <div>
          <strong>Precisa de suporte técnico ou administrativo?</strong>
          <p>Equipe BiblioTech · Atendimento interno de segunda a sexta, das 8h às 18h.</p>
        </div>
        <span className="suporte-email">suporte@bibliotech.edu.br</span>
      </div>
    </div>
  );
}