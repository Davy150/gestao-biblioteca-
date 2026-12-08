import { useState } from "react";
import { useBiblioteca } from "./contextoBiblioteca";
import "./Acervo.css";

export function Catalogo({ onSair }) {
  const { livros } = useBiblioteca();
  const [busca, setBusca] = useState("");

  const termo = busca.trim().toLocaleLowerCase("pt-BR");
  const filtrados = livros.filter((livro) =>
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
      {filtrados.length === 0 && <p>Nenhum exemplar encontrado.</p>}
      {filtrados.length > 0 && (
        <div className="acervo-tabela-card">
          <table className="acervo-tabela">
            <thead><tr><th>Título</th><th>Autor</th><th>Categoria</th><th>Disponibilidade</th></tr></thead>
            <tbody>
              {filtrados.map((livro) => (
                <tr key={livro.id}>
                  <td>{livro.titulo}</td>
                  <td>{livro.autor}</td>
                  <td>{livro.categoria}</td>
                  <td>{livro.status === "Disponível" ? "Disponível" : "Emprestado"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
