export function mascaraCPF(valor) {
  return valor
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function mascaraTelefone(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);
  if (numeros.length <= 2) return numeros;
  const ddd = numeros.slice(0, 2);
  const telefone = numeros.slice(2);
  const prefixo = telefone.length === 9 ? 5 : 4;
  const final = telefone.length > prefixo ? `-${telefone.slice(prefixo)}` : "";
  return `(${ddd}) ${telefone.slice(0, prefixo)}${final}`;
}

export function mascaraData(valor) {
  return valor
    .replace(/\D/g, '')
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2');
}