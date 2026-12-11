// BIANCOLUCE - Tabela Nov/Dez 2026 - preços SEM impostos
const COR = { BC: 'Branco', PT: 'Preto', MR: 'Marrom Corten', OV: 'Ouro Velho' };

// [codigo, produto, medidas, cor, ipi%, preco, estoque]
const L = [];
const add = (c, p, m, cor, ipi, preco, est) => L.push([c, p, m, cor, ipi, preco, est]);
const cores = (c, p, m, ipi, preco, est) =>
  Object.entries(est).forEach(([s, e]) => add(`${c} ${s}`, p, m, COR[s] || s, ipi, preco, e));

// Destaques
add('AC508G', 'Arandela Clássica Arles Grande - Vidro Fosco', 'C330 L270 A650mm', 'Preto Fosco', 15, 553.41, 'Jan');
add('AC508M', 'Arandela Clássica Arles Média - Vidro Fosco', 'C330 L230 A550mm', 'Preto Fosco', 15, 389.07, 'Jan');
add('AC507G', 'Arandela Clássica Remy Grande - Vidro Martelado', 'C410 L300 A760mm', 'Preto Fosco', 15, 678.15, 'Jan');
add('AC507M', 'Arandela Clássica Remy Média - Vidro Martelado', 'C320 L245 A620mm', 'Preto Fosco', 15, 443.52, 'Jan');
add('AC2874-2', 'Arandela Clássica Grande Longue - Vidro Canelado', 'C235 L200 A800mm', 'Black Café', 15, 572.00, '219');
add('AC2874-2/60', 'Arandela Clássica Grande Longue - Vidro Canelado', 'C235 L200 A600mm', 'Black Café', 15, 448.00, '40');
add('AC937P', 'Arandela Moderna Longue Fit', 'C200 L150 A370mm', 'Black Café', 15, 218.00, 'Mar');
add('AC937T', 'Pendente Moderno Longue Fit', 'C350 L150mm', 'Black Café', 15, 218.00, '63');
add('AC2836-L', 'Arandela Clássica Grande Carré - Vidro Transp.', 'C360 L240 A550mm', 'Marrom', 15, 603.90, '5dia');
add('PM060', 'Pendente Moderno Ring', 'Ø75 A75cm', 'Prateado', 15, 149.00, '29');
add('PM075CR', 'Pendente Moderno Star', 'Ø55 A55cm', 'Prateado', 15, 199.00, '15');
add('PD533', 'Pendente Line / 4', '70x8cm', 'Preto e Dourado', 0, 307.00, '2');
add('AM388', 'Arandela Tube PAR11', '18x9x16cm', 'Dourado', 0, 104.00, '3');
add('PD339', 'Pendente Sunshine 120 hastes', 'Ø68cm', 'Dourado', 0, 645.00, '2');
add('AE433', 'Arandela Vintage Pico s/ cúpula', '20x6x14cm', 'Preto', 0, 72.00, '10');
add('AE434', 'Arandela Vintage Midi s/ cúpula', '37x6x16cm', 'Preto', 0, 88.00, '2');
add('AE435', 'Arandela Vintage Magna s/ cúpula', '38x6x15cm', 'Preto', 0, 88.00, '20');
add('PB012/1 CR', 'Pendente Avulso Tulip', 'Ø12 A17,5cm', 'Cromado', 15, 59.00, '1');
add('PB012/3 CR', 'Pendente Trio Tulip', '3x Ø12 A17,5cm', 'Cromado', 15, 159.00, '19');
add('PB012/3 DO', 'Pendente Trio Tulip', '3x Ø12 A17,5cm', 'Dourado', 15, 159.00, '12');
add('PL001/1', 'Arandela Trancoso Simples - Rattan', 'L21 A25 P14cm', 'Bege', 15, 59.00, '48');
add('PL001/2', 'Arandela Trancoso Dupla - Rattan', 'L32 A40 P14cm', 'Bege', 15, 129.00, '74');
add('PL004BC', 'Pendente Caraíva Branco', 'Ø40 A24cm', 'Bege e Branco', 15, 99.00, '44');
add('PL004PT', 'Pendente Caraíva Preto', 'Ø40 A24cm', 'Bege e Preto', 15, 99.00, '32');

