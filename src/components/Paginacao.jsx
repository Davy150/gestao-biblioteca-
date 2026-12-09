export function Paginacao({ atual, totalPaginas, onChange }) {
  return (
    <nav className="paginacao-simples" aria-label="Paginação">
      <button type="button" aria-label="Página anterior" disabled={atual <= 1} onClick={() => onChange(atual - 1)}>‹</button>
      <span aria-live="polite">{atual} de {totalPaginas}</span>
      <button type="button" aria-label="Próxima página" disabled={atual >= totalPaginas} onClick={() => onChange(atual + 1)}>›</button>
    </nav>
  );
}
