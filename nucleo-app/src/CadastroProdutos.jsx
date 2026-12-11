import { useState, useRef } from "react";
import * as XLSX from "xlsx";
import { useProdutos } from "./useProdutos";

const vazio = { codigo: "", produto: "", medidas: "", unidade: "UN", preco: "" };
const azul = "#0b3d91", amarelo = "#f5c400";

// Nomes de coluna aceitos na planilha (sem acento, minúsculo)
const COLUNAS = {
  codigo: ["codigo", "cod", "ref", "referencia", "cod."],
  produto: ["produto", "descricao", "nome", "item"],
  medidas: ["medidas", "medida", "dimensoes", "dimensao"],
  unidade: ["unidade", "un", "und", "unid"],
  preco: ["preco", "valor", "preco unitario", "preco un", "vl unit", "valor unitario"],
};

const normal = (t) =>
  String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const lerPreco = (v) => {
  if (typeof v === "number") return v;
  let s = String(v).replace(/R\$|\s/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  const n = parseFloat(s);
  return isNaN(n) ? null : n;
};

export default function CadastroProdutos({ chave, titulo, iniciais }) {
  const [produtos, setProdutos, restaurar] = useProdutos(chave, iniciais);
  const [form, setForm] = useState(vazio);
  const [editando, setEditando] = useState(null);
  const [busca, setBusca] = useState("");
  const arquivoRef = useRef(null);

  const salvar = () => {
    if (!form.codigo || !form.produto || form.preco === "") {
      alert("Preencha código, produto e preço.");
      return;
    }
    const item = { ...form, preco: lerPreco(form.preco) };
    if (editando !== null) {
      setProdutos(produtos.map((p, i) => (i === editando ? item : p)));
    } else {
      if (produtos.some((p) => p.codigo === item.codigo)) {
        alert("Esse código já existe.");
        return;
      }
      setProdutos([...produtos, item]);
    }
    setForm(vazio);
    setEditando(null);
  };

  const importarExcel = async (e) => {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    try {
      const wb = XLSX.read(await arquivo.arrayBuffer());
      const linhas = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (!linhas.length) return alert("A planilha está vazia.");

      // descobre qual coluna é qual
      const mapa = {};
      Object.keys(linhas[0]).forEach((col) => {
        const n = normal(col);
        for (const [campo, nomes] of Object.entries(COLUNAS))
          if (!mapa[campo] && nomes.includes(n)) mapa[campo] = col;
      });
      if (!mapa.codigo || !mapa.produto || !mapa.preco)
        return alert("A planilha precisa ter as colunas: CÓDIGO, PRODUTO e PREÇO na primeira linha.");

      const novos = linhas
        .map((l) => ({
          codigo: String(l[mapa.codigo]).trim(),
          produto: String(l[mapa.produto]).trim().toUpperCase(),
          medidas: mapa.medidas ? String(l[mapa.medidas]).trim().toUpperCase() : "",
          unidade: mapa.unidade ? String(l[mapa.unidade]).trim().toUpperCase() || "UN" : "UN",
          preco: lerPreco(l[mapa.preco]),
        }))
        .filter((p) => p.codigo && p.produto && p.preco !== null);

      if (!novos.length) return alert("Nenhum produto válido encontrado.");

      const substituir = confirm(
        `${novos.length} produtos encontrados.\n\n` +
        `OK = SUBSTITUIR a tabela inteira da ${titulo}\n` +
        `Cancelar = apenas ATUALIZAR preços e ADICIONAR novos`
      );

      if (substituir) {
        setProdutos(novos);
      } else {
        const lista = [...produtos];
        let atualizados = 0, adicionados = 0;
        novos.forEach((n) => {
          const i = lista.findIndex((p) => p.codigo === n.codigo);
          if (i >= 0) { lista[i] = { ...lista[i], ...n }; atualizados++; }
          else { lista.push(n); adicionados++; }
        });
        setProdutos(lista);
        alert(`${atualizados} atualizados e ${adicionados} adicionados.`);
      }
    } catch (err) {
      alert("Erro ao ler a planilha: " + err.message);
    }
  };

  const editar = (i) => { setForm(produtos[i]); setEditando(i); window.scrollTo(0, 0); };
  const excluir = (i) => {
    if (confirm("Excluir " + produtos[i].codigo + "?"))
      setProdutos(produtos.filter((_, x) => x !== i));
  };

  const termo = busca.toLowerCase();
  const lista = produtos
    .map((p, i) => ({ ...p, i }))
    .filter((p) => (p.codigo + " " + p.produto).toLowerCase().includes(termo));

  const inp = { padding: 6, border: "1px solid " + azul, borderRadius: 4 };
  const btn = (bg, cor) => ({ background: bg, color: cor, border: "none", padding: "6px 12px", borderRadius: 4, cursor: "pointer", fontWeight: "bold" });

  return (
    <div style={{ padding: 16, background: "#fff" }}>
      <h2 style={{ color: azul, borderBottom: "3px solid " + amarelo }}>Cadastro – {titulo}</h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        <input style={inp} placeholder="Código" value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} />
        <input style={{ ...inp, flex: 1, minWidth: 250 }} placeholder="Produto" value={form.produto} onChange={(e) => setForm({ ...form, produto: e.target.value.toUpperCase() })} />
        <input style={inp} placeholder="Medidas" value={form.medidas} onChange={(e) => setForm({ ...form, medidas: e.target.value.toUpperCase() })} />
        <input style={{ ...inp, width: 60 }} placeholder="Un" value={form.unidade} onChange={(e) => setForm({ ...form, unidade: e.target.value.toUpperCase() })} />
        <input style={{ ...inp, width: 90 }} placeholder="Preço" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })} />
        <button style={btn(azul, "#fff")} onClick={salvar}>{editando !== null ? "Salvar alteração" : "Incluir"}</button>
        {editando !== null && <button style={btn("#ccc", "#000")} onClick={() => { setForm(vazio); setEditando(null); }}>Cancelar</button>}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input style={{ ...inp, flex: 1 }} placeholder="Buscar código ou produto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
        <button style={btn("#2e7d32", "#fff")} onClick={() => arquivoRef.current.click()}>📥 Importar Excel</button>
        <input ref={arquivoRef} type="file" accept=".xlsx,.xls,.csv" style={{ display: "none" }} onChange={importarExcel} />
        <button style={btn(amarelo, azul)} onClick={() => confirm("Voltar à tabela original? Suas alterações serão perdidas.") && restaurar()}>Restaurar original</button>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead style={{ background: azul, color: "#fff" }}>
          <tr><th>Código</th><th>Produto</th><th>Medidas</th><th>Un</th><th>Preço</th><th></th></tr>
        </thead>
        <tbody>
          {lista.map((p) => (
            <tr key={p.i} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{p.codigo}</td><td>{p.produto}</td><td>{p.medidas}</td><td>{p.unidade}</td>
              <td>{Number(p.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
              <td style={{ whiteSpace: "nowrap" }}>
                <button style={btn(amarelo, azul)} onClick={() => editar(p.i)}>Editar</button>{" "}
                <button style={btn("#c62828", "#fff")} onClick={() => excluir(p.i)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ color: azul }}>{lista.length} itens</p>
    </div>
  );
}
