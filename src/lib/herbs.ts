export interface Herb {
  id: number;
  slug: string;
  name: string;
  scientificName: string;
  subtitle: string;
  image: {
    url: string;
    aiHint: string;
  };
  activePrinciples: { name: string; description: string }[];
  therapeuticUses: {
    gynecological: string[];
    skin: string[];
  };
  spiritualUses: {
    energeticCleansing: string[];
  };
}

export const herbs: Herb[] = [
  {
    id: 1,
    slug: 'folha-de-goiaba',
    name: 'Folha de Goiaba',
    scientificName: 'Psidium guajava',
    subtitle: 'A guardiã do útero e da pele feminina',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'guava leaf',
    },
    activePrinciples: [
      { name: 'Taninos', description: 'efeito adstringente e antimicrobiano' },
      { name: 'Flavonoides', description: 'ação antioxidante e cicatrizante' },
      { name: 'Óleos essenciais', description: 'antifúngico e anti-inflamatório' },
      { name: 'Ácido gálico', description: 'antisséptico natural' },
    ],
    therapeuticUses: {
      gynecological: [
        'Corrimentos vaginais',
        'Candidíase',
        'Coceiras e inflamações',
        'Recuperação pós-parto',
      ],
      skin: [
        'Tratamento de acnes',
        'Coceiras e micoses',
        'Equilibra oleosidade',
      ],
    },
    spiritualUses: {
      energeticCleansing: [
        'Remove energias densas',
        'Cura do útero e feminino',
        'Reconexão com a terra',
        'Rituais pós-menstruação',
        'Reprograma memórias uterinas',
      ],
    },
  }
];