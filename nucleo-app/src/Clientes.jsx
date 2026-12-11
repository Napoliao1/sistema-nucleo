import { useState } from 'react';
import { clientes as clientesIniciais } from './clientesData';

const AZUL = '#0B3D91';
const AMARELO = '#FFC20E';
const CHAVE = 'clientes_v2';

function pegarFantasia(cliente) {
  const chave = Object.keys(cliente).find((k) => k.toLowerCase().includes('fantasia'));
  return chave ? String(cliente[chave] || '') : '';
}

function normalizar(texto) {
  return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function carregar() {
  const salvos = JSON.parse(localStorage.getItem(CHAVE) || 'null');
  const lista = (salvos || clientesIniciais).map((c, i) => (c._id ? c : { _id: i + 1, ...c }));
  localStorage.setItem(CHAVE, JSON.stringify(lista));
  return lista;
}

const botao = (cor, texto) => ({
  padding: '10px 20px', background: cor, color: texto, border: 'none',
  borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: 'pointer', marginRight: 8,
});

export default function Clientes() {
  const [lista, setLista] = useState(carregar);
  const [busca, setBusca] = useState('');
  const [selecionado, setSelecionado] = useState(null);
  const [form, setForm] = useState(null);

  // Campos usados no formulário (os mesmos dos clientes importados)
  const campos = Object.keys(lista[0] || { fantasia: '' }).filter((k) => k !== '_id');

  function salvar() {
    if (!pegarFantasia(form).trim()) return alert('Preencha o Nome Fantasia.');
    let novaLista;
    let registro = form;
    if (form._id) {
      novaLista = lista.map((c) => (c._id === form._id ? form : c));
    } else {
      registro = { ...form, _id: Math.max(0, ...lista.map((c) => c._id)) + 1 };
      novaLista = [...lista, registro];
    }
    setLista(novaLista);
    localStorage.setItem(CHAVE, JSON.stringify(novaLista));
    setSelecionado(registro);
    setForm(null);
  }

  function novo() {
    setForm(Object.fromEntries(campos.map((k) => [k, ''])));
  }

  const resultados = busca.trim()
    ? lista.filter((c) => normalizar(pegarFantasia(c)).includes(normalizar(busca)))
    : [];

  // ===== FORMULÁRIO =====
  if (form) {
    return (
      <div>
        <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>
          {form._id ? '✏️ Editar Cliente' : '➕ Novo Cliente'}
        </h2>
        <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
          {campos.map((campo) => (
            <div key={campo} style={{ marginBottom: 12 }}>
              <label style={{ fontWeight: 700, color: AZUL, textTransform: 'capitalize' }}>{campo}</label>
              <input
                value={form[campo] ?? ''}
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
  if (selecionado) {
    return (
      <div>
        <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>Cliente</h2>
        <div style={{ background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px #0002' }}>
          <h3 style={{ color: AZUL, marginTop: 0, fontSize: 26 }}>{pegarFantasia(selecionado)}</h3>
          {campos.map((campo) => (
            <p key={campo} style={{ margin: '8px 0', fontSize: 17 }}>
              <strong style={{ color: AZUL, textTransform: 'capitalize' }}>{campo}:</strong> {String(selecionado[campo] || '-')}
            </p>
          ))}
          <div style={{ marginTop: 16 }}>
            <button onClick={() => setForm({ ...selecionado })} style={botao(AZUL, '#fff')}>✏️ Editar</button>
            <button onClick={() => setSelecionado(null)} style={botao(AMARELO, AZUL)}>← Voltar à busca</button>
          </div>
        </div>
      </div>
    );
  }

  // ===== BUSCA =====
  return (
    <div>
      <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>Buscar Cliente</h2>
      <button onClick={novo} style={{ ...botao(AMARELO, AZUL), marginBottom: 12 }}>➕ Novo Cliente</button>
      <input
        type="text"
        placeholder="Digite o nome fantasia..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ width: '100%', padding: 14, fontSize: 18, borderRadius: 8, border: `2px solid ${AZUL}`, boxSizing: 'border-box' }}
      />
      {busca && <p style={{ color: '#555' }}>{resultados.length} cliente(s) encontrado(s)</p>}
      {resultados.map((c) => (
        <div
          key={c._id}
          onClick={() => setSelecionado(c)}
          style={{ background: '#fff', padding: 16, marginBottom: 8, borderRadius: 8, cursor: 'pointer', borderLeft: `6px solid ${AMARELO}`, fontSize: 18 }}
        >
          {pegarFantasia(c) || '(sem nome fantasia)'}
        </div>
      ))}
    </div>
  );
}
