import { useState, useEffect } from 'react';
import { REPRESENTADAS } from './TabelaPrecos';
import { useProdutos } from './useProdutos';
import { supabase } from './supabase';
import { clientes as clientesIniciais } from './clientesData';

const AZUL = '#0B3D91';
const AMARELO = '#FFC20E';
const CHAVE = 'pedidos_v2';
const confirmarSenha = async () => {
  const senha = prompt('Digite sua senha de login para confirmar:');
  if (!senha) return false;
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: senha,
  });
  if (error) { alert('Senha incorreta.'); return false; }
     return true;
  };

  const trocarSenha = () => {
    const atual = prompt('Digite a senha ATUAL:');
    if (atual === null) return;
    if (atual !== getSenha()) { alert('Senha atual incorreta.'); return; }
    const nova = prompt('Digite a NOVA senha (mínimo 4 caracteres):');
    if (nova === null) return;
    if (nova.trim().length < 4) { alert('A senha precisa ter pelo menos 4 caracteres.'); return; }
    const confirma = prompt('Confirme a NOVA senha:');
    if (confirma !== nova) { alert('As senhas não conferem.'); return; }
    localStorage.setItem('nucleo_senha', nova.trim());
    alert('Senha alterada com sucesso!');
  };


const pedirSenha = async () => {
  return await confirmarSenha();
};


// Converte "485,93", "1.234,56", "15" ou 15 em número
const toNum = (v) => {
  if (typeof v === 'number') return isNaN(v) ? 0 : v;
  const s = String(v ?? '').trim();
  if (!s) return 0;
  const n = s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s;
  return parseFloat(n) || 0;
};

const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const brl = (v) => toNum(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const ler = (k) => JSON.parse(localStorage.getItem(k) || '[]');
const est4 = (v) => String(v ?? '').trim().slice(0, 4);
const nomeCliente = (c) => {
  const k = Object.keys(c).find((x) => x.toLowerCase().includes('fantasia'));
  return k ? String(c[k] || '') : '';
};
// Procura automaticamente o campo de e-mail (email, Email, e-mail...)
const emailDe = (obj) => {
  if (!obj) return '';
  const k = Object.keys(obj).find((x) => x.toLowerCase().includes('mail'));
  return k ? String(obj[k] || '') : '';
};
const ROTULOS = { preco: 'Preço tabela', precoOV: 'Preço especial' };
const rotuloPreco = (k) => ROTULOS[k] || k.replace(/^preco/i, 'Preço ');

function chaveTabela(rep) {
  if (!rep) return null;
  const chaves = Object.keys(REPRESENTADAS).sort((a, b) => b.length - a.length);
  const bate = (texto) => {
    const t = norm(texto);
    if (!t) return null;
    return chaves.find((k) => t.includes(norm(k)) || t.includes(norm(REPRESENTADAS[k].titulo))) || null;
  };
  return bate(rep.fantasia) || bate(rep.razaoSocial) || null;
}

const calcular = (p) => {
  const bruto = (p.itens || []).reduce((s, i) => s + toNum(i.qtd) * toNum(i.preco), 0);
  const liquido = bruto * (1 - toNum(p.desconto) / 100);
  const ipi = liquido * toNum(p.ipi) / 100;
  const st = liquido * toNum(p.st) / 100;
  return { bruto, liquido, ipi, st, total: liquido + ipi + st };
};

const input = { padding: 10, fontSize: 16, borderRadius: 6, border: '1px solid #aaa', boxSizing: 'border-box', width: '100%' };
const botao = (cor, texto) => ({ padding: '10px 20px', background: cor, color: texto, border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 16, cursor: 'pointer', marginRight: 8 });
const label = { fontWeight: 700, color: AZUL, display: 'block', marginBottom: 4 };
const th = { padding: 10, textAlign: 'left' };
const td = { padding: 10, borderBottom: '1px solid #eee' };
const caixa = { background: '#fff', padding: 20, borderRadius: 12, marginBottom: 16 };
const selo = { background: AMARELO, color: AZUL, fontWeight: 700, padding: '2px 8px', borderRadius: 6, marginLeft: 8 };

const VAZIO = () => ({
  data: new Date().toISOString().slice(0, 10), clienteId: '', representadaId: '',
  prazo: '', desconto: 0, ipi: 0, st: 0, obs: '', status: 'Rascunho', itens: [],
  pago: false, dataPagamento: '',
});

function BuscaTabela({ chave, onAdd }) {
  const [produtos] = useProdutos(chave, REPRESENTADAS[chave].iniciais);
  const [busca, setBusca] = useState('');
  const colunas = [...new Set(produtos.flatMap((p) => Object.keys(p).filter((k) => /^preco/i.test(k))))];
  const [coluna, setColuna] = useState(colunas.includes('preco') ? 'preco' : colunas[0]);

  const achados = busca.trim()
    ? produtos.filter((p) => norm(`${p.codigo} ${p.produto} ${p.medidas || ''}`).includes(norm(busca))).slice(0, 15)
    : [];

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: colunas.length > 1 ? '3fr 1fr' : '1fr', gap: 12, marginBottom: 8 }}>
        <input style={{ ...input, border: `2px solid ${AZUL}` }} placeholder="Buscar produto por código ou nome..."
          value={busca} onChange={(e) => setBusca(e.target.value)} />
        {colunas.length > 1 && (
          <select style={input} value={coluna} onChange={(e) => setColuna(e.target.value)}>
            {colunas.map((c) => <option key={c} value={c}>{rotuloPreco(c)}</option>)}
          </select>
        )}
      </div>
      {achados.map((p, i) => (
        <div key={i}
          onClick={() => {
            onAdd({
              codigo: p.codigo,
              descricao: [p.produto, p.medidas].filter(Boolean).join(' - '),
              cor: '', corVidro: '', unidade: p.unidade || 'UN', qtd: 1,
              preco: toNum(p[coluna] ?? p.preco),
              estoque: est4(p.estoque),
            });
            setBusca('');
          }}
          style={{ padding: 10, borderLeft: `5px solid ${AMARELO}`, background: '#f7f9fc', marginBottom: 4, cursor: 'pointer' }}>
          <b>{p.codigo}</b> — {p.produto} {p.obs && p.obs !== '-' && <small>({p.obs})</small>} · <b>{brl(p[coluna] ?? p.preco)}</b>
          {est4(p.estoque) && <span style={selo}>Estq: {est4(p.estoque)}</span>}
        </div>
      ))}
    </>
  );
}

