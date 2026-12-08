import { useEffect, useRef, useState } from "react";
import { BibliotecaContext } from "./contextoBiblioteca";
import { dadosIniciaisEmprestimos, dadosIniciaisLivros, dadosIniciaisUsuarios } from "./dadosIniciais";
import { converterDataBR, dataBR } from "./datas";

function movimentacao(id, titulo, subtitulo, tipo, data, responsavel, observacoes) {
  return { id, titulo, subtitulo, movimentacao: tipo, data, responsavel, observacoes };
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

export function BibliotecaProvider({ children, responsavel }) {
  const [dados, setDados] = useState(() => ({
    livros: dadosIniciaisLivros,
    usuarios: dadosIniciaisUsuarios,
    emprestimos: dadosIniciaisEmprestimos,
    alteracoes: [],
    lidas: {},
  }));
  const dadosAtuais = useRef(dados);
  const [erro, setErro] = useState("");
  const [dataAtual, setDataAtual] = useState(() => dataBR());

  useEffect(() => {
    const atualizarData = () => setDataAtual(dataBR());
    const intervalo = window.setInterval(atualizarData, 30_000);
    window.addEventListener("focus", atualizarData);
    return () => {
      window.clearInterval(intervalo);
      window.removeEventListener("focus", atualizarData);
    };
  }, []);

  function gravar(alterar) {
    const atualizados = alterar(dadosAtuais.current);
    if (!atualizados) {
      setErro("Confira se o registro existe e se a operação pode ser feita.");
      return false;
    }

    dadosAtuais.current = atualizados;
    setDados(atualizados);
    setErro("");
    return true;
  }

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
      if (retirada) eventos.push(movimentacao(`${item.registroId}-retirada`, item.livro, item.leitor, "Empréstimo", retirada.getTime(), item.responsavel || "—"));
      if (devolucao) eventos.push(movimentacao(`${item.registroId}-devolucao`, item.livro, item.leitor, "Devolução", devolucao.getTime(), item.responsavelDevolucao || "—", item.observacoes));
      return eventos;
    }),
  ].sort((a, b) => b.data - a.data);

  const notificacoes = montarNotificacoes(emprestimos, dados.alteracoes, hoje)
    .map((item) => ({ ...item, lida: Boolean(dados.lidas[item.id]) }));

  function salvarCadastro(colecao, item, tipo) {
    const evento = movimentacao(crypto.randomUUID(), item.titulo || item.nome, item.id, tipo, Date.now(), responsavel);
    return gravar((prev) => {
      const registros = prev[colecao];
      const removendo = tipo.endsWith("excluído");
      const editando = tipo === "Cadastro atualizado";
      const existe = registros.some((registro) => registro.id === item.id);
      if ((removendo || editando) !== existe) return null;
      if (removendo && prev.emprestimos.some((emp) => emp.situacao !== "Devolvido" &&
        (colecao === "livros" ? emp.id : emp.matricula) === item.id)) return null;

      const novaLista = removendo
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

      return { ...prev, emprestimos: [{ ...item, responsavel }, ...prev.emprestimos] };
    });
  }

  function registrarDevolucao(registroId, dataDevolucao, observacoes) {
    return gravar((prev) => {
      const indice = prev.emprestimos.findIndex((item) =>
        item.registroId === registroId && item.situacao !== "Devolvido",
      );
      if (indice === -1) return null;
      const emprestimos = [...prev.emprestimos];
      emprestimos[indice] = {
        ...emprestimos[indice], situacao: "Devolvido", dataDevolucao, observacoes,
        responsavelDevolucao: responsavel,
      };
      return { ...prev, emprestimos };
    });
  }

  function marcarNotificacoesLidas(ids) {
    const marcadas = Object.fromEntries(ids.map((id) => [id, true]));
    return gravar((prev) => ({ ...prev, lidas: { ...prev.lidas, ...marcadas } }));
  }

  return (
    <BibliotecaContext.Provider value={{
      livros, usuarios, emprestimos, historico, notificacoes,
      salvarCadastro, registrarEmprestimo, registrarDevolucao, marcarNotificacoesLidas,
    }}>
      {erro && <p role="alert">{erro}</p>}
      {children}
    </BibliotecaContext.Provider>
  );
}