// Lustres de cristal
add('MT11-03A', 'Lustre Maria Tereza 3 Braços - Cristal K9', 'Ø52 A53cm', 'Âmbar', 15, 150.00, '46');
add('MT11-06T', 'Lustre Maria Tereza 6 Braços - Cristal K9', 'Ø59 A66cm', 'Transparente', 15, 200.00, '1');
add('MT11-08A', 'Lustre Maria Tereza 8 Braços - Cristal K9', 'Ø69 A66cm', 'Âmbar', 15, 350.00, 'SLin');
add('MT11-12T', 'Lustre Maria Tereza 12 Braços - Cristal K9', 'Ø100 A80cm', 'Transparente', 15, 500.00, '61');
add('C062-14', 'Lustre Cristal Imperial Belvedere 14 lâmp.', 'Ø62 A70,5cm', 'Transparente', 15, 998.00, '18');
add('C050-14', 'Lustre Cristal K9 14 lâmp.', '', 'Transparente', 15, 790.00, '29');
add('P145-6', 'Plafon de Cristal Grisel 6 lâmp.', 'Ø45 A167cm', 'Transparente', 15, 378.00, '26');
add('P145-8', 'Plafon de Cristal Grisel 8 lâmp.', 'Ø45 A200cm', 'Transparente', 15, 429.00, '19');

// Linha Estância
add('AE30', 'Arandela Braço em L - Laura', 'A17 L12 C18cm', 'Marrom Corten', 0, 77.74, '29');
add('AE31', 'Arandela Braço Curvo - Sara', 'A14 L12 C26cm', 'Marrom Corten', 0, 104.10, '3');
add('AE28', 'Arandela Tocheiro', 'A56 L12 C17cm', 'Marrom Corten/Dourada', 0, 130.45, '8');
add('AE26', 'Arandela Curva Chapéu Fechado - Valência', 'A47 L18 C39cm', 'Marrom Corten', 0, 202.92, '1');
add('AE39', 'Pendente Chapéu Fechado - Valência', 'Ø18 A18cm', 'Marrom Corten', 0, 132.86, '10');
add('AE27', 'Arandela Dupla - Estância', 'A47 L38 C31cm', 'Marrom Corten', 0, 247.20, '27');
add('AE34', 'Lustre 6 Braços - Estância', 'Ø57 A50cm', 'Marrom Corten', 0, 823.90, '5');
add('AE52', 'Lustre 5 Braços - Toledo (cúpulas diferentes)', 'Ø52 A58cm', 'Preto', 15, 703.00, 'Cons');
add('AE33', 'Arandela Curva Chapéu Aberto s/ Grade - Factory', 'A25 L25 C43cm', 'Marrom Corten', 0, 160.76, '3');
add('AE32', 'Arandela Curva Chapéu Aberto c/ Grade - Factory', 'A37 L25 C43cm', 'Marrom Corten', 0, 169.98, '3');
add('AE37', 'Pendente Chapéu Aberto s/ Grade - Factory (cabo)', 'Ø25 A9cm', 'Marrom Corten', 0, 143.63, '2');
add('AE35', 'Pendente Chapéu Aberto s/ Grade - Factory (corrente)', 'Ø25 A9cm', 'Marrom Corten', 0, 196.34, '0');
add('AE36', 'Pendente Chapéu Aberto c/ Grade - Factory (cabo)', 'Ø25 A21cm', 'Marrom Corten', 0, 169.98, '8');
add('AE38', 'Pendente Chapéu Aberto c/ Grade - Factory (corrente)', 'Ø25 A21cm', 'Marrom Corten', 0, 222.69, '4');

