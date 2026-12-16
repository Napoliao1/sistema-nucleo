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
const fmtData = (s) => String(s || '').split('-').reverse().join('/');
const inicioSemana = (d) => {
  const dt = new Date(d + 'T12:00');
  dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
  return dt.toISOString().slice(0, 10);
};

const input = { padding: 10, fontSize: 16, borderRadius: 6, border: '1px solid #aaa', width: '100%', boxSizing: 'border-box' };
const label = { fontWeight: 700, color: AZUL, display: 'block', marginBottom: 4 };
const caixa = { background: '#fff', padding: 20, borderRadius: 12, marginBottom: 16 };
const th = { padding: 10, textAlign: 'left' };
const td = { padding: 10, borderBottom: '1px solid #eee' };
const botao = (cor, texto) => ({ padding: '8px 16px', background: cor, color: texto, border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', marginLeft: 8 });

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

function exportarCSV(titulo, linhas, colQtd) {
  const csv = [['Nome', colQtd, 'Total'], ...linhas.map((l) => [l.nome, l.qtd, toNum(l.total).toFixed(2).replace('.', ',')])]
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  link.download = `${titulo.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
}

function Tabela({ titulo, linhas, totalGeral, colQtd = 'Pedidos' }) {
  const maior = Math.max(1, ...linhas.map((l) => l.total));
  return (
    <div style={caixa}>
      <h3 style={{ color: AZUL, marginTop: 0, display: 'flex', justifyContent: 'space-between' }}>
        {titulo}
        <button className="nao-imprimir" style={botao('#1a8f3c', '#fff')} onClick={() => exportarCSV(titulo, linhas, colQtd)}>📥 Excel</button>
      </h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: AZUL, color: '#fff' }}>
          <tr><th style={th}>Nome</th><th style={th}>{colQtd}</th><th style={th}>Total</th><th style={th}>%</th><th style={{ ...th, width: '30%' }}>Gráfico</th></tr>
        </thead>
        <tbody>
          {linhas.length === 0 && <tr><td style={{ ...td, color: '#888' }} colSpan={5}>Sem dados.</td></tr>}
          {linhas.map((l) => (
            <tr key={l.nome}>
              <td style={td}>{l.nome}</td>
              <td style={td}>{l.qtd}</td>
              <td style={td}><b>{brl(l.total)}</b></td>
              <td style={td}>{totalGeral ? ((l.total / totalGeral) * 100).toFixed(1) : 0}%</td>
              <td style={td}>
                <div style={{ background: AMARELO, height: 16, borderRadius: 4, width: `${(l.total / maior) * 100}%` }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FILTRO_VAZIO = { de: '', ate: '', status: '', cliente: '', representada: '', periodo: 'mes' };

export default function Relatorios() {
  const [pedidos, setPedidos] = useState([]);
  const [filtro, setFiltro] = useState(FILTRO_VAZIO);
  const f = (c, v) => setFiltro({ ...filtro, [c]: v });

  useEffect(() => {
    supabase.from('pedidos').select('id, dados').then(({ data, error }) => {
      if (error) return alert('Erro: ' + error.message);
      setPedidos(data.map((r) => ({ ...r.dados, id: r.id })));
    });
  }, []);

  const clientes = [...new Set(pedidos.map((p) => p.clienteNome).filter(Boolean))].sort();
  const reps = [...new Set(pedidos.map((p) => p.representadaNome).filter(Boolean))].sort();

  const base = pedidos
    .filter((p) => !filtro.de || p.data >= filtro.de)
    .filter((p) => !filtro.ate || p.data <= filtro.ate)
    .filter((p) => !filtro.cliente || p.clienteNome === filtro.cliente)
    .filter((p) => !filtro.representada || p.representadaNome === filtro.representada);

  const lista = base.filter((p) => (filtro.status ? p.status === filtro.status : p.status !== 'Cancelado'));

  const soma = (arr) => arr.reduce((s, p) => s + toNum(p.total), 0);
  const total = soma(lista);
  const faturado = soma(lista.filter((p) => p.status === 'Faturado'));
  const aFaturar = soma(lista.filter((p) => p.status === 'Enviado'));
  const rascunho = soma(lista.filter((p) => p.status === 'Rascunho'));
  const recebido = soma(lista.filter((p) => p.pago));
  const aReceber = soma(lista.filter((p) => p.status === 'Faturado' && !p.pago));

  const chavePeriodo = {
    dia: (p) => p.data,
    semana: (p) => p.data && inicioSemana(p.data),
    mes: (p) => p.data?.slice(0, 7),
  }[filtro.periodo];
  const porPeriodo = agrupar(lista, chavePeriodo)
    .sort((a, b) => b.nome.localeCompare(a.nome))
    .map((l) => ({ ...l, nome: (filtro.periodo === 'semana' ? 'Semana de ' : '') + fmtData(l.nome) }));
  const tituloPeriodo = { dia: 'Por dia', semana: 'Por semana', mes: 'Por mês' }[filtro.periodo];

  const prod = {};
  lista.forEach((p) => (p.itens || []).forEach((i) => {
    const k = i.codigo || i.descricao;
    if (!k) return;
    prod[k] = prod[k] || { nome: [i.codigo, i.descricao].filter(Boolean).join(' — '), qtd: 0, total: 0 };
    prod[k].qtd += toNum(i.qtd);
    prod[k].total += toNum(i.qtd) * toNum(i.preco);
  }));
  const produtos = Object.values(prod).sort((a, b) => b.qtd - a.qtd).slice(0, 50);

  const card = (t, v, cor = AMARELO) => (
    <div style={{ ...caixa, borderLeft: `6px solid ${cor}`, marginBottom: 0 }}>
      <div style={{ color: '#666' }}>{t}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color: AZUL }}>{v}</div>
    </div>
  );

  return (
    <div>
      <style>{`@media print { .nao-imprimir { display: none !important; } body { background: #fff; } }`}</style>

      <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0, display: 'flex', justifyContent: 'space-between' }}>
        📊 Relatórios
        <span className="nao-imprimir">
          <button style={botao(AZUL, '#fff')} onClick={() => window.print()}>🖨️ Imprimir / PDF</button>
        </span>
      </h2>

      <div style={caixa} className="nao-imprimir">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <div><span style={label}>De</span><input type="date" style={input} value={filtro.de} onChange={(e) => f('de', e.target.value)} /></div>
          <div><span style={label}>Até</span><input type="date" style={input} value={filtro.ate} onChange={(e) => f('ate', e.target.value)} /></div>
          <div><span style={label}>Status</span>
            <select style={input} value={filtro.status} onChange={(e) => f('status', e.target.value)}>
              <option value="">Todos (sem cancelados)</option>
              <option>Rascunho</option><option>Enviado</option><option>Faturado</option><option>Cancelado</option>
            </select></div>
          <div><span style={label}>Cliente</span>
            <select style={input} value={filtro.cliente} onChange={(e) => f('cliente', e.target.value)}>
              <option value="">Todos</option>
              {clientes.map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div><span style={label}>Representada</span>
            <select style={input} value={filtro.representada} onChange={(e) => f('representada', e.target.value)}>
              <option value="">Todas</option>
              {reps.map((r) => <option key={r}>{r}</option>)}
            </select></div>
          <div><span style={label}>Agrupar período por</span>
            <select style={input} value={filtro.periodo} onChange={(e) => f('periodo', e.target.value)}>
              <option value="dia">Dia</option><option value="semana">Semana</option><option value="mes">Mês</option>
            </select></div>
        </div>
        <button style={{ ...botao('#ddd', '#333'), marginLeft: 0, marginTop: 12 }} onClick={() => setFiltro(FILTRO_VAZIO)}>Limpar filtros</button>
      </div>

      <p style={{ color: '#666' }}>
        Período: <b>{filtro.de ? fmtData(filtro.de) : 'início'}</b> a <b>{filtro.ate ? fmtData(filtro.ate) : 'hoje'}</b>
        {filtro.cliente && <> · Cliente: <b>{filtro.cliente}</b></>}
        {filtro.representada && <> · Representada: <b>{filtro.representada}</b></>}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 12 }}>
        {card('Pedidos', lista.length)}
        {card('Total vendido', brl(total))}
        {card('Ticket médio', brl(lista.length ? total / lista.length : 0))}
        {card('Produtos diferentes', Object.keys(prod).length)}
      </div>

      <h3 style={{ color: AZUL }}>💰 Financeiro</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 16 }}>
        {card('Recebido', brl(recebido), '#1a8f3c')}
        {card('A receber', brl(aReceber), '#c00')}
        {card('Faturado', brl(faturado), '#1a8f3c')}
        {card('A faturar (Enviado)', brl(aFaturar), '#1e6fd9')}
        {card('Em rascunho', brl(rascunho), '#888')}
      </div>

      <Tabela titulo="Por status" linhas={agrupar(base, (p) => p.status)} totalGeral={soma(base)} />
      <Tabela titulo={tituloPeriodo} linhas={porPeriodo} totalGeral={total} />
      <Tabela titulo="Por representada" linhas={agrupar(lista, (p) => p.representadaNome)} totalGeral={total} />
      <Tabela titulo="Por cliente" linhas={agrupar(lista, (p) => p.clienteNome)} totalGeral={total} />
      <Tabela titulo="Produtos mais vendidos (top 50)" linhas={produtos} colQtd="Qtd vendida"
        totalGeral={produtos.reduce((s, l) => s + l.total, 0)} />
    </div>
  );
}
