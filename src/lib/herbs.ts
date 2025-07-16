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
    nervousSystem?: string[];
  };
  spiritualUses: {
    energeticCleansing?: string[];
    archetypes?: string[];
    solarPlant?: string[];
  };
  ritual?: {
    title: string;
    description: string;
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
  {
    id: 3,
    slug: 'alecrim',
    name: 'Alecrim',
    scientificName: 'Rosmarinus officinalis',
    subtitle: 'O Guardião da Clareza, Alegria e Vitalidade',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'rosemary herb',
    },
    activePrinciples: [
        { name: 'Óleo essencial', description: 'rico em cineol, cânfora e pineno' },
        { name: 'Ácidos fenólicos e flavonoides', description: 'antioxidantes potentes' },
        { name: 'Taninos', description: 'ação anti-inflamatória e antibacteriana' },
        { name: 'Compostos estimulantes', description: 'ativam circulação e sistema nervoso' },
    ],
    therapeuticUses: {
      nervousSystem: [
        'Estimulante da memória e foco',
        'Fadiga mental e depressão leve',
        'TPM, ansiedade, esgotamento',
        'Dores de cabeça emocionais',
      ],
      skin: [
        'Tônico capilar estimulante',
        'Reduz oleosidade e acne',
        'Tônico facial refrescante',
      ],
       gynecological: [
        'Equilibra útero (uso externo)',
        'Melhora dores menstruais',
        'Tonifica região pélvica',
      ],
      hair: [
        'Tônico capilar estimulante',
        'Reduz oleosidade e acne'
      ],
    },
    spiritualUses: {
      solarPlant: [
        'Rompe demandas',
        'Protege contra inveja',
        '\"Acorda o espírito\"',
        'Limpeza + ativação de aura',
      ],
      archetypes: [
        'Sol (vitalidade)',
        'Arcanjo Miguel (proteção)',
        'Ogum (força e coragem)',
      ],
    },
    ritual: {
      title: 'Ritual de Ativação',
      description: 'Para momentos de fraqueza espiritual: Prepare chá forte de alecrim, tome banho normal, derrame o chá do pescoço para baixo com intenção de ativação. Diga: "Que Miguel me guie, que Ogum abra meus caminhos, que a luz volte ao meu peito."',
    },
  },
];