// Linha Moderna
add('AM899P', 'Arandela Moderna Dover - Vidro Aqualux', 'A270 L135 C170mm', 'Preto Fosco', 15, 218.00, '61');
add('AM124P', 'Arandela Moderna Berlim', 'A300 L130 C160mm', 'Preto Fosco', 15, 165.00, '386');
add('AM124T', 'Pendente Moderno Berlim', 'A300 Ø130mm', 'Preto Fosco', 15, 165.00, '97');
add('AM400P', 'Arandela Quatro Faces - Bristol', 'A350 L170 C160mm', 'Preto Fosco', 15, 202.00, '105');
add('AM990P', 'Arandela Moderna Tube', 'A210 L90 C124mm', 'Preto Fosco', 15, 188.00, '186');
add('AM990T', 'Pendente Moderno Tube', 'A220 Ø110mm', 'Preto Fosco', 15, 188.00, '58');
add('AM602P', 'Arandela Sextavada - London', 'A290 L152 C180mm', 'Preto Fosco', 15, 393.30, '17');
add('AM602T', 'Pendente Sextavado - London', 'A250 Ø152mm', 'Preto Fosco', 15, 393.30, '92');
add('AM402P-P', 'Arandela Quatro Faces - London Bisotê', 'A248 L140 C135mm', 'Preto Fosco', 15, 336.60, '155');
add('AM402T-M', 'Pendente Quatro Faces - London Bisotê', 'A227 Ø180mm', 'Preto Fosco', 15, 421.20, '62');
add('AM307P', 'Arandela Moderna York', 'A260 L100 C140mm', 'Preto Fosco/Dourado', 15, 336.60, '149');

