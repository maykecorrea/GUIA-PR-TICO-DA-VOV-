export interface Recipe {
    key: string;
    title: string;
    herb: string;
    description: string;
    color: string;
    ingredients: { name: string; amount: string }[];
    steps?: string[];
    indications?: {
        idealFor: string[];
        bestTime: string;
    };
    warning?: string;
}

export const recipes: Recipe[] = [
    {
        key: 'goiaba',
        title: 'Sabonete Íntimo Feminino',
        herb: 'Folha de Goiaba',
        description: 'Para saúde íntima e problemas de pele',
        color: '#ec4899',
        ingredients: [
            { name: 'Base de sabão neutro', amount: '500g' },
            { name: 'Infusão de folha de goiaba', amount: '4-5 colheres (coada)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Óleo essencial', amount: '5-8 gotas (Tea Tree ou Lavanda)' }
        ],
        steps: [
            'Prepare infusão forte com folhas de goiaba, ferva 10 min e coe bem',
            'Derreta a base em banho-maria (60-70°C)',
            'Incorpore infusão coada e álcool de cereais',
            'Adicione óleo essencial, misture e despeje nas formas',
            'Aguarde endurecer (3-4h) e cure por 24h'
        ]
    },
    {
        key: 'artemisia',
        title: 'Sabonete Ritual da Bruxa Lunar',
        herb: 'Artemísia',
        description: 'Limpa, ativa e protege o campo intuitivo',
        color: '#4338ca',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão de folhas e flores secas', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de lavanda, sálvia ou ylang-ylang', amount: '5-8 gotas' },
            { name: 'Pó de artemísia seco (opcional)', amount: '1 colher de chá' },
        ],
        indications: {
            idealFor: [
                'Rituais de Lua Cheia e menstruação',
                'Peles sensíveis emocionalmente (estresse, sobrecarga)',
                'Mulheres que querem se reconectar com seu poder interior',
            ],
            bestTime: 'Uso ritualístico, especialmente em noites de lua cheia ou minguante.'
        },
        warning: 'Evitar em peles com feridas abertas. Não recomendado para gestantes.'
    },
    {
        key: 'aranto',
        title: 'Sabonete de Limpeza Profunda',
        herb: 'Aranto',
        description: 'Para renovação celular e defesa da pele',
        color: '#718096',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Gel das folhas de aranto', amount: '2 colheres (triturado e coado)' },
            { name: 'Óleo de copaíba ou melaleuca', amount: '1 colher de sopa' },
            { name: 'Essência herbal ou lavanda (opcional)', amount: '10 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles com psoríase, feridas ou alergias',
                'Irritações cutâneas e picadas de inseto',
                'Uso ritualístico para quebrar cargas espirituais pesadas',
            ],
            bestTime: 'Uso pontual para limpeza e regeneração.'
        }
    },
    {
        key: 'camomila',
        title: 'Sabonete da Paz Profunda',
        herb: 'Camomila',
        description: 'Para peles sensíveis, crianças e banhos noturnos',
        color: '#facc15',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão de flores de camomila', amount: '4 colheres (coada)' },
            { name: 'Mel (opcional)', amount: '1 colher de chá' },
            { name: 'Óleo essencial de camomila ou lavanda', amount: '10 gotas' }
        ],
        indications: {
            idealFor: [
                'Crianças agitadas e com dificuldade para dormir',
                'Peles inflamadas ou com dermatite emocional',
                'Banhos noturnos para relaxamento profundo',
                'Mulheres com ansiedade ou insônia',
            ],
            bestTime: 'Uso noturno para induzir um sono tranquilo.'
        }
    },
    {
        key: 'amora',
        title: 'Sabonete do Equilíbrio Hormonal',
        herb: 'Folha de Amora',
        description: 'Para vitalidade feminina e pele protegida',
        color: '#d946ef',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão concentrada de folha de amora', amount: '4 colheres (coada)' },
            { name: 'Óleo vegetal de semente de uva', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de gerânio ou lavanda', amount: '10 gotas (opcional)' }
        ],
        indications: {
            idealFor: [
                'Pele com acne hormonal, oleosidade e irritações cíclicas',
                'Pele sensível ou madura',
                'Mulheres em transição (puberdade, menopausa, pós-parto)'
            ],
            bestTime: 'Uso diário, especialmente em momentos de oscilação hormonal.'
        }
    },
    {
        key: 'cannabis',
        title: 'Sabonete Tópico de Cannabis',
        herb: 'Cannabis',
        description: 'Para alívio de dores, inflamações e problemas de pele',
        color: '#4ade80',
        ingredients: [
            { name: 'Base glicerinada', amount: '500g' },
            { name: 'Óleo de Cannabis (extrato)', amount: '2 colheres de sopa' },
            { name: 'Óleo essencial de Lavanda', amount: '10 gotas' },
            { name: 'Argila branca (opcional)', amount: '1 colher de sopa' },
        ],
        steps: [
            'Derreta a base em banho-maria, sem ferver.',
            'Adicione o óleo de cannabis e a argila, misturando bem.',
            'Retire do fogo e adicione o óleo essencial de lavanda.',
            'Despeje na forma e aguarde endurecer por pelo menos 4 horas.'
        ],
        warning: 'A extração e uso de produtos de Cannabis devem respeitar a legislação local. Este sabonete tem fins tópicos e não psicoativos.'
    },
    {
        key: 'babosa',
        title: 'Sabonete de Regeneração Profunda',
        herb: 'Babosa',
        description: 'Da pele ferida e da vagina sensível',
        color: '#22c55e',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Gel fresco de babosa', amount: '3-4 colheres (filtrado, sem aloína)' },
            { name: 'Óleo de calêndula ou coco', amount: '1 colher de sopa' },
            { name: 'Óleo essencial (opcional)', amount: '5-10 gotas (lavanda ou melaleuca)' }
        ],
        indications: {
            idealFor: [
                'Pele irritada, ressecada, com micoses ou queimaduras',
                'Higiene íntima natural (candidíase, coceira, pós-parto)',
                'Rosto, cabelo, corpo e banho de assento'
            ],
            bestTime: 'Uso diário, especialmente à noite para regeneração.'
        },
        warning: 'Certifique-se de usar apenas o gel puro da babosa, removendo completamente a casca e a seiva amarelada (aloína).'
    },
    {
        key: 'cavalinha',
        title: 'Sabonete da Firmeza e Colágeno',
        herb: 'Cavalinha',
        description: 'Para limpeza de pele profunda e estímulo de colágeno',
        color: '#a8a29e',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de cavalinha', amount: '4 colheres (coada)' },
            { name: 'Argila verde ou branca', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de cipreste ou alecrim', amount: '5 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles oleosas, com acne ou poros dilatados',
                'Sabonete detox corporal (pós-exercício/massagens)',
                'Fortalecer couro cabeludo (em shampoo sólido)'
            ],
            bestTime: 'Uso diário, especialmente em peles que precisam de um efeito "lifting" natural.'
        }
    },
    {
        key: 'mamao',
        title: 'Sabonete Detox Energético',
        herb: 'Folha de Mamão',
        description: 'Para purificação física e espiritual profunda',
        color: '#f97316',
        ingredients: [
            { name: 'Base vegetal', amount: '500g (sem fragrâncias)' },
            { name: 'Infusão de mamão', amount: '5 colheres (bem coada)' },
            { name: 'Óleo essencial', amount: '6-8 gotas (Melaleuca/Cravo)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Própolis (opcional)', amount: '5-10 gotas' }
        ],
        steps: [
            'Ferva folhas de mamão por 15 min, coe muito bem',
            'Derreta base em temperatura baixa (60-65°C)',
            'Incorpore infusão e álcool delicadamente',
            'Adicione óleo essencial e própolis',
            'Despeje nas formas e cure por 48h'
        ],
        warning: 'Apenas uso externo! Use do pescoço para baixo, evitando chakra coronário. Ideal para banhos pós-rituais espirituais.'
    },
    {
        key: 'alecrim',
        title: 'Sabonete Energizante Matinal',
        herb: 'Alecrim',
        description: 'Para vitalidade, clareza mental e proteção',
        color: '#3b82f6',
        ingredients: [
            { name: 'Base glicerinada', amount: '500g' },
            { name: 'Infusão de alecrim fresco', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de alecrim', amount: '5 gotas por 100g' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Sinergia opcional', amount: 'hortelã, lavanda ou sálvia' }
        ],
        indications: {
            idealFor: [
                'Depressão e fadiga crônica',
                'Falta de libido',
                'Tristeza sem explicação',
                'Necessidade de proteção energética'
            ],
            bestTime: 'Banhos matinais para ativação da energia vital'
        }
    },
    {
        key: 'manjericao',
        title: 'Sabonete de Cura Emocional',
        herb: 'Manjericão Roxo',
        description: 'Para proteção psíquica e cura do coração',
        color: '#8b5cf6',
        ingredients: [
            { name: 'Base vegetal', amount: '500g' },
            { name: 'Infusão de folha roxa', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial', amount: '4-6 gotas (lavanda/manjericão-doce)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Argila roxa/rosa (opcional)', amount: '1 colher de chá' }
        ],
        steps: [
            'Prepare a infusão forte de manjericão e coe bem.',
            'Derreta a base de sabão em banho-maria, sem deixar ferver.',
            'Adicione a argila (se usar) e misture até dissolver.',
            'Incorpore a infusão e o álcool de cereais.',
            'Retire do fogo, adicione o óleo essencial e misture.',
            'Despeje nas formas e cure por 24-48 horas.'
        ]
    },
    {
        key: 'hortela',
        title: 'Sabonete da Limpeza Vibracional',
        herb: 'Menta (Hortelã-pimenta)',
        description: 'Para clareza mental, foco e despertar energético',
        color: '#5eead4',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de folhas de menta', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de menta', amount: '3-5 gotas' },
            { name: 'Argila verde ou carvão ativado (opcional)', amount: '1 colher de chá' }
        ],
        indications: {
            idealFor: [
                'Pele oleosa ou acneica (ação adstringente e antisséptica)',
                'Banhos matinais para foco e energia',
                'Rituais de corte de laços mentais confusos',
            ],
            bestTime: 'Uso matinal para despertar corpo e mente.'
        }
    },
    {
        key: 'cravo-da-india',
        title: 'Sabonete de Fogo e Proteção',
        herb: 'Cravo-da-Índia',
        description: 'Para circulação, proteção espiritual e combate a fungos',
        color: '#dc2626',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão concentrada de cravo', amount: '4 colheres (coada)' },
            { name: 'Pó de cravo (opcional)', amount: '1 colher de chá (esfoliação leve)' },
            { name: 'Óleo essencial de cravo ou canela', amount: '3-5 gotas' }
        ],
        steps: [
            'Prepare uma infusão forte com os cravos e coe bem.',
            'Derreta a base glicerinada em banho-maria.',
            'Adicione a infusão e o pó de cravo (se usar), misturando bem.',
            'Retire do fogo e adicione o óleo essencial.',
            'Despeje nas formas e aguarde a cura.'
        ],
        warning: 'Pode ser irritante para peles muito sensíveis. Faça sempre um teste de toque antes do uso generalizado.'
    },
    {
        key: 'erva-doce',
        title: 'Sabonete da Doçura Uterina',
        herb: 'Erva-Doce',
        description: 'Para descanso, leveza emocional e pele delicada',
        color: '#a3e635',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de erva-doce', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de funcho', amount: '2-4 gotas' },
            { name: 'Mel (opcional)', amount: '1 colher de chá' }
        ],
        indications: {
            idealFor: [
                'Peles delicadas, sensíveis e ressecadas',
                'Higiene íntima em momentos de TPM ou tensão',
                'Aromaterapia suave para bebês e mães'
            ],
            bestTime: 'Banhos noturnos para relaxamento.'
        }
    },
    {
        key: 'melissa',
        title: 'Sabonete Calmante de Melissa',
        herb: 'Melissa',
        description: 'Para acalmar a pele, o coração e a mente',
        color: '#a7f3d0',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de melissa', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de melissa ou lavanda', amount: '3-5 gotas' },
            { name: 'Pétalas de rosa branca (opcional)', amount: 'uma pitada' }
        ],
        indications: {
            idealFor: [
                'Uso noturno para relaxar antes de dormir',
                'Peles reativas, tensas ou inflamadas por estresse',
                'Rituais de autocuidado, luto ou recuperação emocional',
            ],
            bestTime: 'Banhos noturnos para paz e tranquilidade.'
        }
    },
    {
        key: 'arruda',
        title: 'Sabonete de Descarrego',
        herb: 'Arruda',
        description: 'Para limpeza energética profunda e proteção',
        color: '#166534',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de arruda', amount: '4 colheres (bem coada)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de alecrim ou lavanda', amount: '3-5 gotas' }
        ],
        indications: {
            idealFor: [
                'Limpeza profunda de energias após atendimentos espirituais ou contato com ambientes densos.',
                'Banho de proteção para quebrar inveja e mau-olhado.',
            ],
            bestTime: 'Uso pontual (1x por semana ou quando necessário), preferencialmente à noite.'
        },
        warning: 'Uso exclusivamente EXTERNO. Não se exponha ao sol após o uso. Pode causar reações em peles sensíveis.'
    },
    {
        key: 'boldo',
        title: 'Sabonete Detox com Boldo',
        herb: 'Boldo-da-terra',
        description: 'Para desintoxicação física e energética',
        color: '#15803d',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de boldo', amount: '4 colheres (coada)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de hortelã ou alecrim', amount: '3-6 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles intoxicadas e inflamadas (acne)',
                'Limpeza de aura para terapeutas e cuidadores',
                'Após excessos (festas, rituais densos, surtos emocionais)',
            ],
            bestTime: 'Uso pontual para descarrego e limpeza profunda.'
        }
    },
    {
        key: 'guine',
        title: 'Sabonete de Corte e Proteção',
        herb: 'Guiné',
        description: 'Para limpeza espiritual pesada e fechamento de corpo',
        color: '#14532d',
        ingredients: [
            { name: 'Base glicerinada', amount: '500g' },
            { name: 'Infusão forte de guiné', amount: '4 colheres (bem coada)' },
            { name: 'Óleo essencial de cravo', amount: '3 gotas' },
            { name: 'Óleo essencial de alecrim', amount: '3 gotas' },
            { name: 'Pó de carvão ativado (opcional)', amount: '1 colher de chá' }
        ],
        indications: {
            idealFor: [
                'Pessoas que trabalham em ambientes densos (terapeutas, advogados)',
                'Após rituais, brigas ou assédios energéticos',
                'Quando se sentir vulnerável ou "carregado"'
            ],
            bestTime: 'Uso pontual para limpeza pesada, preferencialmente à noite.'
        },
        warning: 'Uso exclusivamente EXTERNO. A guiné é uma planta de poder e deve ser usada com respeito e intenção clara.'
    },
    {
        key: 'guaco',
        title: 'Sabonete do Descarrego do Pulmão',
        herb: 'Guaco',
        description: 'Para liberar emoções guardadas no peito e auxiliar na respiração',
        color: '#34d399',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão concentrada de guaco', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de eucalipto ou hortelã', amount: '3 gotas' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' }
        ],
        indications: {
            idealFor: [
                'Pessoas que guardam emoções no peito',
                'Para quem sente dores nos ombros e tórax',
                'Auxiliar em banhos para alívio de sintomas de gripe e resfriado'
            ],
            bestTime: 'Banhos noturnos para relaxar a respiração e liberar tensões.'
        }
    },
    {
        key: 'siciliano',
        title: 'Sabonete de Luz e Alegria',
        herb: 'Folha de Limão-Siciliano',
        description: 'Para clareza, proteção leve e ativação matinal.',
        color: '#fde047',
        ingredients: [
            { name: 'Base glicerinada neutra', amount: '500g' },
            { name: 'Infusão forte da folha', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de Limão-Siciliano', amount: '3-6 gotas' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' }
        ],
        steps: [
            'Prepare uma infusão forte com as folhas de limão e coe bem.',
            'Derreta a base em banho-maria, sem deixar ferver.',
            'Adicione a infusão e o álcool, misturando delicadamente.',
            'Retire do fogo, aguarde amornar e adicione o óleo essencial.',
            'Despeje nas formas e pode adicionar pétalas de calêndula para decorar.',
            'Aguarde a cura por 24 horas antes de usar.'
        ]
    },
    {
        key: 'jabuticabeira',
        title: 'Sabonete de Reconexão Ancestral',
        herb: 'Folha de Jabuticabeira',
        description: 'Para reconexão com o corpo, a natureza e a ancestralidade feminina',
        color: '#4a044e',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão de folha de jabuticabeira', amount: '4 colheres (coada)' },
            { name: 'Álcool de cereais', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de lavanda ou camomila', amount: '5-8 gotas' }
        ],
        steps: [
            'Prepare a infusão com as folhas, ferva por 5 minutos e coe.',
            'Derreta a base em banho-maria (60-70°C).',
            'Incorpore a infusão coada e o álcool de cereais.',
            'Adicione o óleo essencial, misture e despeje nas formas.',
            'Aguarde endurecer (3-4h) e cure por 24h.'
        ],
        indications: {
            idealFor: [
                'Crianças, gestantes (uso externo) e peles sensíveis.',
                'Banhos de descanso e enraizamento.',
                'Rituais de autocuidado e conexão com o feminino.',
            ],
            bestTime: 'Uso diário, especialmente em banhos noturnos.'
        }
    },
    {
        key: 'pitanga',
        title: 'Sabonete Tropical de Purificação',
        herb: 'Folha de Pitanga',
        description: 'Para purificação e vigor da mata.',
        color: '#ef4444',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de folhas de pitanga', amount: '4 colheres (coada)' },
            { name: 'Folhas trituradas (opcional)', amount: '1 colher de chá (esfoliante)' },
            { name: 'Argila verde (opcional)', amount: '1 colher de sopa' }
        ],
        indications: {
            idealFor: [
                'Peles oleosas, com acne ou expostas ao calor',
                'Rituais de renovação corporal e limpeza energética',
                'Despertar o corpo com um aroma refrescante e energizante'
            ],
            bestTime: 'Uso matinal para vigor ou quando sentir necessidade de renovação.'
        }
    },
    {
        key: 'maria',
        title: 'Sabonete de Limpeza Profunda (Mastruz)',
        herb: 'Erva-de-Santa-Maria',
        description: 'Para limpeza espiritual densa e proteção física.',
        color: '#16a34a',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de folhas frescas', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de tea tree ou copaíba', amount: '5 gotas' },
            { name: 'Carvão ativado ou argila verde (opcional)', amount: '1 colher de chá' },
        ],
        indications: {
            idealFor: [
                'Casos de micoses, feridas leves e alergias cutâneas.',
                'Higiene espiritual pós-ritual ou atendimentos pesados.',
                'Peles oleosas com tendência a inflamação.',
            ],
            bestTime: 'Uso pontual para limpezas energéticas e físicas profundas.'
        }
    },
    {
        key: 'rosas',
        title: 'Sabonete de Beleza e Amor-Próprio',
        herb: 'Rosas',
        description: 'Para pele delicada, autoestima e rituais de autocuidado.',
        color: '#f472b6',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de pétalas', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de rosa ou gerânio', amount: '5-8 gotas' },
            { name: 'Pétalas secas moídas (opcional)', amount: '1 colher de chá' },
        ],
        indications: {
            idealFor: [
                'Peles sensíveis, maduras, com rosácea ou ressecadas.',
                'Rituais de amor-próprio, sedução e autocuidado.',
                'Higiene íntima suave (especialmente com rosa branca).',
            ],
            bestTime: 'Uso diário, especialmente em banhos rituais e de autocuidado.'
        }
    },
    {
        key: 'hibisco',
        title: 'Sabonete Floral da Desintoxicação',
        herb: 'Hibisco',
        description: 'Para sensualidade, beleza e amor-próprio',
        color: '#e11d48',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão concentrada de hibisco seco', amount: '4 colheres (coada)' },
            { name: 'Pó de hibisco (opcional)', amount: '1 colher de chá (esfoliante)' },
            { name: 'Óleo essencial de ylang ylang ou rosa', amount: '5-8 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles oleosas ou inflamadas',
                'Rituais de autoamor e reconexão com a beleza selvagem',
            ],
            bestTime: 'Uso em rituais de autoamor ou quando desejar uma limpeza detox.'
        },
        warning: 'Testar em peles claras: o hibisco pode tingir a pele temporariamente.'
    },
    {
        key: 'canela',
        title: 'Sabonete de Fogo Ritualístico',
        herb: 'Canela',
        description: 'Atrativo, afrodisíaco e protetor',
        color: '#78350f',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de pau de canela', amount: '4 colheres (coada)' },
            { name: 'Pó de canela', amount: '1 colher de chá (leve esfoliante)' },
            { name: 'Óleo essencial de canela', amount: '2-3 gotas' }
        ],
        indications: {
            idealFor: [
                'Rituais de sedução, prosperidade e empoderamento',
                'Peles frias, desvitalizadas ou com má circulação',
                'Aromaterapia afrodisíaca e vibrante'
            ],
            bestTime: 'Uso ritualístico para atração e abertura de caminhos.'
        },
        warning: 'Testar antes em pele sensível. Pode causar ardência.'
    },
    {
        key: 'copaiba',
        title: 'Sabonete Protetor de Copaíba',
        herb: 'Copaíba',
        description: 'Para regeneração, proteção e cicatrização da pele.',
        color: '#b45309',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Óleo-resina de copaíba', amount: '1 colher de sopa (5-10 gotas por barra)' },
            { name: 'Infusão da resina (opcional)', amount: '2 colheres de sopa' },
            { name: 'Óleo essencial de lavanda ou alecrim', amount: '5-8 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles com irritações, feridas leves, dermatites ou inflamações.',
                'Uso diário para prevenção de infecções e manutenção da saúde da pele.',
                'Rituais de limpeza profunda e proteção energética.'
            ],
            bestTime: 'Uso diário ou em momentos que a pele necessita de regeneração.'
        },
        warning: 'Alergias são raras, mas possíveis. Faça um teste de toque antes do uso generalizado.'
    },
    {
        key: 'anis-estrelado',
        title: 'Sabonete Aromático de Anis-estrelado',
        herb: 'Anis-estrelado',
        description: 'Para limpeza suave e relaxamento, com um toque de magia.',
        color: '#4f46e5',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de anis-estrelado', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de lavanda ou camomila', amount: '5-8 gotas' },
            { name: '1 anis-estrelado inteiro (opcional)', amount: 'para decorar cada sabonete' }
        ],
        indications: {
            idealFor: [
                'Pele normal a seca.',
                'Banhos relaxantes para aliviar o estresse do dia.',
                'Rituais de proteção e para atrair sorte.'
            ],
            bestTime: 'Uso noturno para promover um sono tranquilo e reparador.'
        }
    },
    {
        key: 'mangueira',
        title: 'Sabonete do Equilíbrio Tropical',
        herb: 'Folha de Mangueira',
        description: 'Para pele inflamada, equilíbrio e leveza da alma',
        color: '#f59e0b',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte das folhas', amount: '4 colheres (coada)' },
            { name: 'Argila amarela (opcional)', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de laranja doce ou patchouli', amount: '5-8 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles inflamadas, oleosas ou com coceiras.',
                'Banhos de purificação e leveza mental.',
                'Higiene suave com toque adstringente natural.',
            ],
            bestTime: 'Uso diário para equilíbrio e revitalização.'
        }
    },
    {
        key: 'louro',
        title: 'Sabonete da Força e Vigor',
        herb: 'Louro',
        description: 'Para força, proteção e vigor dos antigos.',
        color: '#22543d',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de folhas de louro', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de louro ou alecrim', amount: '5-8 gotas' },
            { name: 'Folha de louro pequena (opcional)', amount: 'para decorar cada sabonete' }
        ],
        indications: {
            idealFor: [
                'Rituais de limpeza e consagração pessoal.',
                'Peles normais ou inflamadas.',
                'Banhos matinais de energia e foco.',
            ],
            bestTime: 'Uso matinal ou antes de eventos importantes.'
        }
    },
    {
        key: 'oregano',
        title: 'Sabonete de Purificação Quente',
        herb: 'Orégano',
        description: 'Ideal para limpeza de pele e do campo sutil, com energia de proteção e quebra de estagnação.',
        color: '#8c4a2f',
        ingredients: [
            { name: 'Base glicerinada com argila verde', amount: '500g' },
            { name: 'Infusão concentrada de orégano', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de orégano (diluído)', amount: '2-3 gotas' },
            { name: 'Óleo essencial de alecrim (opcional)', amount: '5 gotas' },
        ],
        indications: {
            idealFor: [
                'Peles com acne, inflamações ou micoses.',
                'Limpezas espirituais profundas e pós-rituais densos.',
                'Ativação de energia e quebra de estagnação.',
            ],
            bestTime: 'Uso pontual para limpezas energéticas ou tratamento de pele.'
        },
        warning: 'O óleo essencial de orégano é muito forte. Use extremamente diluído e faça um teste de toque antes.'
    },
    {
        key: 'gengibre',
        title: 'Sabonete Estimulante de Gengibre',
        herb: 'Gengibre',
        description: 'Para circulação, dores e vitalidade',
        color: '#f97316',
        ingredients: [
            { name: 'Base glicerinada com argila vermelha', amount: '500g' },
            { name: 'Infusão forte da raiz ralada', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de gengibre', amount: '5 gotas' },
            { name: 'Óleo essencial de laranja doce (opcional)', amount: '5 gotas' },
        ],
        indications: {
            idealFor: [
                'Melhorar circulação, celulite e inchaços.',
                'Revigorar corpo e mente, especialmente em manhãs frias.',
                'Abrir o chakra raiz e estimular a força vital.',
            ],
            bestTime: 'Uso matinal ou antes de atividades físicas.'
        }
    },
    {
        key: 'peixinho',
        title: 'Sabonete Suavizante de Peixinho',
        herb: 'Peixinho',
        description: 'Excelente para peles sensíveis, feridas ou inflamações leves',
        color: '#d1d5db',
        ingredients: [
            { name: 'Base branca vegetal (glicerina ou leite de cabra)', amount: '500g' },
            { name: 'Infusão de folhas de peixinho', amount: '4 colheres (coada)' },
            { name: 'Óleo essencial de lavanda, camomila ou tea tree', amount: '5-8 gotas' }
        ],
        indications: {
            idealFor: [
                'Peles sensíveis ou com coceiras e vermelhidão.',
                'Uso como cicatrizante suave.',
            ],
            bestTime: 'Uso diário, especialmente para peles que precisam de cuidado extra.'
        }
    },
    {
        key: 'picao-preto',
        title: 'Sabonete Calmante de Picão-Preto',
        herb: 'Picão-Preto',
        description: 'Para acalmar a pele, brotoejas e alergias',
        color: '#facc15',
        ingredients: [
            { name: 'Base glicerinada vegetal', amount: '500g' },
            { name: 'Infusão forte de picão-preto', amount: '4 colheres (coada)' },
            { name: 'Óleo de calêndula (opcional)', amount: '1 colher de sopa' },
            { name: 'Óleo essencial de camomila', amount: '5-8 gotas' }
        ],
        indications: {
            idealFor: [
                'Banhos em crianças com brotoejas ou alergias de pele.',
                'Acalmar irritações cutâneas e picadas.',
                'Cicatrizante suave para feridas leves.'
            ],
            bestTime: 'Uso diário para peles sensíveis ou irritadas.'
        },
        steps: [
            'Prepare a infusão forte de picão-preto e coe bem.',
            'Derreta a base em banho-maria (60-70°C).',
            'Incorpore a infusão e o óleo de calêndula, misturando bem.',
            'Retire do fogo, adicione o óleo essencial e misture.',
            'Despeje nas formas e aguarde a cura.'
        ]
    }
];
