import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "./Acervo.css";

export function Catalogo({ onSair }) {
  const [livros, setLivros] = useState(null);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    let ativo = true;
    supabase.rpc("biblioteca_catalogo").then(({ data, error }) => {
      if (!ativo) return;
      if (error) setErro("Não foi possível carregar o acervo. Recarregue a página.");
      else setLivros(data);
    });
    return () => { ativo = false; };
  }, []);

  const termo = busca.trim().toLocaleLowerCase("pt-BR");
  const filtrados = livros?.filter((livro) =>
    [livro.titulo, livro.autor, livro.categoria].some((campo) => campo?.toLocaleLowerCase("pt-BR").includes(termo)),
  );

  return (
    <main className="acervo-page catalogo-publico">
      <div className="acervo-header-block">
        <h1 className="acervo-title">Acervo da biblioteca</h1>
        <button type="button" className="btn-secundario" onClick={onSair}>Sair da conta</button>
      </div>
      <label className="campo-grupo">
        Buscar por título, autor ou categoria
        <input value={busca} onChange={(evento) => setBusca(evento.target.value)} />
      </label>
      {erro && <p role="alert">{erro}</p>}
      {!livros && !erro && <p role="status">Carregando acervo…</p>}
      {filtrados?.length === 0 && <p>Nenhum exemplar encontrado.</p>}
      {filtrados?.length > 0 && (
        <div className="acervo-tabela-card">
          <table className="acervo-tabela">
            <thead><tr><th>Título</th><th>Autor</th><th>Categoria</th><th>Disponibilidade</th></tr></thead>
            <tbody>
              {filtrados.map((livro) => (
                <tr key={livro.id}>
                  <td>{livro.titulo}</td>
                  <td>{livro.autor}</td>
                  <td>{livro.categoria}</td>
                  <td>{livro.disponivel ? "Disponível" : "Emprestado"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