// Linha Prime / Clássica / Colonial
add('AC583P-G', 'Arandela Clássica Liège Grande - Vidro Murano', 'C400 L300 A710mm', 'Preto/Dourado', 15, 1020.00, '241');
add('AC583P-M', 'Arandela Clássica Liège Média - Vidro Murano', 'C300 L240 A550mm', 'Preto/Dourado', 15, 624.00, '265');
add('AC201C-XG', 'Balizador de Muro Lille Extra-grande', 'A1180 Ø410mm', 'Preto Fosco', 15, 2577.76, '39');
add('AC201P-G PT', 'Arandela Clássica Lille Grande - Bisotê', 'C39,5 L29 A68cm', 'Preto Fosco', 15, 491.70, '298');
add('AC201P-G OV', 'Arandela Clássica Lille Grande - Bisotê', 'C39,5 L29 A68cm', 'Ouro Velho', 15, 503.00, '12');
add('AC201P-M PT', 'Arandela Clássica Lille Média - Bisotê', 'C24,5 L19,5 A56cm', 'Preto Fosco', 15, 217.80, '462');
add('AC201P-M OV', 'Arandela Clássica Lille Média - Bisotê', 'C24,5 L19,5 A56cm', 'Ouro Velho', 15, 223.30, 'Mar');
add('AC201T-M', 'Pendente Clássico Lille Médio - Bisotê', 'Ø19,5 A46cm', 'Preto Fosco', 15, 199.10, '104');
add('AC201P-P PT', 'Arandela Clássica Lille Pequena - Bisotê', 'C21,5 L15 A50cm', 'Preto Fosco', 15, 174.90, '1185');
add('AC201P-P/B PT', 'Arandela Lille Pequena p/ Baixo - Bisotê', 'C21,5 L15 A50cm', 'Preto Fosco', 15, 174.90, '438');
add('AC201P-P OV', 'Arandela Clássica Lille Pequena - Bisotê', 'C21,5 L15 A50cm', 'Ouro Velho', 15, 179.30, '292');
add('AC201P-P/B OV', 'Arandela Lille Pequena p/ Baixo - Bisotê', 'C21,5 L15 A50cm', 'Ouro Velho', 15, 179.30, '796');
add('AC201T-P PT', 'Pendente Clássico Lille Pequeno - Bisotê', 'Ø15 A40cm', 'Preto Fosco', 15, 146.30, '240');
add('AC201T-P OV', 'Pendente Clássico Lille Pequeno - Bisotê', 'Ø15 A40cm', 'Ouro Velho', 15, 150.70, '280');
add('AC809P', 'Arandela Clássica Cannes - Vidro Fosco', 'C24 L18 A38cm', 'Ouro Velho', 15, 197.00, '37');
add('AC809T', 'Pendente Clássico Cannes - Vidro Fosco', 'Ø18 A34cm', 'Ouro Velho', 15, 197.00, 'SLin');
add('AC243P-P', 'Arandela Clássica Royan - Vidro Martelado', 'C21 L16 A40cm', 'Ouro Velho', 15, 197.00, '40');
add('AC243T-P', 'Pendente Clássico Royan - Vidro Martelado', 'Ø16 A37cm', 'Ouro Velho', 15, 197.00, '68');
add('AC803P', 'Arandela Clássica Paris - Fosco Canelado', 'C23 L18 A39cm', 'Preto Fosco', 15, 214.00, '3');
add('AC803T', 'Pendente Clássico Paris - Fosco Canelado', 'Ø18 A37cm', 'Preto Fosco', 15, 214.00, '230');
add('AC252P-G', 'Arandela Clássica Orleans Grande - Martelado', 'A57 L29 C33cm', 'Marrom', 15, 676.00, 'Mar');
add('AC252P-P', 'Arandela Clássica Orleans - Martelado', 'C22,5 L18,5 A36cm', 'Marrom', 15, 190.00, '25');
add('AC252T', 'Pendente Clássico Orleans - Martelado', 'Ø18,5 A33cm', 'Marrom', 15, 179.00, '4');
add('AC265P', 'Arandela Clássica Bordeaux - Bisotê', 'C22,5 L20,5 A41cm', 'Preto Fosco', 15, 215.00, 'SLin');
add('AC211P-P', 'Arandela Clássica Lyon Pequena - Bisotê', 'C25 L20,5 A48cm', 'Preto Fosco', 15, 215.00, '5dia');
add('AC211T-P', 'Pendente Clássico Lyon Pequeno - Bisotê', 'Ø20,5 A40cm', 'Preto Fosco', 15, 182.00, '16');
add('AC205P', 'Arandela Clássica Tours - Bisotê', 'C22 L16,5 A46cm', 'Preto Fosco', 15, 172.50, '80');
add('AC205T', 'Pendente Clássico Tours - Bisotê', 'Ø16,5 A38cm', 'Preto Fosco', 15, 172.50, '5dia');
add('AC804P', 'Arandela Clássica Rodez - Vidro Âmbar', 'C21 L18 A33cm', 'Ouro Velho', 15, 163.90, '39');
cores('AC202P', 'Arandela Clássica Cassis - Vidro Canelado', 'C19 L15 A34cm', 15, 76.23, { PT: '410', OV: '879' });
cores('AC210P', 'Arandela Clássica Toulouse - Vidro Murano', 'C19,5 L16,5 A31cm', 15, 91.30, { PT: '1437', OV: '26' });
cores('AC210T', 'Pendente Clássico Toulouse - Vidro Murano', 'Ø16,5 A27,5cm', 15, 89.10, { PT: '310', OV: '170' });
cores('AC277K', 'Arandela Colonial Meia Cara Nimes', 'C11,5 L24 A43cm', 15, 90.20, { PT: '235', BC: '93' });
add('AC277K OV', 'Arandela Colonial Meia Cara Nimes', 'C11,5 L24 A43cm', 'Ouro Velho', 15, 93.95, '69');
add('AC271K', 'Arandela Colonial Meia Cara Niort', 'C9,5 L17,5 A35cm', 'Ouro Velho', 15, 90.20, '64');
cores('AC203P', 'Arandela Clássica Nancy (só cx fechada)', 'C20 L15 A34cm', 15, 68.61, { BC: '331', PT: '739' });
add('AC203P OV', 'Arandela Clássica Nancy (só cx fechada)', 'C20 L15 A34cm', 'Ouro Velho', 15, 70.66, '456');
cores('AC203T', 'Pendente Clássico Nancy (só cx fechada)', 'Ø15 A30cm', 15, 68.61, { PT: '427', BC: '98' });
add('AC203T OV', 'Pendente Clássico Nancy (só cx fechada)', 'Ø15 A30cm', 'Ouro Velho', 15, 70.66, '88');
add('AC204XG', 'Arandela Clássica Nice Extra Grande', 'C430 L320 A680mm', 'Preto Fosco', 15, 435.60, '36');
add('AC204G', 'Arandela Clássica Nice Grande', 'C420 L280 A600mm', 'Preto Fosco', 15, 386.10, 'Jan');
add('AC204T-XG', 'Pendente Clássico Nice Extra Grande', 'Ø320 A600mm', 'Preto Fosco', 15, 336.60, '79');
add('AC204P-M PT', 'Arandela Clássica Nice Média', 'C25,5 L19 A42cm', 'Preto', 15, 123.75, '378');
add('AC204P-M OV', 'Arandela Clássica Nice Média', 'C25,5 L19 A42cm', 'Ouro Velho', 15, 128.60, '527');
add('AC204T-M PT', 'Pendente Clássico Nice Médio', 'Ø19 A42cm', 'Preto', 15, 123.75, 'Mar');
add('AC204T-M OV', 'Pendente Clássico Nice Médio', 'Ø19 A42cm', 'Ouro Velho', 15, 128.60, '78');
cores('AC204P', 'Arandela Clássica Nice (p/ cima)', 'C20 L15 A35cm', 15, 74.80, { BC: '186', PT: '1607' });
add('AC204P OV', 'Arandela Clássica Nice', 'C20 L15 A35cm', 'Ouro Velho', 15, 77.00, '1265');
add('AC204P BP', 'Arandela Clássica Nice', 'C20 L15 A35cm', 'Branco Provençal', 15, 77.00, '532');
add('AC204P MC', 'Arandela Clássica Nice', 'C20 L15 A35cm', 'Marrom Brown Coffee', 15, 77.00, '132');
cores('AC204P/B', 'Arandela Clássica Nice (p/ baixo)', 'C20 L15 A35cm', 15, 74.80, { BC: '96', PT: '?' });
add('AC204P/B OV', 'Arandela Clássica Nice (p/ baixo)', 'C20 L15 A35cm', 'Ouro Velho', 15, 77.00, '332');
cores('AC204T', 'Pendente Clássico Nice', 'Ø15 A33cm', 15, 74.80, { BC: '216', PT: '794' });
add('AC204T OV', 'Pendente Clássico Nice', 'Ø15 A33cm', 'Ouro Velho', 15, 77.00, '367');