function ItemManual({ onAdd }) {
  const limpo = { codigo: '', descricao: '', cor: '', corVidro: '', qtd: 1, preco: '', estoque: '' };
  const [m, setM] = useState(limpo);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr 1fr 1fr 1fr 1fr 1fr auto', gap: 8 }}>
      <input style={input} placeholder="Código" value={m.codigo} onChange={(e) => setM({ ...m, codigo: e.target.value })} />
      <input style={input} placeholder="Descrição" value={m.descricao} onChange={(e) => setM({ ...m, descricao: e.target.value })} />
      <input style={input} type="number" placeholder="Qtd" value={m.qtd} onChange={(e) => setM({ ...m, qtd: e.target.value })} />
      <input style={input} placeholder="Cor" value={m.cor} onChange={(e) => setM({ ...m, cor: e.target.value })} />
      <input style={input} placeholder="Cor vidro" value={m.corVidro} onChange={(e) => setM({ ...m, corVidro: e.target.value })} />
      <input style={input} maxLength={4} placeholder="Estq" value={m.estoque} onChange={(e) => setM({ ...m, estoque: e.target.value })} />
      <input style={input} placeholder="Preço" value={m.preco} onChange={(e) => setM({ ...m, preco: e.target.value })} />
      <button style={botao(AMARELO, AZUL)} onClick={() => {
        if (!m.descricao || !m.preco) return alert('Preencha descrição e preço.');
        onAdd({ ...m, unidade: 'UN', qtd: toNum(m.qtd) || 1, preco: toNum(m.preco) });
        setM(limpo);
      }}>+ Item</button>
    </div>
  );
}

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [form, setForm] = useState(null);
  const [filtro, setFiltro] = useState({ texto: '', status: '', de: '', ate: '' });
  const [enviando, setEnviando] = useState(false);
