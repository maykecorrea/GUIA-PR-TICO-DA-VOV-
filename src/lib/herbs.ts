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
    hair?: string[];
  };
  spiritualUses: {
    energeticCleansing: string[];
    archetypes?: string[];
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
  },
  {
    id: 2,
    slug: 'folha-de-mamao',
    name: 'Folha de Mamão',
    scientificName: 'Carica papaya',
    subtitle: 'O remédio da força vital, da desintoxicação e da reconstrução',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'papaya leaf',
    },
    activePrinciples: [
      { name: 'Papaína e quimopapaína', description: 'enzimas digestivas potentes' },
      { name: 'Alcaloides (carpaína)', description: 'atua no sistema circulatório e parasitas' },
      { name: 'Flavonoides, taninos e saponinas', description: 'ação antioxidante' },
      { name: 'Antioxidantes, cálcio e vitamina C', description: 'alta concentração' },
    ],
    therapeuticUses: {
      skin: [
        'Dermatites e feridas',
        'Micoses e coceiras crônicas',
        'Psoríase e eczema',
        'Renovação celular',
      ],
      gynecological: [
        'Infecções fúngicas',
        'Higienização profunda',
        'Desinflamação energética',
      ],
      hair: [
        'Antifúngico para couro cabeludo',
        'Fortalecedor da raiz',
      ],
    },
    spiritualUses: {
      energeticCleansing: [
        'Remove larvas astrais',
        'Limpa obsessores',
        '"Descama" traumas antigos',
        'Pós-rituais espirituais',
      ],
      archetypes: [
        'Oxóssi (cura natural)',
        'Omolu/Obaluaié (regeneração)',
        'Arcanjo Rafael (cura vibracional)',
      ],
    },
  },
];
