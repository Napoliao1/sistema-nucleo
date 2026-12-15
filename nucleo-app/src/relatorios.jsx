import { useState, useEffect } from 'react';
import { supabase } from './supabase';

const AZUL = '#0B3D91';
const AMARELO = '#FFC20E';
const toNum = (v) => {
  if (typeof v === 'number') return isNaN(v) ? 0 : v;
  const s = String(v ?? '').trim();
  const n = s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s;
  return parseFloat(n) || 0;
};
const brl = (v) => toNum(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const input = { padding: 10, fontSize: 16, borderRadius: 6, border: '1px solid #aaa', width: '100%', boxSizing: 'border-box' };
const label = { fontWeight: 700, color: AZUL, display: 'block', marginBottom: 4 };
const caixa = { background: '#fff', padding: 20, borderRadius: 12, marginBottom: 16 };
const th = { padding: 10, textAlign: 'left' };
const td = { padding: 10, borderBottom: '1px solid #eee' };

function agrupar(lista, chaveFn) {
  const m = {};
  lista.forEach((p) => {
    const k = chaveFn(p) || '(sem nome)';
    m[k] = m[k] || { nome: k, qtd: 0, total: 0 };
    m[k].qtd += 1;
    m[k].total += toNum(p.total);
  });
  return Object.values(m).sort((a, b) => b.total - a.total);
}

function Tabela({ titulo, linhas, totalGeral }) {
  return (
    <div style={caixa}>
      <h3 style={{ color: AZUL, marginTop: 0 }}>{titulo}</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: AZUL, color: '#fff' }}>
          <tr><th style={th}>Nome</th><th style={th}>Pedidos</th><th style={th}>Total</th><th style={th}>%</th></tr>
        </thead>
        <tbody>
          {linhas.map((l) => (
            <tr key={l.nome}>
              <td style={td}>{l.nome}</td>
              <td style={td}>{l.qtd}</td>
              <td style={td}><b>{brl(l.total)}</b></td>
              <td style={td}>{totalGeral ? ((l.total / totalGeral) * 100).toFixed(1) : 0}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Relatorios() {
  const [pedidos, setPedidos] = useState([]);
  const [filtro, setFiltro] = useState({ de: '', ate: '', status: '' });
  const f = (c, v) => setFiltro({ ...filtro, [c]: v });

  useEffect(() => {
    supabase.from('pedidos').select('id, dados').then(({ data, error }) => {
      if (error) return alert('Erro: ' + error.message);
      setPedidos(data.map((r) => ({ ...r.dados, id: r.id })));
    });
  }, []);

  const lista = pedidos
    .filter((p) => (filtro.status ? p.status === filtro.status : p.status !== 'Cancelado'))
    .filter((p) => !filtro.de || p.data >= filtro.de)
    .filter((p) => !filtro.ate || p.data <= filtro.ate);

  const total = lista.reduce((s, p) => s + toNum(p.total), 0);
  const faturado = lista.filter((p) => p.status === 'Faturado').reduce((s, p) => s + toNum(p.total), 0);
  const porMes = agrupar(lista, (p) => p.data?.slice(0, 7).split('-').reverse().join('/'))
    .sort((a, b) => b.nome.split('/').reverse().join().localeCompare(a.nome.split('/').reverse().join()));

  const card = (t, v) => (
    <div style={{ ...caixa, borderLeft: `6px solid ${AMARELO}`, marginBottom: 0 }}>
      <div style={{ color: '#666' }}>{t}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: AZUL }}>{v}</div>
    </div>
  );

  return (
    <div>
      <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>📊 Relatórios</h2>

      <div style={caixa}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div><span style={label}>De</span><input type="date" style={input} value={filtro.de} onChange={(e) => f('de', e.target.value)} /></div>
          <div><span style={label}>Até</span><input type="date" style={input} value={filtro.ate} onChange={(e) => f('ate', e.target.value)} /></div>
          <div><span style={label}>Status</span>
            <select style={input} value={filtro.status} onChange={(e) => f('status', e.target.value)}>
              <option value="">Todos (sem cancelados)</option>
              <option>Rascunho</option><option>Enviado</option><option>Faturado</option><option>Cancelado</option>
            </select></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        {card('Pedidos', lista.length)}
        {card('Total vendido', brl(total))}
        {card('Faturado', brl(faturado))}
        {card('Ticket médio', brl(lista.length ? total / lista.length : 0))}
      </div>

      <Tabela titulo="Por representada" linhas={agrupar(lista, (p) => p.representadaNome)} totalGeral={total} />
      <Tabela titulo="Por cliente" linhas={agrupar(lista, (p) => p.clienteNome)} totalGeral={total} />
      <Tabela titulo="Por mês" linhas={porMes} totalGeral={total} />
    </div>
  );
}
