// Todo texto visivel do site sai daqui. Regras da marca: nunca "Bunker",
// "ahoy", "outro lado", "inside", "Riverside"; nada de travessao; o wordmark
// D.O.C.K. nunca e digitado em titulo (vai o PNG oficial).

export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const CONTACT = {
  email: 'contato@dockbar.com.br',
  whatsapp: '554791564276',
  whatsappLabel: '+55 47 9156-4276',
  instagram: 'dock.bnu',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Itaja%C3%AD%2C+35%2C+Blumenau+-+SC',
  company: 'DOCK PORTO DE EVENTOS LTDA',
  cnpj: '68.343.570/0001-18',
  apiBase: 'https://app.dockbar.com.br',
};

const pt = {
  meta: {
    title: 'DOCK · Pizza bar e música eletrônica em Blumenau',
    description:
      'Listening bar às 18h, pista às 22h. Pizza de fermentação natural e música eletrônica num casarão histórico às margens do Itajaí-Açu, Rua Itajaí, 35, Blumenau.',
  },
  nav: { about: 'A casa', agenda: 'Agenda', menu: 'Cardápio', house: 'O casarão', private: 'Eventos', visit: 'Como chegar', tickets: 'Ingressos' },
  langSwitch: { label: 'Idioma', other: 'EN', otherHref: '/en/' },
  hero: {
    kicker: 'PORT OF ENTRY',
    title: 'A história continua em outra frequência.',
    sub: 'Um novo espaço em um casarão histórico às margens do Itajaí-Açu.',
    days: 'QUI · SEX · SÁB',
    hours: '18H ÀS 5H',
    listening: 'LISTENING BAR 18H',
    club: 'CLUB 22H',
    ctaAgenda: 'Ver agenda',
    ctaVisit: 'Como chegar',
    docLabel: 'DOCUMENTO',
    docValue: 'SITE / B-01',
    terminalLabel: 'TERMINAL',
    terminalValue: 'BLUMENAU - SC',
    statusLabel: 'STATUS',
    statusValue: 'EM OPERAÇÃO',
  },
  about: {
    eyebrow: 'REG. 01 · A CASA',
    title: 'Pizza bar com música eletrônica.',
    lead:
      'Um lugar agradável para escutar música, comer bem e conhecer pessoas. O som é o protagonista: primeiro para ouvir, depois para dançar.',
    blocks: [
      { code: '18H', title: 'Listening bar', text: 'Inspirado nos listening bars japoneses. Som cuidado, volume para conversa, discos escolhidos a dedo.' },
      { code: 'FORNO', title: 'Pizza', text: 'Massa de fermentação natural, saindo do forno a noite toda.' },
      { code: 'BAR', title: 'Drinks', text: 'Carta autoral e clássicos no ritmo da casa.' },
      { code: '22H', title: 'A pista', text: 'Depois, a pista. DJs residentes e convidados até o fim da noite.' },
    ],
    tagline: 'SOUND. CULTURE. COMMUNITY.',
  },
  agenda: {
    eyebrow: 'REG. 02 · AGENDA',
    title: 'Próximas noites',
    loading: 'Carregando a agenda...',
    empty: 'Nenhuma noite anunciada ainda. Acompanhe no Instagram.',
    error: 'Não foi possível carregar a agenda agora. Veja as datas no Instagram.',
    tickets: 'Ingressos',
    age: '+18',
    pastTitle: 'Já passou por aqui',
    instagramCta: 'Seguir @dock.bnu',
  },
  menu: {
    eyebrow: 'REG. 03 · CARDÁPIO',
    title: 'Manifesto de carga',
    lead: 'O que sai do bar e do forno. Preços e disponibilidade na casa.',
    pizzaTitle: 'Pizza de fermentação natural',
    pizzaNote: 'Sabores da casa',
    sections: {
      autorais: 'Autorais',
      drinks: 'Drinks',
      semAlcool: 'Sem álcool',
      doses: 'Doses e licores',
      cervejas: 'Cervejas e chopp',
      soft: 'Soft drinks',
      combos: 'Combos e garrafas',
    },
    combosText: 'Combos de garrafa com 5 Red Bull ou 5 Coca-Cola, e garrafas para a mesa: vodka, gin, rum, whisky e Campari.',
    softText: 'Água com e sem gás, Coca-Cola, Guaraná Antarctica, Sprite, Schweppes, Red Bull e soda.',
  },
  house: {
    eyebrow: 'REG. 04 · O CASARÃO',
    title: 'Um antigo porto. Um novo ponto de encontro.',
    text: [
      'A DOCK ocupa o térreo e o porão do Casarão Jansen e Schmidt, construção do fim do século XIX tombada como patrimônio de Blumenau, na Rua Itajaí, de frente para o rio.',
      'Arcos de tijolo, paredes de pedra e o piso em chevron preto e branco. A pista acontece embaixo dos arcos; lá fora, o Itajaí-Açu e o skyline da cidade.',
    ],
    facts: [
      { k: 'LOTAÇÃO', v: '198 PESSOAS' },
      { k: 'ÁREA', v: '300 M²' },
      { k: 'ESPAÇOS', v: 'TÉRREO · PORÃO · A PISTA' },
    ],
    credit: 'Fotos da festa: @marllonedu',
  },
  private: {
    eyebrow: 'REG. 05 · EVENTOS',
    title: 'Seu evento na DOCK.',
    text: 'Aniversários, lançamentos, festas de marca e eventos fechados. Até 198 pessoas, com o som, o bar e a pizza da casa.',
    whatsapp: 'Chamar no WhatsApp',
    whatsappMessage: 'Olá! Quero fazer um evento na DOCK.',
    email: 'Mandar e-mail',
  },
  visit: {
    eyebrow: 'REG. 06 · COMO CHEGAR',
    title: 'Rua Itajaí, 35.',
    address: ['Rua Itajaí, 35 · Vorstadt', 'Blumenau - SC'],
    hoursTitle: 'Funcionamento',
    hours: ['Quinta, sexta e sábado', '18h às 5h'],
    formatTitle: 'A noite',
    format: ['Listening bar a partir das 18h', 'Club a partir das 22h'],
    ageTitle: 'Entrada',
    age: 'Proibido para menores de 18 anos. Leve documento com foto.',
    maps: 'Abrir no mapa',
  },
  footer: {
    contact: 'Contato',
    follow: 'Instagram',
    rights: 'Todos os direitos reservados.',
  },
};

