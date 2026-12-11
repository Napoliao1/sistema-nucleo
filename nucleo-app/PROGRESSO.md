# PROGRESSO — nucleo-app

**Última atualização:** 10/12/2026

## Sobre o sistema
- Sistema de pedidos para representação comercial (React + Vite).
- Roda em: http://127.0.0.1:5173
- Para ligar: abrir o VS Code > Terminal > `npm run dev`
- Os dados ficam no **localStorage** do Chrome, no endereço 127.0.0.1:5173.

## ✅ Concluído hoje
- [x] Sistema ligado e funcionando.
- [x] Backup completo dos dados gerado pelo Console do Chrome.
- [x] Backup conferido: **400.574 caracteres**, com representadas, clientes e pedidos.
- [x] Arquivo salvo em: `BACKUP NÚCLEO/backup-completo 10-12-26.json`
- [x] Confirmado: os pedidos atuais são **apenas de teste**.

## 💾 Dados salvos no backup
- `pedidos_v2`: 1 pedido de teste (nº 1, 3 IRMÃOS / LUSTRES IDEAL, R$ 4.445,00, Rascunho).
- `representadas_v1`: ARTELUSTRES, ACVENT, BIANCALUCE, SUM WAY, KIN COMPANY, FELLUZ e outras.
- Clientes e demais cadastros.

## 🛠️ Comando de backup (colar no Console do Chrome, com o sistema aberto)
```javascript
{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);d[k]=localStorage.getItem(k)}const b=document.createElement('a');b.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));b.download='backup-completo.json';b.click();}
```
> ⚠️ Colar só **uma vez**. Se aparecer o erro "already declared", recarregue a página com F5.

## 🚀 PRÓXIMO PASSO PRINCIPAL: migrar o sistema para a nuvem
**Objetivo:** não depender mais do Windows nem do PC ligado. Acessar pelo PC, celular ou tablet.

**Ferramentas (plano gratuito):**
- **Vercel**: deixa o site no ar (ex.: `nucleo-app.vercel.app`).
- **Supabase**: banco de dados online, com login e backup automático.

**Etapas:**
- [ ] 1. Criar uma conta no GitHub e enviar o projeto para lá.
- [ ] 2. Criar uma conta no Supabase e montar as tabelas (pedidos, clientes, representadas).
- [ ] 3. Trocar o localStorage pelo Supabase no código.
- [ ] 4. Importar o `backup-completo 10-12-26.json` para o banco online.
- [ ] 5. Criar o login (só o Eduardo acessa).
- [ ] 6. Publicar na Vercel e testar no PC e no celular.

## 📋 Pendências secundárias
- [ ] Apagar os pedidos de teste e começar a cadastrar pedidos reais (de preferência já na nuvem).
- [ ] Opcional: Google Drive para computador sincronizando a pasta `BACKUP NÚCLEO`, como cópia extra.
- [ ] ~~Atalho `ligar-sistema.bat`~~: não será necessário depois da migração.

## ⚠️ Lembretes até a migração
- **Não limpar** os dados de navegação do Chrome, porque isso apaga os pedidos.
- Use sempre o **mesmo navegador** e o **mesmo endereço** (127.0.0.1:5173).
- Faça backup antes de começar a migração.
