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

  return (
    <form onSubmit={entrar} style={{ maxWidth: 320, margin: "100px auto", display: "flex", flexDirection: "column", gap: 10 }}>
      <h2 style={{ color: "#0d3b8e", textAlign: "center" }}>🔒 Núcleo</h2>
      <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10 }} />
      <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ padding: 10 }} />
      <button style={{ padding: 10, background: "#ffc107", border: "none", fontWeight: "bold", borderRadius: 8 }}>Entrar</button>
      {erro && <p style={{ color: "red" }}>{erro}</p>}
    </form>
  );
}
