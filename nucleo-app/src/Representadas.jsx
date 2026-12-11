import { useState } from 'react';
import { representadas as dadosIniciais } from './representadasData';

const AZUL = '#0B3D91';
const AMARELO = '#FFC20E';
const CHAVE = 'representadas_v1';

const ROTULOS = {
  fantasia: 'Nome Fantasia', razaoSocial: 'Razão Social', cnpj: 'CNPJ',
  endereco: 'Endereço', bairro: 'Bairro', cidade: 'Cidade', uf: 'UF', cep: 'CEP',
  telefone: 'Telefone', contato: 'Contato', email: 'E-mail',
  comissao: 'Comissão (%)', adicionais: 'Informações Adicionais',
    comissaoVendedor: 'Comissão Vendedor (%)',
};

const VAZIA = Object.fromEntries(Object.keys(ROTULOS).map((k) => [k, '']));

function normalizar(t) {
  return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function carregar() {
  const salvo = localStorage.getItem(CHAVE);
  const base = salvo ? JSON.parse(salvo) : dadosIniciais.map((r, i) => ({ id: i + 1, ...r }));
  const lista = base.map((r) => ({ ...r, fantasia: r.fantasia || r.nome || r.razaoSocial || '' }));
  localStorage.setItem(CHAVE, JSON.stringify(lista));
  return lista;
}


const botao = (cor, texto) => ({
  padding: '10px 20px', background: cor, color: texto, border: 'none',
  borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: 'pointer', marginRight: 8,
});

export default function Representadas() {
  const [lista, setLista] = useState(carregar);
  const [busca, setBusca] = useState('');
  const [selecionada, setSelecionada] = useState(null);
  const [form, setForm] = useState(null); // null = não está editando

  function gravar(novaLista) {
    setLista(novaLista);
    localStorage.setItem(CHAVE, JSON.stringify(novaLista));
  }

  function salvar() {
    if (!form.fantasia.trim()) return alert('Preencha o Nome Fantasia.');
    let novaLista;
    if (form.id) {
      novaLista = lista.map((r) => (r.id === form.id ? form : r));
    } else {
      const novoId = Math.max(0, ...lista.map((r) => r.id)) + 1;
      novaLista = [...lista, { ...form, id: novoId }];
      form.id = novoId;
    }
    gravar(novaLista);
    setSelecionada(form);
    setForm(null);
  }

  const termo = normalizar(busca.trim());
  const resultados = lista
    .filter((r) => !termo || normalizar(r.fantasia + ' ' + r.razaoSocial + ' ' + r.cidade).includes(termo))
    .sort((a, b) => (a.fantasia || '').localeCompare(b.fantasia || ''));


  // ===== FORMULÁRIO (Novo / Editar) =====
  if (form) {
    return (
      <div>
        <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>
          {form.id ? '✏️ Editar Representada' : '➕ Nova Representada'}
        </h2>
        <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
          {Object.keys(ROTULOS).map((campo) => (
            <div key={campo} style={{ marginBottom: 12 }}>
              <label style={{ fontWeight: 700, color: AZUL }}>{ROTULOS[campo]}</label>
              <input
                value={form[campo] || ''}
                onChange={(e) => setForm({ ...form, [campo]: e.target.value })}
                style={{ width: '100%', padding: 10, fontSize: 16, borderRadius: 6, border: '1px solid #aaa', boxSizing: 'border-box' }}
              />
            </div>
          ))}
          <button onClick={salvar} style={botao(AZUL, '#fff')}>💾 Salvar</button>
          <button onClick={() => setForm(null)} style={botao('#ddd', '#333')}>Cancelar</button>
        </div>
      </div>
    );
  }

  // ===== FICHA =====
  if (selecionada) {
    return (
      <div>
        <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>Representadas</h2>
        <div style={{ background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px #0002' }}>
          <h3 style={{ color: AZUL, marginTop: 0, fontSize: 26 }}>{selecionada.fantasia}</h3>
          {Object.keys(ROTULOS).map((campo) => (
            <p key={campo} style={{ margin: '8px 0', fontSize: 17 }}>
              <strong style={{ color: AZUL }}>{ROTULOS[campo]}:</strong> {selecionada[campo] || '-'}
            </p>
          ))}
          <div style={{ marginTop: 16 }}>
            <button onClick={() => setForm({ ...selecionada })} style={botao(AZUL, '#fff')}>✏️ Editar</button>
            <button onClick={() => setSelecionada(null)} style={botao(AMARELO, AZUL)}>← Voltar à lista</button>
          </div>
        </div>
      </div>
    );
  }

  // ===== LISTA =====
  return (
    <div>
      <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>Representadas</h2>
      <button onClick={() => setForm({ ...VAZIA })} style={{ ...botao(AMARELO, AZUL), marginBottom: 12 }}>
        ➕ Nova Representada
      </button>
      <input
        type="text"
        placeholder="Buscar por nome fantasia, razão social ou cidade..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ width: '100%', padding: 14, fontSize: 18, borderRadius: 8, border: `2px solid ${AZUL}`, boxSizing: 'border-box' }}
      />
      <p style={{ color: '#555' }}>{resultados.length} representada(s)</p>
      {resultados.map((r) => (
        <div
          key={r.id}
          onClick={() => setSelecionada(r)}
          style={{ background: '#fff', padding: 16, marginBottom: 8, borderRadius: 8, cursor: 'pointer', borderLeft: `6px solid ${AMARELO}` }}
        >
          <div style={{ fontSize: 18, fontWeight: 700, color: AZUL }}>{r.fantasia}</div>
          <div style={{ fontSize: 14, color: '#666' }}>{r.cidade} - {r.uf} · {r.contato}</div>
        </div>
      ))}
    </div>
  );
}
