import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";
import { useBiblioteca } from "./contextoBiblioteca";
import "./Usuarios.css";

export function Contas() {
  const { usuarios } = useBiblioteca();
  const [contas, setContas] = useState(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;
    supabase.rpc("biblioteca_contas").then(({ data, error }) => {
      if (!ativo) return;
      if (error) setErro("Não foi possível carregar as contas. Recarregue a página.");
      else setContas(data);
    });
    return () => { ativo = false; };
  }, []);

  return (
    <div className="usuarios-page">
      <h1 className="usr-title">Contas confirmadas</h1>
      <p className="usr-subtitle">Crie o cadastro da biblioteca para registrar empréstimos para um leitor.</p>
      {erro && <p role="alert">{erro}</p>}
      {!contas && !erro && <p role="status">Carregando contas…</p>}
      {contas?.length === 0 && <p>Nenhuma conta confirmou o e-mail.</p>}
      {contas?.length > 0 && (
        <div className="usr-tabela-card">
          <table className="usr-tabela">
            <thead><tr><th>Nome</th><th>E-mail</th><th>Cadastro da biblioteca</th></tr></thead>
            <tbody>
              {contas.map((conta) => {
                const cadastrado = usuarios.find((usuario) => usuario.email?.toLowerCase() === conta.email.toLowerCase());
                return (
                  <tr key={conta.id}>
                    <td>{conta.nome || "—"}</td>
                    <td>{conta.email}</td>
                    <td>{cadastrado ? cadastrado.id : (
                      <Link to="/usuarios" state={{ conta: { nome: conta.nome, email: conta.email } }}>
                        Cadastrar leitor
                      </Link>
                    )}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
