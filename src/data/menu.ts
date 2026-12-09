// Cardapio do site, SEM preco (decisao de 08/12/2026: preco muda na maquininha).
// Fonte: o PDF do cardapio atualizado enviado em 09/12/2026. Composicoes copiadas
// da carta; nunca inventar receita. Cerveja: a casa nao tem Budweiser nem Sol,
// so Amstel no lugar das duas (09/12/2026), mesmo que a carta impressa ainda liste.

type Item = { name: string; pt?: string; en?: string };

export const AUTORAIS: Item[] = [
  { name: 'LOW FREQUENCY', pt: 'Whisky Jim Beam, maracujá, limão siciliano, xarope de mel e angostura', en: 'Jim Beam whisky, passion fruit, lemon, honey syrup and angostura' },
  { name: 'DOCK 43', pt: 'Licor 43, Sprite e bitter de laranja', en: 'Licor 43, Sprite and orange bitters' },
  { name: 'DOCKMEISTER', pt: 'Jägermeister, blue curaçau, Sprite e limão', en: 'Jägermeister, blue curaçao, Sprite and lime' },
];

export const HERO_DRINKS: Item[] = [
  { name: 'AMORA SPRITZ', pt: 'Gin, espumante e soda artesanal de amora e capim limão', en: 'Gin, sparkling wine and craft blackberry and lemongrass soda' },
  { name: 'TROPICAL PITANGA', pt: 'Vodka e soda de pitanga, abacaxi e limão', en: 'Vodka with pitanga, pineapple and lime soda' },
  { name: 'LONDON MULE', pt: 'Gin e ginger ale', en: 'Gin and ginger ale' },
  { name: 'PENICILLIN', pt: 'Whisky e soda de gengibre, mel e limão', en: 'Whisky with ginger, honey and lemon soda' },
  { name: 'PALOMA', pt: 'Tequila e soda de grapefruit', en: 'Tequila and grapefruit soda' },
];

export const DRINKS: Item[] = [
  { name: 'BPM', pt: 'Vodka, licor de amaretto, licor de laranja, creme de cacau e limão tahiti', en: 'Vodka, amaretto, orange liqueur, crème de cacao and lime' },
  { name: 'COSMOPOLITAN', pt: 'Vodka, licor de laranja, limão tahiti e xarope de cranberry', en: 'Vodka, orange liqueur, lime and cranberry syrup' },
  { name: 'MOSCOW MULE', pt: 'Vodka, xarope de açúcar, limão tahiti, xarope de gengibre e espuma cítrica', en: 'Vodka, sugar syrup, lime, ginger syrup and citrus foam' },
  { name: 'EFEITO BORBOLETA', pt: 'Cachaça artesanal, limão tahiti, purê de framboesa, xarope de canela e mel', en: 'Craft cachaça, lime, raspberry purée, cinnamon syrup and honey' },
  { name: 'JÄGER BOMB', pt: 'Licor Jägermeister, limão tahiti e Red Bull', en: 'Jägermeister, lime and Red Bull' },
  { name: 'APEROL SPRITZ', pt: 'Aperol, espumante e água com gás', en: 'Aperol, sparkling wine and soda water' },
  { name: 'BELMONTE', pt: 'Gin, maracujá, limão siciliano, xarope de gengibre, pimenta rosa e água tônica', en: 'Gin, passion fruit, lemon, ginger syrup, pink pepper and tonic water' },
  { name: 'BLUE EYES', pt: 'Rum, licor curaçau, purê de abacaxi, limão tahiti e espuma de coco', en: 'Rum, curaçao, pineapple purée, lime and coconut foam' },
  { name: 'BOURBON MULE', pt: 'Whisky bourbon, xarope de canela, limão tahiti, gengibre, espuma cítrica e mel', en: 'Bourbon, cinnamon syrup, lime, ginger, citrus foam and honey' },
  { name: 'FITZGERALD', pt: 'Gin, limão siciliano, xarope de açúcar e angostura', en: 'Gin, lemon, sugar syrup and angostura' },
  { name: 'FRIDA', pt: 'Gin, Aperol, maracujá, limão tahiti, anis estrelado, angostura e água tônica', en: 'Gin, Aperol, passion fruit, lime, star anise, angostura and tonic water' },
  { name: 'GIN TÔNICA', pt: 'Gin, limão tahiti, xarope de gengibre e água tônica', en: 'Gin, lime, ginger syrup and tonic water' },
  { name: 'MARGARITA', pt: 'Tequila, licor de laranja, limão tahiti e xarope de açúcar', en: 'Tequila, orange liqueur, lime and sugar syrup' },
  { name: 'NEGRONI', pt: 'Gin, Campari e vermouth', en: 'Gin, Campari and vermouth' },
  { name: 'STRAWBERRY', pt: 'Gin ou vodka, purê de morango, limão tahiti, hortelã e água tônica', en: 'Gin or vodka, strawberry purée, lime, mint and tonic water' },
  { name: 'WHISKY SOUR', pt: 'Whisky bourbon, limão tahiti, xarope de açúcar, angostura e albumina', en: 'Bourbon, lime, sugar syrup, angostura and egg white' },
  { name: 'JACK COKE', pt: "Whisky Jack Daniel's, Coca-Cola e limão siciliano", en: "Jack Daniel's, Coca-Cola and lemon" },
  { name: 'BOURBON FRESH', pt: 'Whisky bourbon, abacaxi, limão tahiti, xarope de açúcar e hortelã', en: 'Bourbon, pineapple, lime, sugar syrup and mint' },
  { name: 'FIREBALL GINGER', pt: 'Licor Fireball, limão, xarope de gengibre e água com gás', en: 'Fireball, lime, ginger syrup and soda water' },
  { name: 'CUBA LIBRE', pt: 'Rum Bacardi Gold, Coca-Cola e limão', en: 'Bacardi Gold rum, Coca-Cola and lime' },
];

