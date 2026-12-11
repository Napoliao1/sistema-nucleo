import { useState, useEffect } from "react";

export function useProdutos(chave, iniciais) {
  const key = "produtos_" + chave;
  const [produtos, setProdutos] = useState(() => {
    const salvo = localStorage.getItem(key);
    return salvo ? JSON.parse(salvo) : iniciais;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(produtos));
  }, [key, produtos]);

  const restaurar = () => setProdutos(iniciais);
  return [produtos, setProdutos, restaurar];
}