// Postes e cabeças de poste
add('AC211C-M', 'Cabeça de Poste Lyon Média - Bisotê', 'Ø23,5 A50cm', 'Preto Fosco', 15, 203.50, '5dia');
add('AC201C-G', 'Cabeça de Poste Lille Grande - Bisotê', 'Ø29 A60cm', 'Preto Fosco', 15, 398.20, '39');
add('AC201C-M', 'Cabeça de Poste Lille Média - Bisotê', 'Ø19,5 A49cm', 'Preto Fosco', 15, 203.50, '5dia');
add('PC201/1-M', 'Poste Clássico Lille 2,40m', 'Larg. 23cm', 'Preto', 9.75, 886.15, '5dia');
add('PC201/2-M PT', 'Poste Clássico Lille 2,50m 2 Braços', 'L83 P23cm', 'Preto', 9.75, 1119.56, '29');
add('PC201/2-M OV', 'Poste Clássico Lille 2,50m 2 Braços', 'L83 P23cm', 'Ouro Velho', 9.75, 1141.56, '7');
add('PC508/1', 'Poste Clássico 2,5m 1 Luminária Arles', 'Base 260mm', 'Preto Fosco', 9.75, 1050.50, '26');
add('PC508/2', 'Poste Clássico 2,75m 2 Braços Arles', 'Larg. 680mm', 'Preto Fosco', 9.75, 1598.30, '31');
add('PC507/2', 'Poste Clássico 2,75m 2 Braços Remy', 'Larg. 700mm', 'Preto Fosco', 9.75, 1665.40, '58');
add('PC204/1-PQ', 'Poste Jardim 1,0m Base Trabalhada - Nice', '', 'Preto', 9.75, 293.60, '5dia');
add('PC204/1-PQL', 'Poste Jardim 1,0m Base Reta - Nice', '', 'Preto', 9.75, 218.00, '126');
add('PC204/1', 'Poste 2,00m - Nice', '', 'Preto', 9.75, 829.89, 'Mar');
add('PC204/1-M', 'Poste 2,38m - Nice', '', 'Preto', 9.75, 870.00, '91');
add('PC204/2 PT', 'Poste 2,10m 2 Braços - Nice', '', 'Preto', 9.75, 975.33, 'Mar');
add('PC204/2 OV', 'Poste 2,10m 2 Braços - Nice', '', 'Ouro Velho', 9.75, 993.67, '9');
add('PC204/2-M', 'Poste 2,48m 2 Braços - Nice', '', 'Preto', 9.75, 1090.00, '86');
add('PC204/1-XG', 'Poste Clássico 2,6m 1 Luminária Nice', 'Base 260mm', 'Preto Fosco', 9.75, 967.90, '52');
add('9954', 'Poste Reto 1,00m (encaixe 60mm)', '', 'Preto', 0, 122.66, '12');
add('5770', 'Poste Reto 1,50m (encaixe 60mm)', '', 'Preto', 0, 164.37, '18');
add('5789', 'Poste Reto 2,00m (encaixe 60mm)', '', 'Preto', 0, 197.85, '11');
add('5797', 'Suporte Clássico p/ Muro (redutor 60mm)', '', 'Preto', 0, 49.01, '18');
add('1800', 'Poste 2 Arcos B-10 1,75m s/ vidro', '', 'Preto', 0, 264.14, '3');
add('1820', 'Poste 2 Arcos B-15 2,00m s/ vidro', '', 'Preto', 0, 316.22, '3');
add('1825', 'Poste 2 Arcos B-15 2,50m s/ vidro', '', 'Preto', 0, 338.55, '4');
add('1715', 'Poste Reto Decorativo B-10 1,50m s/ vidro', '', 'Preto', 0, 146.02, '8');
add('1720', 'Poste Reto Decorativo B-15 2,00m s/ vidro', '', 'Preto', 0, 182.85, '12');
add('1725', 'Poste Reto Decorativo B-15 2,50m s/ vidro', '', 'Preto', 0, 220.98, '8');

