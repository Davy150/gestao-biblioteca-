const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function converterDataBR(valor = "") {
  const numerica = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
  const abreviada = /^(\d{1,2}) ([a-z]{3}) (\d{4})$/i.exec(valor);
  const partes = numerica || abreviada;
  if (!partes) return null;

  const [, dia, mes, ano] = partes;
  const indiceMes = numerica ? Number(mes) - 1 : meses.indexOf(mes.toLowerCase());
  const data = new Date(Number(ano), indiceMes, Number(dia));
  return data.getFullYear() === Number(ano) &&
    data.getMonth() === indiceMes &&
    data.getDate() === Number(dia) ? data : null;
}

export function adicionarDias(data, dias) {
  const resultado = new Date(data);
  resultado.setDate(resultado.getDate() + dias);
  return resultado;
}

export function dataBR(data = new Date()) {
  return data.toLocaleDateString("pt-BR");
}