export const SEM_ALCOOL: Item[] = [
  { name: 'TROPICAL PITANGA', pt: 'Soda de pitanga e suco de limão', en: 'Pitanga soda and lime juice' },
  { name: 'CAJU FRESH', pt: 'Soda de caju, suco de limão e hortelã', en: 'Cashew fruit soda, lime juice and mint' },
  { name: 'MOSCOW ZERO', pt: 'Xarope de gengibre, limão tahiti e espuma cítrica', en: 'Ginger syrup, lime and citrus foam' },
  { name: 'SODA ITALIANA', pt: 'Consulte os sabores', en: 'Ask for the flavors' },
  { name: 'HERO DRINKS', pt: 'Todos os Hero Drinks também na versão sem álcool', en: 'Every Hero Drink also comes alcohol-free' },
];

export const DOSES: Item[] = [
  { name: 'VODKA SKYY · ABSOLUT' },
  { name: 'GIN BOMBAY' },
  { name: 'RUM BACARDI' },
  { name: 'CAMPARI' },
  { name: 'TEQUILA JOSÉ CUERVO' },
  { name: "WHISKY RED LABEL · JIM BEAM · JACK DANIEL'S" },
  { name: "FIREBALL · JÄGERMEISTER · JACK DANIEL'S HONEY · LICOR 43" },
  { name: 'TRIO JÄGER · TRIO FIREBALL' },
];

export const GARRAFAS: Item[] = [
  { name: 'VODKA SKYY · ABSOLUT' },
  { name: 'RUM BACARDI' },
  { name: 'GIN BOMBAY' },
  { name: 'JÄGERMEISTER · FIREBALL' },
  { name: "WHISKY RED LABEL · JACK DANIEL'S" },
];

export const CERVEJAS: Item[] = [
  { name: 'CHOPP PILSEN · IPA · ESPECIAL' },
  { name: 'AMSTEL' },
  { name: 'HEINEKEN · HEINEKEN ZERO · HEINEKEN ULTIMATE' },
  { name: 'BALDE 6 UN · AMSTEL · HEINEKEN · ULTIMATE' },
];

export const PIZZAS: Item[] = [
  { name: 'MARGHERITA', pt: 'Mozzarella, mozzarella de búfala, tomate cereja e manjericão', en: 'Mozzarella, buffalo mozzarella, cherry tomato and basil' },
  { name: 'CALABRESA', pt: 'Mozzarella, calabresa e parmesão', en: 'Mozzarella, calabrese sausage and parmesan' },
  { name: 'PEPPERONI', pt: 'Mozzarella e pepperoni', en: 'Mozzarella and pepperoni' },
  { name: 'BRIE', pt: 'Mozzarella, brie e geleia de pimenta', en: 'Mozzarella, brie and pepper jelly' },
  { name: 'SARDEGNA', pt: 'Molho de tomate, presunto di Parma, burrata, pesto e manjericão', en: 'Tomato sauce, Parma ham, burrata, pesto and basil' },
  { name: 'CARNE SECA', pt: 'Mozzarella, carne seca, queijo coalho, salsinha e catupiry', en: 'Mozzarella, dried beef, coalho cheese, parsley and catupiry' },
  { name: 'COSTELA', pt: 'Mozzarella, costela desfiada, queijo coalho, salsinha e catupiry', en: 'Mozzarella, pulled beef rib, coalho cheese, parsley and catupiry' },
  { name: 'ALLA ZUCCHINI', pt: 'Mozzarella, abobrinha, alho frito, mozzarella de búfala e manjericão', en: 'Mozzarella, zucchini, fried garlic, buffalo mozzarella and basil' },
  { name: 'VEGETARIANA', pt: 'Mozzarella, brócolis, tomate cereja, champignon e cream cheese', en: 'Mozzarella, broccoli, cherry tomato, mushroom and cream cheese' },
  { name: 'VEGANA', pt: 'Molho de tomate, abobrinha, berinjela, tomate cereja e manjericão', en: 'Tomato sauce, zucchini, eggplant, cherry tomato and basil' },
];

export const COOKIES: string[] = ['NUTELLA', 'LEITE NINHO COM NUTELLA', 'RED', 'CARAMELO SALGADO', 'KINDER'];
