// Cardapio do site, SEM preco (decisao de 08/12/2026: preco muda na Eyemobile).
// Fonte: a carta oficial "Manifesto de Carga" (bar/.others/cardapio/DOCK_CARTA_FEED_0*.png).
// Composicoes copiadas da carta; nunca inventar receita. Pizza: so o nome do
// catalogo do sistema (sem receita registrada).

type Item = { code: string; name: string; pt?: string; en?: string };

export const AUTORAIS: Item[] = [
  { code: 'DRK018', name: 'DOCK 43', pt: 'Licor 43, Sprite e bitter de laranja', en: 'Licor 43, Sprite and orange bitters' },
  { code: 'DRK019', name: 'LOW FREQUENCY', pt: 'Whisky Jim Beam, maracujá, limão siciliano, xarope de mel e angostura', en: 'Jim Beam whisky, passion fruit, lemon, honey syrup and angostura' },
];

export const DRINKS: Item[] = [
  { code: 'DRK001', name: 'BPM', pt: 'Vodka, licor de amaretto, licor de laranja, creme de cacau e limão tahiti', en: 'Vodka, amaretto, orange liqueur, crème de cacao and lime' },
  { code: 'DRK002', name: 'COSMOPOLITAN', pt: 'Vodka, licor de laranja, limão tahiti e xarope de cranberry', en: 'Vodka, orange liqueur, lime and cranberry syrup' },
  { code: 'DRK003', name: 'MOSCOW MULE', pt: 'Vodka, xarope de açúcar, limão tahiti, xarope de gengibre e espuma cítrica', en: 'Vodka, sugar syrup, lime, ginger syrup and citrus foam' },
  { code: 'DRK004', name: 'EFEITO BORBOLETA', pt: 'Cachaça artesanal, limão tahiti, purê de framboesa, xarope de canela e mel', en: 'Craft cachaça, lime, raspberry purée, cinnamon syrup and honey' },
  { code: 'DRK005', name: 'JÄGER BOMB', pt: 'Licor Jägermeister, limão tahiti e Red Bull', en: 'Jägermeister, lime and Red Bull' },
  { code: 'DRK006', name: 'APEROL SPRITZ', pt: 'Aperol, espumante e água com gás', en: 'Aperol, sparkling wine and soda water' },
  { code: 'DRK007', name: 'BELMONTE', pt: 'Gin, maracujá, limão siciliano, xarope de gengibre, pimenta rosa e água tônica', en: 'Gin, passion fruit, lemon, ginger syrup, pink pepper and tonic water' },
  { code: 'DRK008', name: 'BLUE EYES', pt: 'Rum, licor curaçau, purê de abacaxi, limão tahiti e espuma de coco', en: 'Rum, curaçao, pineapple purée, lime and coconut foam' },
  { code: 'DRK009', name: 'BOURBON MULE', pt: 'Whisky bourbon, xarope de canela, limão tahiti, gengibre, espuma cítrica e mel', en: 'Bourbon, cinnamon syrup, lime, ginger, citrus foam and honey' },
  { code: 'DRK010', name: 'FITZGERALD', pt: 'Gin, limão siciliano, xarope de açúcar e angostura', en: 'Gin, lemon, sugar syrup and angostura' },
  { code: 'DRK011', name: 'FRIDA', pt: 'Gin, Aperol, maracujá, limão tahiti, anis estrelado, angostura e água tônica', en: 'Gin, Aperol, passion fruit, lime, star anise, angostura and tonic water' },
  { code: 'DRK012', name: 'GIN TÔNICA', pt: 'Gin, limão tahiti, xarope de gengibre e água tônica', en: 'Gin, lime, ginger syrup and tonic water' },
  { code: 'DRK013', name: 'MARGARITA', pt: 'Tequila, licor de laranja, limão tahiti e xarope de açúcar', en: 'Tequila, orange liqueur, lime and sugar syrup' },
  { code: 'DRK014', name: 'NEGRONI', pt: 'Gin, Campari e vermouth', en: 'Gin, Campari and vermouth' },
  { code: 'DRK015', name: 'OASIS', pt: 'Rum ouro, Licor 43, xarope de avelã, limão siciliano e café', en: 'Gold rum, Licor 43, hazelnut syrup, lemon and coffee' },
  { code: 'DRK016', name: 'STRAWBERRY', pt: 'Gin ou vodka, purê de morango, limão tahiti, hortelã e água tônica', en: 'Gin or vodka, strawberry purée, lime, mint and tonic water' },
  { code: 'DRK017', name: 'WHISKY SOUR', pt: 'Whisky bourbon, limão tahiti, xarope de açúcar, angostura e albumina', en: 'Bourbon, lime, sugar syrup, angostura and egg white' },
  { code: 'DRK020', name: 'JACK COKE', pt: "Whisky Jack Daniel's, Coca-Cola e limão siciliano", en: "Jack Daniel's, Coca-Cola and lemon" },
  { code: 'DRK021', name: 'JACK FRESH', pt: "Whisky Jack Daniel's, abacaxi, limão tahiti, xarope de açúcar e hortelã", en: "Jack Daniel's, pineapple, lime, sugar syrup and mint" },
  { code: 'DRK022', name: 'FIREBALL GINGER', pt: 'Licor Fireball, limão, xarope de gengibre e água com gás', en: 'Fireball, lime, ginger syrup and soda water' },
];

export const SEM_ALCOOL: Item[] = [
  { code: 'DRK023', name: 'TROPICAL PITANGA', pt: 'Soda de pitanga e suco de limão', en: 'Pitanga soda and lime juice' },
  { code: 'DRK024', name: 'CAJU FRESH', pt: 'Soda de caju, suco de limão e hortelã', en: 'Cashew fruit soda, lime juice and mint' },
];

export const DOSES: Item[] = [
  { code: 'DOS', name: 'VODKA SKYY · ABSOLUT' },
  { code: 'DOS', name: 'GIN BOMBAY' },
  { code: 'DOS', name: 'RUM BACARDI' },
  { code: 'DOS', name: 'CAMPARI' },
  { code: 'DOS', name: 'TEQUILA JOSÉ CUERVO' },
  { code: 'DOS', name: "WHISKY RED LABEL · JIM BEAM · JACK DANIEL'S" },
  { code: 'LIC', name: 'AMARETTO · JÄGERMEISTER · LICOR 43' },
  { code: 'LIC', name: "FIREBALL · JACK DANIEL'S HONEY" },
  { code: 'CMB', name: 'TRIO JÄGER · TRIO FIREBALL' },
];

export const CERVEJAS: Item[] = [
  { code: 'CER', name: 'HEINEKEN · HEINEKEN ZERO' },
  { code: 'CER', name: 'BUDWEISER · SOL PREMIUM' },
  { code: 'CER', name: 'CHOPP PILSEN · IPA · ESPECIAL' },
  { code: 'CMB', name: 'BALDE HEINEKEN (5 UN)' },
];

export const PIZZAS: string[] = [
  'MARGHERITA',
  'CALABRESA',
  'PEPPERONI',
  'CARNE SECA',
  'COSTELA',
  'BRIE',
  'SARDEGNA',
  'ALLA ZUCCHINI',
  'VEGETARIANA',
  'VEGANA',
];