// Balizadores e embutidos de jardim
add('PB001-60', 'Poste Balizador Urban LED 4,7W 2700K', 'A600 L90 C140mm', 'Preto', 9.75, 258.00, '210');
add('PB002-30x2', 'Poste Balizador Axis Duo LED 2x3W 2700K', 'A300 L110 C100mm', 'Preto', 9.75, 218.00, '180');
add('1525', 'Poste Jardim Dalila 0,25m', '', 'Preto', 0, 145.65, '0');
add('1550', 'Poste Jardim Dalila 0,50m', '', 'Preto', 0, 160.34, '14');
add('1575', 'Poste Jardim Dalila 0,75m', '', 'Preto', 0, 177.46, '14');
add('1600', 'Poste Jardim Dalila 1,00m', '', 'Preto', 0, 207.78, '0');
add('BZ602W/1', 'Balizador Piso/Parede 1 Facho LED 2W', 'Ø60 A90mm', 'Preto', 9.75, 38.61, '588');
add('BZ602W/4', 'Balizador Piso/Parede 4 Fachos LED 2W', 'Ø60 A90mm', 'Preto', 9.75, 38.61, '829');
add('ES16100', 'Embutido de Solo IP67 PAR16', 'Ø100 A115mm', 'Preto', 9.75, 64.50, '695');
add('EP6090', 'Espeto para Jardim', 'Ø65 C90mm', 'Preto', 9.75, 57.22, '2310');
add('EP6090/50', 'Espeto para Jardim c/ Haste 500mm', 'Ø65 C90mm', 'Preto', 9.75, 76.90, '410');

