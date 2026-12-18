import { useState, useEffect } from 'react';

import Clientes from './Clientes';
import Representadas from './Representadas';
import TabelaPrecos from './TabelaPrecos';
import { clientes } from './clientesData';
import { representadas } from './representadasData';
import Pedidos from './Pedidos';
import Relatorios from './relatorios';
import { supabase } from './supabase';


const AZUL = '#0B3D91';
const AMARELO = '#FFC20E';

function contar(chave, padrao) {
  try {
    const salvos = JSON.parse(localStorage.getItem(chave) || 'null');
    return Array.isArray(salvos) ? salvos.length : padrao.length;
  } catch {
    return padrao.length;
  }
}

export default function App() {
  const [tela, setTela] = useState('painel');
  const [totalPedidos, setTotalPedidos] = useState(0);

  // Conta os pedidos no Supabase sempre que abrir o Painel
  useEffect(() => {
    if (tela !== 'painel') return;
    supabase
      .from('pedidos')
      .select('*', { count: 'exact', head: true })
      .then(({ count, error }) => {
        if (!error) setTotalPedidos(count ?? 0);
        else console.error('Erro ao contar pedidos:', error);
      });
  }, [tela]);

  const menu = [
    { id: 'painel', nome: 'Painel' },
    { id: 'clientes', nome: 'Clientes' },
    { id: 'representadas', nome: 'Representadas' },
    { id: 'tabelas', nome: 'Tabelas' },
    { id: 'pedidos', nome: 'Pedidos' },
    { id: 'relatorios', nome: 'Relatórios' },
  ];

  const cards = [
    { titulo: 'Clientes', valor: contar('clientes_v2', clientes), tela: 'clientes' },
    { titulo: 'Representadas', valor: contar('representadas_v1', representadas), tela: 'representadas' },
    { titulo: 'Pedidos', valor: totalPedidos, tela: 'pedidos' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', background: '#F4F6FA' }}>
      <aside style={{ width: 260, background: AZUL, color: '#fff', padding: 24 }}>
        <h1 style={{ color: AMARELO, margin: 0, fontSize: 34 }}>Núcleo</h1>
        <p style={{ marginTop: 4, marginBottom: 40 }}>Representação</p>
        {menu.map((m) => (
          <button
            key={m.id}
            onClick={() => setTela(m.id)}
            style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '14px 18px',
              marginBottom: 10, border: 'none', borderRadius: 8, fontSize: 18, cursor: 'pointer',
              background: tela === m.id ? AMARELO : 'transparent',
              color: tela === m.id ? AZUL : '#fff', fontWeight: tela === m.id ? 700 : 400,
            }}
          >
            {m.nome}
          </button>
        ))}
      </aside>

      <main style={{ flex: 1, padding: 40, overflow: 'auto' }}>
        {tela === 'painel' && (
          <>
            <h2 style={{ color: AZUL, fontSize: 36, margin: 0 }}>Painel</h2>
            <p style={{ fontSize: 20, color: '#444' }}>Bem-vindo, Eduardo!</p>
            <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 30 }}>
              {cards.map((c) => (
                <div
                  key={c.titulo}
                  onClick={() => setTela(c.tela)}
                  style={{ background: '#fff', borderLeft: `8px solid ${AMARELO}`, borderRadius: 12, padding: 30, boxShadow: '0 2px 8px #0001', cursor: 'pointer' }}
                >
                  <span style={{ color: '#555', fontSize: 18 }}>{c.titulo}</span>
                  <strong style={{ display: 'block', color: AZUL, fontSize: 40 }}>{c.valor}</strong>
                </div>
              ))}
            </section>
          </>
        )}
        {tela === 'clientes' && <Clientes />}
        {tela === 'representadas' && <Representadas />}
        {tela === 'tabelas' && <TabelaPrecos />}
        {tela === 'pedidos' && <Pedidos />}
        {tela === 'relatorios' && <Relatorios />}
      </main>
    </div>
  );
}