type Dict = typeof pt;

const en: Dict = {
  meta: {
    title: 'DOCK · Pizza bar and electronic music in Blumenau',
    description:
      'Listening bar from 6 pm, club from 10 pm. Natural-leaven pizza and electronic music in a historic mansion on the banks of the Itajaí-Açu river, Rua Itajaí, 35, Blumenau, Brazil.',
  },
  nav: { about: 'The place', agenda: 'Agenda', menu: 'Menu', house: 'The building', private: 'Events', visit: 'Getting here', tickets: 'Tickets' },
  langSwitch: { label: 'Language', other: 'PT', otherHref: '/' },
  hero: {
    kicker: 'PORT OF ENTRY',
    title: 'History continues on another frequency.',
    sub: 'A new space in a historic mansion on the banks of the Itajaí-Açu river.',
    days: 'THU · FRI · SAT',
    hours: '6 PM TO 5 AM',
    listening: 'LISTENING BAR 6 PM',
    club: 'CLUB 10 PM',
    ctaAgenda: 'See the agenda',
    ctaVisit: 'Getting here',
    docLabel: 'DOCUMENT',
    docValue: 'SITE / B-01',
    terminalLabel: 'TERMINAL',
    terminalValue: 'BLUMENAU - BR',
    statusLabel: 'STATUS',
    statusValue: 'OPERATING',
  },
  about: {
    eyebrow: 'REG. 01 · THE PLACE',
    title: 'Pizza bar with electronic music.',
    lead:
      'A good place to listen to music, eat well and meet people. Sound comes first: first to listen, then to dance.',
    blocks: [
      { code: '6 PM', title: 'Listening bar', text: 'Inspired by Japanese listening bars. Careful sound, volume for conversation, records picked by hand.' },
      { code: 'OVEN', title: 'Pizza', text: 'Natural-leaven dough, out of the oven all night long.' },
      { code: 'BAR', title: 'Drinks', text: 'Signature drinks and classics at the pace of the house.' },
      { code: '10 PM', title: 'The floor', text: 'Then, the dance floor. Resident and guest DJs until the end of the night.' },
    ],
    tagline: 'SOUND. CULTURE. COMMUNITY.',
  },
  agenda: {
    eyebrow: 'REG. 02 · AGENDA',
    title: 'Upcoming nights',
    loading: 'Loading the agenda...',
    empty: 'No nights announced yet. Follow us on Instagram.',
    error: 'The agenda could not be loaded right now. Check the dates on Instagram.',
    tickets: 'Tickets',
    age: '18+',
    pastTitle: 'Already passed through',
    instagramCta: 'Follow @dock.bnu',
  },
  menu: {
    eyebrow: 'REG. 03 · MENU',
    title: 'Cargo manifest',
    lead: 'What comes out of the bar and the oven. Prices and availability at the venue.',
    pizzaTitle: 'Natural-leaven pizza',
    pizzaNote: 'House flavors',
    sections: {
      autorais: 'Signature',
      drinks: 'Drinks',
      semAlcool: 'Alcohol-free',
      doses: 'Shots and liqueurs',
      cervejas: 'Beer and draft',
      soft: 'Soft drinks',
      combos: 'Combos and bottles',
    },
    combosText: 'Bottle combos with 5 Red Bull or 5 Coca-Cola, and bottles for the table: vodka, gin, rum, whisky and Campari.',
    softText: 'Still and sparkling water, Coca-Cola, Guaraná Antarctica, Sprite, Schweppes, Red Bull and soda.',
  },
  house: {
    eyebrow: 'REG. 04 · THE BUILDING',
    title: 'An old port. A new meeting point.',
    text: [
      'DOCK takes the ground floor and the basement of the Jansen e Schmidt mansion, a late 19th-century building listed as Blumenau heritage, on Rua Itajaí, facing the river.',
      'Brick arches, stone walls and a black and white chevron floor. The dance floor lives under the arches; outdoors, the Itajaí-Açu river and the city skyline.',
    ],
    facts: [
      { k: 'CAPACITY', v: '198 PEOPLE' },
      { k: 'AREA', v: '300 M²' },
      { k: 'SPACES', v: 'GROUND FLOOR · BASEMENT · THE FLOOR' },
    ],
    credit: 'Party photos: @marllonedu',
  },
  private: {
    eyebrow: 'REG. 05 · EVENTS',
    title: 'Your event at DOCK.',
    text: 'Birthdays, launches, brand parties and private events. Up to 198 people, with the house sound, bar and pizza.',
    whatsapp: 'Message on WhatsApp',
    whatsappMessage: 'Hi! I would like to host an event at DOCK.',
    email: 'Send an e-mail',
  },
  visit: {
    eyebrow: 'REG. 06 · GETTING HERE',
    title: 'Rua Itajaí, 35.',
    address: ['Rua Itajaí, 35 · Vorstadt', 'Blumenau - SC, Brazil'],
    hoursTitle: 'Opening hours',
    hours: ['Thursday, Friday and Saturday', '6 pm to 5 am'],
    formatTitle: 'The night',
    format: ['Listening bar from 6 pm', 'Club from 10 pm'],
    ageTitle: 'Entry',
    age: 'Over 18 only. Bring a photo ID.',
    maps: 'Open in maps',
  },
  footer: {
    contact: 'Contact',
    follow: 'Instagram',
    rights: 'All rights reserved.',
  },
};

export const DICT: Record<Locale, Dict> = { pt, en };
export const t = (locale: Locale) => DICT[locale];