// Arandelas externas / internas
cores('1265', 'Arandela Turim 1 Facho Quadrada c/ Vidro', 'A110 L110 C70mm', 0, 49.04, { BC: '38', PT: '68', MR: '148' });
cores('1265/2', 'Arandela Turim 2 Fachos Quadrada c/ Vidro', 'A210 L110 C70mm', 0, 65.95, { BC: '37', PT: '20', MR: '32' });
cores('AM879', 'Arandela Siena 1 Foco', 'A78 L68 C92mm', 15, 51.59, { BC: '97', PT: '160', MR: '71' });
cores('AM1579/2', 'Arandela Siena 2 Focos', 'A150 L68 C92mm', 15, 82.39, { BC: '69', PT: '127', MR: '148' });
cores('FC-3210', 'Luminária Sobrepor Tartaruga c/ Grade', 'A85 C210 L105mm', 15, 26.00, { BC: '4261', PT: '7667' });
cores('FC-4188', 'Luminária Sobrepor Tartaruga Grande Redonda c/ Grade', 'A85 C173 L185mm', 15, 26.00, { BC: '1324', PT: '1918' });
cores('1212', 'Arandela Triangular - Vidro Fosco', '', 0, 70.42, { BC: '36', PT: '29', MR: '24' });
cores('1213', 'Arandela Retangular 5 Vidros', '', 0, 72.48, { BC: '20', PT: '35', MR: '3' });
cores('1069', 'Arandela Arco p/ B-10 (s/ globo)', '', 0, 60.26, { BC: '57', PT: '20' });
cores('1070', 'Arandela Arco p/ B-15 (s/ globo)', '', 0, 76.11, { BC: '9', PT: '5' });
cores('1077', 'Arandela Bola p/ B-10 (s/ globo)', '', 0, 48.28, { BC: '18', PT: '95' });
add('7601', 'Arandela Firenze Quadrada 1 Rebatedor', 'A210 L125 C75mm', 'Branco', 0, 50.38, '25');
add('7401', 'Arandela Firenze Redonda 1 Rebatedor', 'A210 L125 C85mm', 'Branco', 0, 50.38, '23');
add('7602', 'Arandela Firenze Quadrada 2 Rebatedores', 'A275 L125 C75mm', 'Branco', 0, 54.89, '25');
cores('DM27', 'Balizador Redondo Sobrepor c/ Grade IP65', '', 15, 9.03, { BC: '411', PT: '8' });

// Spots / trilhos / plafons
cores('1200/1', 'Spot Foco Alumínio 1 Lâmp. PAR20', '', 0, 31.05, { BC: '70', MR: '8', PT: '8' });
cores('1200/2', 'Spot Foco Alumínio 2 Lâmp. PAR20', '', 0, 62.10, { BC: '22', MR: '14', PT: '36' });
add('1200/3', 'Trilho Spots Foco Alumínio 3 Lâmp.', 'P160 L520 A140mm', 'BC/PT/MR', 0, 109.73, '0');
add('1200/4', 'Trilho Spots Foco Alumínio 4 Lâmp.', 'P160 L620 A140mm', 'BC/PT/MR', 0, 139.59, '0');
cores('3010/1', 'Spot Alumínio 1 Lâmp. PAR20', '', 0, 26.14, { BC: '204', MR: '26', PT: '83' });
cores('3010/2', 'Spot Alumínio 2 Lâmp. PAR20', '', 0, 52.27, { BC: '37', MR: '23', PT: '40' });
cores('3016/1', 'Spot Alumínio 1 Lâmp. PAR16', 'P115 L120 A115mm', 0, 26.14, { BC: '0', MR: '3', PT: '0' });
cores('3016/2', 'Spot Alumínio 2 Lâmp. PAR16', 'P115 L170 A115mm', 0, 52.27, { BC: '0', MR: '36', PT: '0' });
cores('3016/3', 'Trilho Spots Alumínio 3 Lâmp. PAR16', 'P115 L520 A115mm', 0, 104.42, { BC: '5', MR: '2', PT: '8' });
cores('3016/4', 'Trilho Spots Alumínio 4 Lâmp. PAR16', 'P115 L620 A115mm', 0, 135.76, { BC: '5', MR: '3', PT: '2' });
cores('6120', 'Spot c/ Aro p/ PAR20', '', 0, 45.03, { BC: '11', PT: '20' });
cores('6170', 'Spot p/ AR-70', '', 0, 76.63, { BC: '26', PT: '11' });
cores('7111', 'Spot p/ AR-111', '', 0, 76.63, { BC: '4', PT: '1' });
cores('7676', 'Plafon Quadrado Fox PAR16/AR70', 'A65 L76 C76mm', 0, 39.33, { BC: '62', MR: '28', PT: '45' });
cores('7610', 'Plafon Quadrado Fox PAR20', 'A110 L76 C76mm', 0, 43.44, { BC: '12', MR: '18', PT: '0' });

