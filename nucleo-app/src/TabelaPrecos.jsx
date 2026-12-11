import { useState, useEffect } from 'react';
import produtosAcvent from './produtosAcvent';
import { produtosArs } from './produtosArs';
import CadastroProdutos from './CadastroProdutos';
import { useProdutos } from './useProdutos';
import { ARTELUSTRES } from "./produtosArtelustres";
import * as DadosBianco from './biancoluceDados';
import { produtosFelluz } from './produtosFelluz';

import { produtosJbLustres } from './produtosJbLustres';
import { produtosIdeal } from './produtosIdeal';

const BIANCOLUCE = DadosBianco.BIANCOLUCE || DadosBianco.default || Object.values(DadosBianco)[0] || [];

const AZUL = '#0d3c8f';
const AMARELO = '#ffc107';

export const REPRESENTADAS = {
  acvent: { titulo: 'Acvent', iniciais: produtosAcvent },
  ars: { titulo: 'Ars', iniciais: produtosArs },
  artelustres: { titulo: 'Artelustres', iniciais: ARTELUSTRES },
  biancoluce: { titulo: 'Biancoluce', iniciais: BIANCOLUCE },
  felluz: { titulo: 'Felluz', iniciais: produtosFelluz },
  jblustres: { titulo: 'JB Lustres', iniciais: produtosJbLustres },
    ideal: { titulo: 'Ideal', iniciais: produtosIdeal },

};

function useSalvo(chave, inicial) {
  const [valor, setValor] = useState(() => {
    const s = localStorage.getItem(chave);
    return s ? JSON.parse(s) : inicial;
  });
  useEffect(() => localStorage.setItem(chave, JSON.stringify(valor)), [chave, valor]);
  return [valor, setValor];
}

function Consulta({ chave, titulo, iniciais }) {
  const [produtos] = useProdutos(chave, iniciais);
  const [busca, setBusca] = useState('');
  const [unidades, setUnidades] = useSalvo('unidades_v1', ['UN']);
  const [unidadePorProduto, setUnidadePorProduto] = useSalvo('unidadeProduto_v1', {});
  const [novaUnidade, setNovaUnidade] = useState('');

  const adicionarUnidade = () => {
    const u = novaUnidade.trim().toUpperCase();
    if (!u || unidades.includes(u)) return;
    setUnidades([...unidades, u]);
    setNovaUnidade('');
  };

  const filtrados = produtos.filter((p) =>
    (p.codigo + ' ' + p.produto).toLowerCase().includes(busca.toLowerCase())
  );

  const celula = { padding: '14px 12px', textAlign: 'left' };
  const k = (p) => chave + '_' + p.codigo;

  return (
    <div>
      <h2 style={{ color: AZUL, fontSize: 30, borderBottom: `4px solid ${AMARELO}`, paddingBottom: 10 }}>
        Tabela de Preços - {titulo}
      </h2>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', margin: '20px 0' }}>
        <input placeholder="Buscar produto..." value={busca} onChange={(e) => setBusca(e.target.value)}
          style={{ padding: 12, width: 400, border: `2px solid ${AZUL}`, borderRadius: 6 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          <input placeholder="Nova unidade (ex: CX)" value={novaUnidade}
            onChange={(e) => setNovaUnidade(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && adicionarUnidade()}
            style={{ padding: 12, width: 180, border: `2px solid ${AZUL}`, borderRadius: 6 }} />
          <button onClick={adicionarUnidade}
            style={{ padding: '12px 18px', background: AMARELO, color: AZUL, border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>
            + Adicionar
          </button>
        </div>
      </div>

      <p style={{ color: AZUL }}>{filtrados.length} produto(s) · Unidades: {unidades.join(', ')}</p>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
        <thead style={{ background: AZUL, color: '#fff' }}>
          <tr>
            <th style={celula}>Código</th><th style={celula}>Produto</th>
            <th style={celula}>Medidas</th><th style={celula}>Unidade</th><th style={celula}>Preço</th>
          </tr>
        </thead>
        <tbody>
          {filtrados.map((p, i) => (
            <tr key={p.codigo + i} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={celula}>{p.codigo}</td>
              <td style={celula}>{p.produto}</td>
              <td style={celula}>{p.medidas || '-'}</td>
              <td style={celula}>
                <select value={unidadePorProduto[k(p)] || p.unidade || 'UN'}
                  onChange={(e) => setUnidadePorProduto({ ...unidadePorProduto, [k(p)]: e.target.value })}
                  style={{ padding: 6, border: `1px solid ${AZUL}`, borderRadius: 4 }}>
                  {unidades.map((u) => <option key={u}>{u}</option>)}
                </select>
              </td>
              <td style={celula}>
                {p.preco != null && p.preco !== '' ? Number(p.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TabelaPrecos() {
  const [rep, setRep] = useState('acvent');
  const [modo, setModo] = useState('consulta');
  const atual = REPRESENTADAS[rep];

  const btn = (ativo) => ({
    padding: '10px 18px', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer',
    background: ativo ? AMARELO : AZUL, color: ativo ? AZUL : '#fff',
  });

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
        <select value={rep} onChange={(e) => setRep(e.target.value)}
          style={{ padding: 10, border: `2px solid ${AZUL}`, borderRadius: 6, fontWeight: 700, color: AZUL }}>
          {Object.entries(REPRESENTADAS).map(([id, r]) => <option key={id} value={id}>{r.titulo}</option>)}
        </select>
        <button style={btn(modo === 'consulta')} onClick={() => setModo('consulta')}>Consultar</button>
        <button style={btn(modo === 'cadastro')} onClick={() => setModo('cadastro')}>Cadastro</button>
      </div>

      {modo === 'consulta'
        ? <Consulta key={rep} chave={rep} titulo={atual.titulo} iniciais={atual.iniciais} />
        : <CadastroProdutos key={rep} chave={rep} titulo={atual.titulo} iniciais={atual.iniciais} />}
    </div>
  );
}
