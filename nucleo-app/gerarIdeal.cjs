const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('TABELA Ideal_nº 39 - 01-12-26.xlsx');
const rows = XLSX.utils.sheet_to_json(wb.Sheets['Plan1'], { header: 1, defval: null });

const num = v => {
  if (v === null || v === '' || v === '-') return null;
  const n = parseFloat(String(v).replace(',', '.'));
  return isNaN(n) ? null : Math.round(n * 100) / 100;
};
const txt = v => (v ? String(v).replace(/\s+/g, ' ').trim() : '');
const q = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const mais10 = p => Math.round(p * 110) / 100;

const SECOES = ['ARANDELAS','PENDENTES','PLAFONS','LANTERNAS DE CHÃO','POSTES E BALIZADORES','ESPETOS','EMBUTIDOS','VIDROS AVULSOS, GOMOS E BOCAS'];

// Transparente usa o mesmo código do leitoso (cor escolhida no pedido)
const UNIR = { '5009': '5008', '5043': '5042' };
const GLOBOS = ['5008', '5042'];

// Código único para itens avulsos (cor/tampa/cano escolhidos no pedido)
function codigoAvulso(c, desc) {
  const D = desc.toUpperCase();
  const mat = /ALUM/.test(c.toUpperCase() + D) ? 'ALU' : 'ACO';
  if (c.startsWith('BOCA')) {
    const tam = (c.match(/BOCA\s*(\d+)/) || [])[1];
    return { cod: `BOCA-${tam}-${mat}`, extra: '' };
  }
  if (c.startsWith('GOMO')) {
    const mod = /P-84/.test(D) ? '84' : /PA-91/.test(D) ? '91' : '83';
    return { cod: `GOMO-${mod}-${mat}`, extra: '' };
  }
  const m = c.match(/^(\d+)\s*(?:\(([^)]*)\))?/);
  if (m) {
    const multi = (c.match(/\d{4}/g) || []).length > 1;
    return { cod: m[1], extra: multi ? '' : (m[2] || '') };
  }
  return { cod: c, extra: '' };
}

let avulsos = false;
const linhas = [], semPreco = [], vistos = new Set();

for (const r of rows.slice(8)) {
  // Título de seção em qualquer coluna (células mescladas)
  const secao = r.map(txt).find(v => SECOES.includes(v));
  if (secao) { avulsos = secao.startsWith('VIDROS'); linhas.push(`  // ===== ${secao} =====`); continue; }

  const [, , codigo, materia, descricao, soquete, preco, ov] = r;
  if (!codigo) continue;
  const c = txt(codigo);
  if (c === 'CÓDIGO' || c.startsWith('OBSERVAÇÕES')) continue;

  let cod = c, desc;
  if (avulsos) {
    const a = codigoAvulso(c, txt(descricao));
    cod = UNIR[a.cod] || a.cod;
    desc = GLOBOS.includes(cod)
      ? txt(descricao).replace(/\b(LEITOSO|TRANSPARENTE)\s*/gi, '').trim()
      : [txt(descricao), GLOBOS.includes(cod) ? '' : a.extra.toUpperCase()]
          .filter(v => v && !/LEITOSO|TRANSPARENTE/i.test(v)).join(' - ');
  } else {
    desc = [txt(descricao), txt(materia)].filter(Boolean).join(' - ');
  }

  const p = num(preco) ?? num(ov); // PMT vazio -> usa OV
  if (p === null) { semPreco.push(c); continue; }

  if (vistos.has(cod)) continue;
  vistos.add(cod);

  // Vidros/globos: sem OV | Bocas/gomos: +10% | Demais: coluna OV ou +10%
  const metal = /^(BOCA|GOMO)/.test(cod);
  const pOV = avulsos ? (metal ? mais10(p) : null) : (num(ov) ?? mais10(p));

  linhas.push(`  [${q(cod)}, ${q(desc)}, ${q(avulsos ? '' : txt(soquete))}, ${p.toFixed(2)}, ${pOV === null ? 'null' : pOV.toFixed(2)}],`);
}

const saida = `// Ideal - Tabela nº 39 - vigente 05/01/2026
// [código, descrição, soquete, preço, preço OV]
const L = [
${linhas.join('\n')}
];

export const produtosIdeal = L.map(([codigo, produto, soquete, preco, precoOV]) => ({
  codigo, produto: produto.toUpperCase(), medidas: soquete, unidade: 'UN', preco, precoOV, obs: '-', estoque: '',
}));
`;

fs.writeFileSync('src/produtosIdeal.js', saida);
console.log(`✅ ${linhas.filter(l => l.startsWith('  [')).length} produtos gerados`);
if (semPreco.length) console.log('⚠️ Sem preço:', semPreco.join(', '));
