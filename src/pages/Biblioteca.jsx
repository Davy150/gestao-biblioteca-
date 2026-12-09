import { useEffect, useRef, useState } from "react";
import { BibliotecaContext } from "./contextoBiblioteca";
import { dadosIniciaisEmprestimos, dadosIniciaisLivros, dadosIniciaisUsuarios } from "./dadosIniciais";
import { converterDataBR, dataBR } from "./datas";

const chave = "bibliotech_biblioteca";

function lerDados(chaveStorage) {
  try {
    return JSON.parse(localStorage.getItem(chaveStorage));
  } catch {
    return null;
  }
}

function carregarBiblioteca() {
  const salva = lerDados(chave);
  if (Array.isArray(salva?.livros) && Array.isArray(salva.usuarios) && Array.isArray(salva.emprestimos)) {
    return { ...salva, alteracoes: salva.alteracoes || [], lidas: salva.lidas || {} };
  }

  const livrosLegados = lerDados("bibliotech_livros");
  const emprestimosLegados = lerDados("bibliotech_emprestimos");
  const livros = Array.isArray(livrosLegados) ? livrosLegados : dadosIniciaisLivros;
  const emprestimos = (Array.isArray(emprestimosLegados) ? emprestimosLegados : dadosIniciaisEmprestimos)
    .map((item, indice) => ({
      ...item,
      registroId: item.registroId || `legado-${indice}`,
      matricula: item.leitor === "Rafael Almeida" && item.matricula === "USR-0031"
        ? "USR-0027"
        : item.matricula,
    }));

  // Recupera empréstimos antigos que só estavam registrados no exemplar.
  for (const livro of livros) {
    const atual = livro.emprestimoAtual;
    if (!atual || livro.status === "Disponível" || emprestimos.some((item) => item.id === livro.id)) continue;
    const matricula = dadosIniciaisUsuarios.find((usuario) => usuario.nome === atual.leitor)?.id || "USR-0065";
    emprestimos.push({
      registroId: `legado-exemplar-${livro.id}`,
      id: livro.id,
      livro: livro.titulo,
      autor: livro.autor,
      leitor: atual.leitor,
      matricula,
      retirada: atual.retirada,
      devolucaoPrevista: atual.devolucao,
      situacao: "Emprestado",
    });
  }

  const usuarios = [...dadosIniciaisUsuarios];
  const acervo = [...livros];
  for (const item of emprestimos) {
    if (!Array.isArray(livrosLegados) && !acervo.some((livro) => livro.id === item.id)) {
      acervo.push({ id: item.id, titulo: item.livro, autor: item.autor, categoria: "Literatura" });
    }
    if (!usuarios.some((usuario) => usuario.id === item.matricula)) {
      usuarios.push({ id: item.matricula, nome: item.leitor, perfil: "Leitor", situacao: "Ativo" });
    }
  }

  return { livros: acervo, emprestimos, usuarios, alteracoes: [], lidas: {} };
}

function movimentacao(id, titulo, subtitulo, tipo, data, observacoes) {
  return { id, titulo, subtitulo, movimentacao: tipo, data, responsavel: "Helena Martins", observacoes };
}

function montarNotificacoes(emprestimos, alteracoes, hoje) {
  const avisos = emprestimos.filter((item) => item.situacao !== "Devolvido").flatMap((item) => {
    const vencimento = converterDataBR(item.devolucaoPrevista);
    if (!vencimento || vencimento > hoje) return [];
    const atrasado = vencimento < hoje;
    return [{
      id: `${atrasado ? "atraso" : "vence-hoje"}-${item.registroId}-${item.devolucaoPrevista}`,
      titulo: atrasado ? "Empréstimo em atraso" : "Devolução prevista para hoje",
      descricao: `${item.livro} · ${item.leitor}`,
      tempo: `Prazo: ${item.devolucaoPrevista}`,
    }];
  });

  const cadastros = alteracoes.filter((item) => item.movimentacao === "Usuário cadastrado").map((item) => ({
    id: item.id,
    titulo: "Novo usuário cadastrado",
    descricao: `${item.titulo} · ${item.subtitulo}`,
    tempo: dataBR(new Date(item.data)),
  }));

  return [...avisos, ...cadastros];
}

