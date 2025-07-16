export interface Herb {
  id: number;
  slug: string;
  name: string;
  scientificName: string;
  image: {
    url: string;
    aiHint: string;
  };
  description: string;
  properties: string;
  activePrinciples: string;
  traditionalUses: string;
  recipe: {
    title: string;
    description: string;
    ingredients: string[];
    steps: string[];
  };
}

export const herbs: Herb[] = [
  {
    id: 1,
    slug: 'arruda',
    name: 'Arruda',
    scientificName: 'Ruta graveolens',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'rue plant',
    },
    description: 'Uma planta conhecida por suas propriedades protetoras e medicinais, usada tradicionalmente em rituais e remédios caseiros.',
    properties: 'Propriedades anti-inflamatórias, analgésicas e calmantes. Ajuda a aliviar dores de cabeça e cólicas menstruais.',
    activePrinciples: 'Rutina, quercetina, óleos essenciais (cetonas, ésteres).',
    traditionalUses: 'Usada em chás para acalmar os nervos, em banhos para limpeza energética e como amuleto de proteção.',
    recipe: {
      title: 'Sabonete Artesanal de Arruda e Sal Grosso',
      description: 'Um sabonete para limpeza energética e renovação, ideal para um banho relaxante ao final do dia.',
      ingredients: [
        '500g de base de glicerina branca',
        '2 colheres de sopa de folhas de arruda secas e trituradas',
        '1 colher de sopa de sal grosso',
        '15 gotas de óleo essencial de arruda (opcional)',
        'Forma para sabonete'
      ],
      steps: [
        'Corte a base de glicerina em cubos pequenos e derreta em banho-maria ou no micro-ondas em potência baixa, mexendo para não ferver.',
        'Assim que a base estiver completamente líquida, adicione as folhas de arruda trituradas e o sal grosso. Misture bem.',
        'Se desejar, adicione o óleo essencial de arruda e misture novamente.',
        'Despeje a mistura na forma para sabonete e borrife um pouco de álcool de cereais na superfície para eliminar bolhas.',
        'Deixe o sabonete endurecer em temperatura ambiente por algumas horas.',
        'Quando estiver firme, desenforme e embale. Aguarde alguns dias antes de usar para que ele cure completamente.'
      ]
    }
  },
  {
    id: 2,
    slug: 'camomila',
    name: 'Camomila',
    scientificName: 'Matricaria chamomilla',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'chamomile flowers',
    },
    description: 'Famosa por seu efeito calmante, a camomila é uma flor delicada amplamente utilizada em chás e produtos de cuidado pessoal.',
    properties: 'Calmante, anti-inflamatória, digestiva, cicatrizante.',
    activePrinciples: 'Apigenina, camazuleno, bisabolol, flavonoides.',
    traditionalUses: 'Chá para insônia e ansiedade, compressas para irritações na pele, e em produtos para cabelo para clarear os fios.',
    recipe: {
      title: 'Sabonete Suave de Camomila e Mel',
      description: 'Um sabonete hidratante e calmante, perfeito para peles sensíveis e para um banho relaxante antes de dormir.',
      ingredients: [
        '500g de base de glicerina transparente',
        '2 colheres de sopa de flores de camomila secas',
        '1 colher de sopa de mel puro',
        '10 gotas de óleo essencial de camomila',
        'Forma para sabonete'
      ],
      steps: [
        'Derreta a base de glicerina em banho-maria.',
        'Adicione as flores de camomila secas e o mel, misturando delicadamente.',
        'Retire do fogo e adicione o óleo essencial de camomila.',
        'Despeje a mistura na forma e deixe esfriar completamente.',
        'Desenforme com cuidado e seu sabonete estará pronto para uso.'
      ]
    }
  },
  {
    id: 3,
    slug: 'alecrim',
    name: 'Alecrim',
    scientificName: 'Rosmarinus officinalis',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'rosemary sprig',
    },
    description: 'Uma erva aromática e revigorante, o alecrim é conhecido por estimular a memória e a circulação sanguínea.',
    properties: 'Estimulante, anti-séptico, antioxidante, melhora a circulação.',
    activePrinciples: 'Ácido rosmarínico, cânfora, cineol, flavonoides.',
    traditionalUses: 'Utilizado como tempero, em chás para melhorar a concentração, e em óleos de massagem para dores musculares.',
    recipe: {
      title: 'Sabonete Esfoliante de Alecrim e Fubá',
      description: 'Um sabonete revigorante que esfolia suavemente a pele, deixando-a renovada e perfumada.',
      ingredients: [
        '500g de base de glicerina verde',
        '2 colheres de sopa de folhas de alecrim frescas ou secas picadas',
        '1 colher de sopa de fubá',
        '15 gotas de óleo essencial de alecrim',
        'Forma para sabonete'
      ],
      steps: [
        'Derreta a base de glicerina conforme as instruções.',
        'Adicione o alecrim picado e o fubá, mexendo para incorporar bem.',
        'Incorpore o óleo essencial de alecrim.',
        'Despeje na forma e espere endurecer.',
        'Corte em barras e aproveite a sensação de frescor no banho.'
      ]
    }
  },
    {
    id: 4,
    slug: 'lavanda',
    name: 'Lavanda',
    scientificName: 'Lavandula angustifolia',
    image: {
      url: 'https://placehold.co/600x450.png',
      aiHint: 'lavender field',
    },
    description: 'Conhecida por seu aroma relaxante e propriedades terapêuticas, a lavanda é um coringa nos cuidados naturais.',
    properties: 'Relaxante, ansiolítica, anti-séptica, analgésica.',
    activePrinciples: 'Linalol, acetato de linalila, cânfora.',
    traditionalUses: 'Óleo essencial para aromaterapia, sachês para armários, chás para relaxamento e em produtos de beleza.',
    recipe: {
      title: 'Sabonete Relaxante de Lavanda e Aveia',
      description: 'Ideal para um banho noturno, este sabonete acalma a mente e hidrata a pele.',
      ingredients: [
        '500g de base de glicerina lilás',
        '2 colheres de sopa de flores de lavanda secas',
        '1 colher de sopa de aveia em flocos finos',
        '20 gotas de óleo essencial de lavanda',
        'Forma para sabonete'
      ],
      steps: [
        'Derreta a base de glicerina lentamente.',
        'Adicione as flores de lavanda e a aveia, misturando bem.',
        'Incorpore o óleo essencial de lavanda e misture.',
        'Despeje na forma e borrife álcool de cereais para remover bolhas.',
        'Deixe endurecer por pelo menos 4 horas antes de desenformar.',
      ]
    }
  }
];
