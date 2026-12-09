export function paginar(registros, pagina, porPagina = 10) {
  const totalPaginas = Math.max(1, Math.ceil(registros.length / porPagina));
  const atual = Math.min(pagina, totalPaginas);
  const inicio = (atual - 1) * porPagina;
  return { atual, totalPaginas, itens: registros.slice(inicio, inicio + porPagina) };
}
