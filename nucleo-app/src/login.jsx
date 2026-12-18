import { useState } from "react";
import { supabase } from "./supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

   async function entrar(e) {
    e.preventDefault();
    setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) setErro("E-mail ou senha incorretos");
  }

  async function esqueciSenha() {
    if (!email) return setErro("Digite seu e-mail primeiro");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    alert(error ? "Erro: " + error.message : "Enviamos um link para seu e-mail.");
  }

  return (
    <form onSubmit={entrar} style={{ maxWidth: 320, margin: "100px auto", display: "flex", flexDirection: "column", gap: 10 }}>
      <h2 style={{ color: "#0d3b8e", textAlign: "center" }}>🔒 Núcleo</h2>
      <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10 }} />
      <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ padding: 10 }} />
      <button style={{ padding: 10, background: "#ffc107", border: "none", fontWeight: "bold", cursor: "pointer" }}>
        Entrar
      </button>
      {erro && <p style={{ color: "red" }}>{erro}</p>}
      <button type="button" onClick={esqueciSenha}
        style={{ background: "none", border: "none", color: "#0d3b8e", cursor: "pointer" }}>
        Esqueci minha senha
      </button>
    </form>
  );
}
