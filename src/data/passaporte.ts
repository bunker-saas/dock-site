// Carimbos no passaporte: artistas de fora que passaram pela cabine da DOCK.
// Fonte: o nome do evento na Pensa, as postagens do @dock.bnu (lidas em 09/12/2026)
// e as correcoes do Muryel no mesmo dia (Adnan e brasileiro; Cesare e italiano).
// So entra origem que a casa publicou; nunca deduzir pelo nome do artista.
// `date` e o dia da noite (YYYY-MM-DD): liga o carimbo ao flyer da agenda.

export type Stamp = {
  date: string;
  artist: string;
  code: string; // ISO 3166 de 2 letras, vai grande no carimbo
  country: { pt: string; en: string };
  from?: { pt: string; en: string };
  note: { pt: string; en: string };
};

export const STAMPS: Stamp[] = [
  {
    date: '2026-09-12',
    artist: 'Cesare vs Disorder',
    code: 'IT',
    country: { pt: 'Itália', en: 'Italy' },
    note: { pt: 'Abertura da casa. Residente do D-Edge', en: 'Opening night. D-Edge resident' },
  },
  {
    date: '2026-10-17',
    artist: 'Antoine SY',
    code: 'FR',
    country: { pt: 'França', en: 'France' },
    note: { pt: 'Kematiky 10 anos', en: 'Kematiky 10 years' },
  },
  {
    date: '2026-10-30',
    artist: 'Denis Kaznacheev',
    code: 'RU',
    country: { pt: 'Rússia', en: 'Russia' },
    note: { pt: 'Garage 12 anos', en: 'Garage 12 years' },
  },
  {
    date: '2026-11-14',
    artist: 'Seb G',
    code: 'PY',
    country: { pt: 'Paraguai', en: 'Paraguay' },
    from: { pt: 'Assunção', en: 'Asunción' },
    note: { pt: 'Live set, cofundador da Hyperdrive', en: 'Live set, Hyperdrive co-founder' },
  },
  {
    date: '2026-11-21',
    artist: 'Adnan Sharif',
    code: 'BR',
    country: { pt: 'Brasil', en: 'Brazil' },
    from: { pt: 'radicado em San Francisco', en: 'based in San Francisco' },
    note: { pt: 'Fundador da Forward SF, residente do D-EDGE', en: 'Forward SF founder, D-EDGE resident' },
  },
  {
    date: '2026-12-05',
    artist: 'Vivi Seixas',
    code: 'BR',
    country: { pt: 'Brasil', en: 'Brazil' },
    note: { pt: 'Filha de Raul Seixas. House, Chicago e Electro, com a Intelectro', en: "Raul Seixas's daughter. House, Chicago and Electro, with Intelectro" },
  },
];