// Embutidos - outlet
add('6020', 'Embutido Móvel p/ PAR20', '', 'BC/PT', 0, 43.69, '0');
cores('6070', 'Embutido Móvel p/ AR-70', '', 0, 55.61, { BC: '11', PT: '10' });
add('6111', 'Embutido Móvel p/ AR-111', '', 'BC/PT', 0, 55.61, '0');
cores('RD865', 'Embutido Móvel Redondo Dicróica GU10', 'Ø85 nicho 65mm', 0, 16.82, { BC: '55', PT: '128' });
cores('QD886', 'Embutido Quadrado Móvel Dicróica GU10', '', 0, 17.71, { BC: '297', PT: '234' });
add('7014', 'Embutido Fixo Dicróica MR16 Redondo', '51mm', 'Espelhado', 15, 11.98, '440');
add('2400W30', 'Embutido Redondo PL 115mm (E-27)', 'Nicho 95mm', 'Branco', 15, 6.53, '60');

// Soquetes, peças e acessórios
add('GU-5,3', 'Soquete GU 5,3 p/ Dicróica c/ Rabicho (F5045)', '', '', 15, 0.42, '');
add('GLB1020F', 'Globo 10x20 Fosco Jateado', '', '', 0, 53.13, '0');
add('GLB1020P', 'Globo 10x20 PVC', '', '', 0, 26.75, '0');
add('GLB1528F', 'Globo 15x28 Fosco Jateado', '', '', 0, 79.47, '0');
add('GLB1530P', 'Globo 15x30 PVC', '', '', 0, 52.56, '102');
add('NIP20', 'Niple 20mm p/ Blanc', '', '', 0, 1.24, 'Suf');
add('NIP25', 'Niple 25mm', '', '', 0, 1.31, 'Suf');
add('NIP30', 'Niple 30mm', '', '', 0, 1.43, 'Suf');
add('NIP35', 'Niple 35mm p/ Spot', '', '', 0, 1.52, 'Suf');
add('NIP40', 'Niple 40mm', '', '', 0, 1.64, 'Suf');
add('NIP50', 'Niple 50mm', '', '', 0, 1.82, 'Suf');
add('NIP500', 'Niple 500mm', '', '', 0, 24.29, '');
add('PORCAM10', 'Porca M10 10mm', '', '', 0, 0.65, 'Suf');
add('TRAVM10', 'Travessa M10', '', '', 0, 1.80, 'Suf');
add('CUP81312', 'Cúpula p/ Lustre 8x13xH12cm c/ Pinça', '', 'Bege', 0, 39.47, '');
add('DRV912', 'Driver 9-12W p/ Painel LED', '', '', 9.75, 8.22, '');
add('DRV1824', 'Driver 18-24W p/ Painel LED', '', '', 9.75, 13.25, '');
add('VDDALILA', 'Vidro Dalila Cristal', '', '', 0, 43.43, '');
add('VDTART34', 'Vidro Tartaruga FC 3/4', '', '', 15, 8.41, '');
add('VDTART3M', 'Vidro Tartaruga FC 3M/4M', '', '', 15, 14.43, '');
add('VDTART1035', 'Vidro Tartaruga 1035', '', '', 15, 19.74, '');
add('VDPROJ150', 'Vidro Projetor H 150 C', '', '', 0, 23.43, '');
add('VDZEUS1', 'Vidro Arandela Zeus/1', '', '', 0, 31.36, '');
add('VDZEUS2', 'Vidro Arandela Zeus/2', '', '', 0, 35.42, '');

export const BIANCOLUCE = L.map(([codigo, produto, medidas, cor, ipi, preco, estoque]) => ({
  codigo, produto, medidas, unidade: 'UN', preco, estoque, ipi,
  obs: [cor, `IPI ${String(ipi).replace('.', ',')}%`].filter(Boolean).join(' · '),
}));
