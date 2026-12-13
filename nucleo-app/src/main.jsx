import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Login from "./login.jsx";
import { supabase } from "./supabase";

function Protegido() {
  const [sessao, setSessao] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (sessao === undefined) return <p style={{ textAlign: "center", marginTop: 100 }}>Carregando...</p>;
  if (!sessao) return <Login />;

  return (
    <>
      <button
        onClick={() => supabase.auth.signOut()}
        style={{ position: "fixed", top: 10, right: 10, zIndex: 9999, padding: "6px 12px", background: "#dc3545", color: "#fff", border: "none", borderRadius: 6 }}
      >
        Sair
      </button>
      <App />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Protegido />
  </StrictMode>
);