export function BibliotecaProvider({ children }) {
  const [dados, setDados] = useState(carregarBiblioteca);
  const dadosAtuais = useRef(dados);
  const [erro, setErro] = useState("");
  const [dataAtual, setDataAtual] = useState(() => dataBR());

  function gravar(alterar) {
    const atualizados = alterar(dadosAtuais.current);
    if (!atualizados) {
      setErro("O registro mudou ou a operação não é permitida. Confira os dados e tente novamente.");
      return false;
    }
    try {
      localStorage.setItem(chave, JSON.stringify(atualizados));
    } catch {
      setErro("O navegador não conseguiu salvar os dados da biblioteca.");
      return false;
    }
    dadosAtuais.current = atualizados;
    setDados(atualizados);
    setErro("");
    return true;
  }

  useEffect(() => {
    const atualizarData = () => setDataAtual(dataBR());
    const intervalo = window.setInterval(atualizarData, 30_000);
    window.addEventListener("focus", atualizarData);
    return () => {
      window.clearInterval(intervalo);
      window.removeEventListener("focus", atualizarData);
    };
  }, []);

  const hoje = converterDataBR(dataAtual);
  const emprestimos = dados.emprestimos.map((item) => {
    if (item.situacao === "Devolvido") return item;
    const prazo = converterDataBR(item.devolucaoPrevista);
    return { ...item, situacao: prazo && prazo < hoje ? "Em atraso" : "Emprestado" };
  });
  const ativos = emprestimos.filter((item) => item.situacao !== "Devolvido");

  const livros = dados.livros.map((livro) => {
    const emprestimo = ativos.find((item) => item.id === livro.id);
    return {
      ...livro,
      status: !emprestimo ? "Disponível" : emprestimo.situacao === "Em atraso" ? "Atrasado" : "Emprestado",
    };
  });

  const usuarios = dados.usuarios.map((usuario) => {
    const vinculados = ativos.filter((item) => item.matricula === usuario.id);
    const atrasados = vinculados.filter((item) => item.situacao === "Em atraso").length;
    const emDia = vinculados.length - atrasados;
    const partes = [];
    if (emDia) partes.push(emDia === 1 ? "1 ativo" : `${emDia} ativos`);
    if (atrasados) partes.push(`${atrasados} em atraso`);
    return { ...usuario, emprestimosAtivos: vinculados.length, emprestimosTexto: partes.join(" · ") || "Nenhum" };
  });

  const historico = [
    ...dados.alteracoes,
    ...emprestimos.flatMap((item) => {
      const eventos = [];
      const retirada = converterDataBR(item.retirada);
      const devolucao = converterDataBR(item.dataDevolucao);
      if (retirada) eventos.push(movimentacao(`${item.registroId}-retirada`, item.livro, item.leitor, "Empréstimo", retirada.getTime()));
      if (devolucao) eventos.push(movimentacao(`${item.registroId}-devolucao`, item.livro, item.leitor, "Devolução", devolucao.getTime(), item.observacoes));
      return eventos;
    }),
  ].sort((a, b) => b.data - a.data || Number(b.movimentacao === "Devolução") - Number(a.movimentacao === "Devolução"));

  const notificacoes = montarNotificacoes(emprestimos, dados.alteracoes, hoje)
    .map((item) => ({ ...item, lida: Boolean(dados.lidas[item.id]) }));

  function salvarCadastro(colecao, item, tipo) {
    const evento = movimentacao(crypto.randomUUID(), item.titulo || item.nome, item.id, tipo, Date.now());
    return gravar((prev) => {
      const registros = prev[colecao];
      const excluindo = tipo.endsWith("excluído");
      const editando = tipo === "Cadastro atualizado";
      const existe = registros.some((registro) => registro.id.toUpperCase() === item.id.toUpperCase());
      if (existe !== (excluindo || editando)) return null;
      const vinculados = prev.emprestimos.filter((emp) => (colecao === "livros" ? emp.id : emp.matricula) === item.id);
      if ((!existe && vinculados.length) || (excluindo && vinculados.some((emp) => emp.situacao !== "Devolvido"))) return null;

      const novaLista = excluindo
        ? registros.filter((registro) => registro.id !== item.id)
        : editando
          ? registros.map((registro) => registro.id === item.id ? item : registro)
          : [item, ...registros];
      return { ...prev, [colecao]: novaLista, alteracoes: [evento, ...prev.alteracoes] };
    });
  }

  function registrarEmprestimo(item) {
    return gravar((prev) => {
      const abertos = prev.emprestimos.filter((emp) => emp.situacao !== "Devolvido");
      if (abertos.some((emp) => emp.id === item.id) ||
          abertos.filter((emp) => emp.matricula === item.matricula).length >= 3 ||
          !prev.livros.some((livro) => livro.id === item.id) ||
          !prev.usuarios.some((usuario) => usuario.id === item.matricula && usuario.situacao === "Ativo")) return null;

      return { ...prev, emprestimos: [item, ...prev.emprestimos] };
    });
  }

  function registrarDevolucao(registroId, dataDevolucao, observacoes) {
    return gravar((prev) => {
      const indice = prev.emprestimos.findIndex((item) => item.registroId === registroId && item.situacao !== "Devolvido");
      if (indice < 0) return null;
      const emprestimos = [...prev.emprestimos];
      emprestimos[indice] = { ...emprestimos[indice], situacao: "Devolvido", dataDevolucao, observacoes };
      return { ...prev, emprestimos };
    });
  }

  function marcarNotificacoesLidas(ids) {
    const marcadas = Object.fromEntries(ids.map((id) => [id, true]));
    gravar((prev) => ({ ...prev, lidas: { ...prev.lidas, ...marcadas } }));
  }

  return (
    <BibliotecaContext.Provider value={{
      livros, usuarios, emprestimos, historico, notificacoes, dataAtual, erro,
      salvarCadastro, registrarEmprestimo, registrarDevolucao, marcarNotificacoesLidas,
    }}>
      {children}
    </BibliotecaContext.Provider>
  );
}
