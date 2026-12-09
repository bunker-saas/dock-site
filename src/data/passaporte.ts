// Carimbos no passaporte: artistas de fora que passaram pela cabine da DOCK.
// Fonte: o nome do evento na Pensa e as postagens do @dock.bnu (lidas em 09/12/2026).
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
    code: 'US',
    country: { pt: 'Estados Unidos', en: 'United States' },
    from: { pt: 'San Francisco', en: 'San Francisco' },
    note: { pt: 'Fundador da Forward SF, residente do D-EDGE', en: 'Forward SF founder, D-EDGE resident' },
  },
  {
    date: '2026-12-05',
    artist: 'Vivi Seixas',
    code: 'BR',
    country: { pt: 'Brasil', en: 'Brazil' },
    note: { pt: 'House, Chicago e Electro, com a Intelectro', en: 'House, Chicago and Electro, with Intelectro' },
  },
];