const salvos = ler('clientes_v2');
const clientes = salvos && salvos.length ? salvos : clientesIniciais;


  const representadas = ler('representadas_v1');
  const mostrarLista = filtro.texto.trim().length >= 2;

  async function carregar() {
    const { data, error } = await supabase.from('pedidos').select('id, dados');
    if (error) return alert('Erro ao carregar pedidos: ' + error.message);
    setPedidos(data.map((r) => ({ ...r.dados, id: r.id })));
  }
  useEffect(() => { carregar(); }, []);

  async function gravar(lista) {
    const { error } = await supabase.from('pedidos')
      .upsert(lista.map((p) => ({ id: p.id, dados: p, atualizado_em: new Date().toISOString() })));
    if (error) { alert('Erro ao salvar: ' + error.message); return false; }
    await carregar();
    return true;
  }

  async function excluir(id) {
    const { error } = await supabase.from('pedidos').delete().eq('id', id);
    if (error) return alert('Erro ao excluir: ' + error.message);
    await carregar();
  }

  async function enviarDoNavegador() {
    const antigos = ler(CHAVE);
    if (!antigos.length) return alert('Não há pedidos salvos neste navegador.');
    if (confirm(`Enviar ${antigos.length} pedido(s) deste navegador para o Supabase?`)) {
      if (await gravar(antigos)) alert('Pedidos enviados!');
    }
  }

  function exportarBackup() {
    const dados = JSON.stringify(pedidos, null, 2);
    const blob = new Blob([dados], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `backup-pedidos-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  }

  function importarBackup(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = async () => {
      try {
        const dados = JSON.parse(leitor.result);
        if (!Array.isArray(dados)) throw new Error();
        if (confirm(`Importar ${dados.length} pedidos para o Supabase?`)) await gravar(dados);
      } catch {
        alert('Arquivo de backup inválido.');
      }
    };
    leitor.readAsText(arquivo);
    e.target.value = '';
  }

  if (form) {
    const rep = representadas.find((r) => String(r.id) === String(form.representadaId));
    const chave = chaveTabela(rep);
    const { bruto, liquido, ipi, st, total } = calcular(form);
    const set = (campo, valor) => setForm({ ...form, [campo]: valor });
    const addItem = (item) => setForm((f) => ({ ...f, itens: [...f.itens, item] }));
    const mudarItem = (i, campo, v) =>
      setForm({ ...form, itens: form.itens.map((it, j) => (j === i ? { ...it, [campo]: v } : it)) });
    const tirarItem = (i) => setForm({ ...form, itens: form.itens.filter((_, j) => j !== i) });

    async function salvar() {
      if (!form.clienteId) return alert('Escolha o cliente.');
      if (!form.representadaId) return alert('Escolha a representada.');
      if (!form.itens.length) return alert('Adicione pelo menos um item.');
      const cli = clientes.find((c) => String(c._id) === String(form.clienteId));
      const itens = form.itens.map(({ estoque, ...resto }) => ({ ...resto, qtd: toNum(resto.qtd), preco: toNum(resto.preco) }));
      const registro = {
        ...form, itens,
        desconto: toNum(form.desconto), ipi: toNum(form.ipi), st: toNum(form.st),
        clienteNome: cli ? nomeCliente(cli) : (form.clienteNome || ''),
        representadaNome: rep?.fantasia || form.representadaNome || '', total,
      };
      const id = form.id || Math.max(0, ...pedidos.map((p) => p.id)) + 1;
      if (await gravar([{ ...registro, id, numero: form.numero || id }])) setForm(null);
    }

    async function enviarEmail() {
      if (!form.clienteId) return alert('Escolha o cliente.');
      if (!form.representadaId) return alert('Escolha a representada.');
      if (!form.itens.length) return alert('Adicione pelo menos um item.');

      const cli = clientes.find((c) => String(c._id) === String(form.clienteId));
      const nomeCli = cli ? nomeCliente(cli) : (form.clienteNome || '');
      const nomeRep = rep?.fantasia || form.representadaNome || '';
      const emails = [emailDe(cli), emailDe(rep)].filter(Boolean);

      if (!emails.length) {
        if (!confirm('Cliente/representada sem e-mail cadastrado. Enviar só para o Núcleo?')) return;
      } else if (!confirm(`Enviar este pedido por e-mail para:\n${emails.join('\n')}\n(+ Núcleo)?`)) return;

      const linhas = form.itens.map((it) =>
        `${it.codigo} | ${it.descricao} | Qtd: ${it.qtd} | Cor: ${it.cor || '-'} | Vidro: ${it.corVidro || '-'} | ${brl(it.preco)} | Subtotal: ${brl(toNum(it.qtd) * toNum(it.preco))}`
      ).join('\n');

      const mensagem =
        `PEDIDO Nº ${form.numero || '(novo)'}
Data: ${form.data?.split('-').reverse().join('/')}
Cliente: ${nomeCli}
Representada: ${nomeRep}
Prazo: ${form.prazo || '-'}

ITENS:
${linhas}

Bruto: ${brl(bruto)}
Desconto: ${toNum(form.desconto)}%
Líquido: ${brl(liquido)}
IPI: ${toNum(form.ipi)}% | ST: ${toNum(form.st)}%
TOTAL: ${brl(total)}

Obs: ${form.obs || '-'}`;

      setEnviando(true);
      try {
        const r = await fetch('/api/enviar-pedido', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            assunto: `Pedido nº ${form.numero || ''} - ${nomeCli} - ${nomeRep}`,
            mensagem,
            emails,
          }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { alert('Erro ao enviar: ' + (j.erro || r.status)); return; }
        setForm((f) => ({ ...f, status: 'Enviado' }));
        alert('📧 Enviado para: ' + (j.enviadoPara || []).join(', ') + '\n\nClique em "Salvar pedido" para gravar o status.');
      } catch (e) {
        alert('Erro ao enviar: ' + e.message);
      } finally {
        setEnviando(false);
      }
    }

    return (
      <div>
        <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>
          {form.id ? `✏️ Pedido nº ${form.numero}` : '➕ Novo Pedido'}
        </h2>

        <div style={caixa}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: 12 }}>
            <div>
              <span style={label}>Cliente</span>
              <select style={input} value={form.clienteId} onChange={async (e) => {
                const valor = e.target.value;
                if (form.id && !(await pedirSenha())) return;
                set('clienteId', valor);
              }}>
                <option value="">Selecione...</option>
                {[...clientes].sort((a, b) => nomeCliente(a).localeCompare(nomeCliente(b))).map((c) => (
                  <option key={c._id} value={c._id}>{nomeCliente(c)}</option>
                ))}
              </select>
            </div>
            <div>
              <span style={label}>Representada</span>
              <select style={input} value={form.representadaId}
                onChange={(e) => {
                  if (form.itens.length && !confirm('Trocar a representada apaga os itens. Continuar?')) return;
                  setForm({ ...form, representadaId: e.target.value, itens: [] });
                }}>
                <option value="">Selecione...</option>
                {[...representadas].sort((a, b) => (a.fantasia || '').localeCompare(b.fantasia || '')).map((r) => (
                  <option key={r.id} value={r.id}>{r.fantasia}</option>
                ))}
              </select>
            </div>
            <div>
              <span style={label}>Data</span>
              <input type="date" style={input} value={form.data} onChange={(e) => set('data', e.target.value)} />
            </div>
          </div>
        </div>

        {rep && (
          <div style={caixa}>
            <h3 style={{ color: AZUL, marginTop: 0 }}>
              Itens — {rep.fantasia} {!chave && <small style={{ color: '#888' }}>(sem tabela: digite os itens)</small>}
            </h3>

            {chave ? <BuscaTabela key={chave} chave={chave} onAdd={addItem} /> : <ItemManual onAdd={addItem} />}

            {form.itens.length > 0 && (
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
                <thead style={{ background: AZUL, color: '#fff' }}>
                  <tr><th style={th}>Código</th><th style={th}>Descrição</th><th style={th}>Un</th><th style={th}>Estq</th><th style={th}>Qtd</th><th style={th}>Cor</th><th style={th}>Cor vidro</th><th style={th}>Preço</th><th style={th}>Subtotal</th><th style={th}></th></tr>
                </thead>
                <tbody>
                  {form.itens.map((it, i) => (
                    <tr key={i}>
                      <td style={td}>{it.codigo}</td>
                      <td style={td}>{it.descricao}</td>
                      <td style={td}>{it.unidade}</td>
                      <td style={td}><b style={{ color: AZUL }}>{it.estoque || '—'}</b></td>
                      <td style={td}><input style={{ ...input, width: 80 }} value={it.qtd} onChange={(e) => mudarItem(i, 'qtd', e.target.value)} /></td>
                      <td style={td}><input style={{ ...input, width: 130 }} placeholder="Cor" value={it.cor || ''} onChange={(e) => mudarItem(i, 'cor', e.target.value)} /></td>
                      <td style={td}><input style={{ ...input, width: 130 }} placeholder="Cor do vidro" value={it.corVidro || ''} onChange={(e) => mudarItem(i, 'corVidro', e.target.value)} /></td>
                      <td style={td}><input style={{ ...input, width: 110 }} value={it.preco} onChange={(e) => mudarItem(i, 'preco', e.target.value)} /></td>
                      <td style={td}><b>{brl(toNum(it.qtd) * toNum(it.preco))}</b></td>
                      <td style={td}><button onClick={() => tirarItem(i)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remover</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {rep && (
          <div style={caixa}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 12 }}>
              <div><span style={label}>Prazo de pagamento</span>
                <input style={input} placeholder="Ex.: 28/35/42 dias" value={form.prazo} onChange={(e) => set('prazo', e.target.value)} /></div>
              <div><span style={label}>Desconto (%)</span>
                <input style={input} value={form.desconto ?? 0} onChange={(e) => set('desconto', e.target.value)} /></div>
              <div><span style={label}>IPI (%)</span>
                <input style={input} value={form.ipi ?? 0} onChange={(e) => set('ipi', e.target.value)} /></div>
              <div><span style={label}>ST (%)</span>
                <input style={input} value={form.st ?? 0} onChange={(e) => set('st', e.target.value)} /></div>
              <div><span style={label}>Status</span>
                <select style={input} value={form.status} onChange={(e) => set('status', e.target.value)}>
                  <option>Rascunho</option><option>Enviado</option><option>Faturado</option><option>Cancelado</option>
                </select></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 3fr', gap: 12, marginTop: 12 }}>
              <div><span style={label}>Pago?</span>
                <select style={input} value={form.pago ? 'sim' : 'nao'}
                  onChange={(e) => setForm({ ...form, pago: e.target.value === 'sim', dataPagamento: e.target.value === 'sim' ? (form.dataPagamento || new Date().toISOString().slice(0, 10)) : '' })}>
                  <option value="nao">Não</option><option value="sim">Sim</option>
                </select></div>
              <div><span style={label}>Data do pagamento</span>
                <input type="date" style={input} disabled={!form.pago} value={form.dataPagamento || ''}
                  onChange={(e) => set('dataPagamento', e.target.value)} /></div>
            </div>

            <span style={{ ...label, marginTop: 12 }}>Observações</span>
            <textarea style={{ ...input, minHeight: 70 }} value={form.obs} onChange={(e) => set('obs', e.target.value)} />
            <div style={{ textAlign: 'right', fontSize: 17, marginTop: 12, lineHeight: 1.7 }}>
              <div>Bruto: {brl(bruto)}</div>
              {toNum(form.desconto) > 0 && <div>Desconto ({toNum(form.desconto)}%): − {brl(bruto - liquido)}</div>}
              <div>Líquido: {brl(liquido)}</div>
              {toNum(form.ipi) > 0 && <div>IPI ({toNum(form.ipi)}%): + {brl(ipi)}</div>}
              {toNum(form.st) > 0 && <div>ST ({toNum(form.st)}%): + {brl(st)}</div>}
              <div style={{ fontSize: 28, fontWeight: 800, color: AZUL }}>Total: {brl(total)}</div>
            </div>
          </div>
        )}

        <button onClick={salvar} style={botao(AZUL, '#fff')}>💾 Salvar pedido</button>
        <button onClick={enviarEmail} disabled={enviando} style={botao('#1a8f3c', '#fff')}>
          {enviando ? '⏳ Enviando...' : '📧 Enviar pedido'}
        </button>
        <button onClick={() => setForm(null)} style={botao('#ddd', '#333')}>Cancelar</button>
      </div>
    );
  }

  const corStatus = { Rascunho: '#888', Enviado: '#1e6fd9', Faturado: '#1a8f3c', Cancelado: '#c00' };
  const f = (campo, v) => setFiltro({ ...filtro, [campo]: v });

  const filtrados = [...pedidos]
    .filter((p) => !filtro.texto || norm(`${p.numero} ${p.clienteNome} ${p.representadaNome}`).includes(norm(filtro.texto)))
    .filter((p) => !filtro.status || p.status === filtro.status)
    .filter((p) => !filtro.de || p.data >= filtro.de)
    .filter((p) => !filtro.ate || p.data <= filtro.ate)
    .sort((a, b) => b.id - a.id);

  return (
    <div>
      <h2 style={{ color: AZUL, fontSize: 32, marginTop: 0 }}>Pedidos</h2>
      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setForm(VAZIO())} style={botao(AMARELO, AZUL)}>➕ Novo Pedido</button>
        <button onClick={exportarBackup} style={botao('#ddd', '#333')}>💾 Exportar backup</button>
        <label style={{ ...botao('#ddd', '#333'), display: 'inline-block' }}>
          📂 Importar backup
          <input type="file" accept=".json" onChange={importarBackup} style={{ display: 'none' }} />
        </label>
        <button onClick={enviarDoNavegador} style={botao('#1a8f3c', '#fff')}>☁️ Enviar pedidos do navegador</button>
      </div>

      <div style={caixa}>
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1fr auto', gap: 12, alignItems: 'end' }}>
          <div><span style={label}>🔍 Buscar</span>
            <input style={{ ...input, border: `2px solid ${AZUL}` }} placeholder="Nº, cliente ou representada..."
              value={filtro.texto} onChange={(e) => f('texto', e.target.value)} /></div>
          <div><span style={label}>Status</span>
            <select style={input} value={filtro.status} onChange={(e) => f('status', e.target.value)}>
              <option value="">Todos</option><option>Rascunho</option><option>Enviado</option><option>Faturado</option><option>Cancelado</option>
            </select></div>
          <div><span style={label}>De</span>
            <input type="date" style={input} value={filtro.de} onChange={(e) => f('de', e.target.value)} /></div>
          <div><span style={label}>Até</span>
            <input type="date" style={input} value={filtro.ate} onChange={(e) => f('ate', e.target.value)} /></div>
          <button style={botao('#ddd', '#333')} onClick={() => setFiltro({ texto: '', status: '', de: '', ate: '' })}>Limpar</button>
        </div>
      </div>

      {mostrarLista ? (
        <>
          <p>
            <b>{filtrados.length}</b> de {pedidos.length} pedido(s) · Soma: <b>{brl(filtrados.reduce((s, p) => s + toNum(p.total), 0))}</b>
            {' '}· Faturado: <b>{brl(filtrados.filter((p) => p.status === 'Faturado').reduce((s, p) => s + toNum(p.total), 0))}</b>
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead style={{ background: AZUL, color: '#fff' }}>
              <tr><th style={th}>Nº</th><th style={th}>Data</th><th style={th}>Cliente</th><th style={th}>Representada</th><th style={th}>Total</th><th style={th}>Status</th><th style={th}></th></tr>
            </thead>
            <tbody>
              {filtrados.length === 0 && (
                <tr><td style={{ ...td, textAlign: 'center', color: '#888' }} colSpan={7}>Nenhum pedido encontrado.</td></tr>
              )}
              {filtrados.map((p) => (
                <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => setForm({ ipi: 0, st: 0, pago: false, dataPagamento: '', ...p })}>
                  <td style={td}><b>{p.numero}</b></td>
                  <td style={td}>{p.data?.split('-').reverse().join('/')}</td>
                  <td style={td}>{p.clienteNome}</td>
                  <td style={td}>{p.representadaNome}</td>
                  <td style={td}><b>{brl(p.total)}</b></td>
                  <td style={td}>
                    <span style={{ color: corStatus[p.status], fontWeight: 700 }}>{p.status}</span>
                    {p.pago && <span style={{ color: '#1a8f3c', fontWeight: 700 }}> 💲 Pago</span>}
                  </td>
                  <td style={td}>
                    <button style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}
                      onClick={(e) => { e.stopPropagation(); if (pedirSenha(`excluir o pedido nº ${p.numero}`)) excluir(p.id); }}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p style={{ color: '#666', marginTop: 20 }}>
          🔍 Digite o nome do cliente para ver os pedidos.
        </p>
      )}
    </div>
  );
}
