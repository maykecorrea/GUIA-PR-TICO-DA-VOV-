
export interface Herb {
  id: number;
  slug: string;
  name: string;
  icon: string;
  scientificName: string;
  subtitle: string;
  color: string;
  activePrinciples: { name: string; description: string }[];
  therapeuticUses: {
    gynecological?: string[];
    skin?: string[];
    hair?: string[];
    nervousSystem?: string[];
    emotionalSystem?: string[];
    digestiveSystem?: string[];
    respiratory?: string[];
    urinarySystem?: string[];
    bonesAndNails?: string[];
    circulatorySystem?: string[];
    musculoskeletal?: string[];
    cellularAction?: string[];
    oralHealth?: string[];
    general?: string[];
    thermoregulator?: string[];
    visionAndDreams?: string[];
    antimicrobial?: string[];
    relaxing?: string[];
    cardiovascular?: string[];
  };
  spiritualUses: {
    energeticCleansing?: string[];
    archetypes?: string[];
    solarPlant?: string[];
    psychicProtection?: string[];
    emotionalHealing?: string[];
    clarityAndProtection?: string[];
    associatedTo?: string[];
    innerWatersCleansing?: string[];
    meditation?: string[];
    cellularPurification?: string[];
    personalPower?: string[];
    purificationAndProtection?: string[];
  };
  ritual?: {
    title: string;
    description: string;
  };
  extraInfo?: {
    title: string;
    description: string;
  }
  pregnancyWarning?: string;
  specialWarning?: string;
}

export const herbs: Herb[] = [
  {
    id: 1,
    slug: 'folha-de-goiaba',
    name: 'Folha de Goiaba',
    icon: '🌿',
    scientificName: 'Psidium guajava',
    subtitle: 'A guardiã do útero e da pele feminina',
    color: '#e53e5f',
    activePrinciples: [
      { name: 'Taninos', description: 'efeito adstringente e antimicrobiano' },
      { name: 'Flavonoides', description: 'ação antioxidante e cicatrizante' },
      { name: 'Óleos essenciais', description: 'antifúngico e anti-inflamatório' },
      { name: 'Ácido gálico', description: 'antisséptico natural' },
    ],
    therapeuticUses: {
      gynecological: ['Corrimentos vaginais', 'Candidíase', 'Coceiras e inflamações', 'Recuperação pós-parto'],
      skin: ['Tratamento de acnes', 'Coceiras e micoses', 'Equilibra oleosidade'],
    },
    spiritualUses: {
      energeticCleansing: ['Remove energias densas', 'Cura do útero e feminino', 'Reconexão com a terra', 'Rituais pós-menstruação', 'Reprograma memórias uterinas'],
    },
  },
  {
    id: 25,
    slug: 'artemisia',
    name: 'Artemísia',
    icon: '🌕',
    scientificName: 'Artemisia vulgaris',
    subtitle: 'A Planta das Bruxas, dos Sonhos e do Útero Visionário',
    color: '#4338ca',
    activePrinciples: [
        { name: 'Tujona', description: 'substância neuroativa e estimulante das visões' },
        { name: 'Óleos essenciais', description: 'cineol, borneol (anti-inflamatórios e digestivos)' },
        { name: 'Flavonoides e taninos', description: 'reguladores menstruais, protetores do útero' },
        { name: 'Ácido absíntico', description: 'vermífugo e amargo tônico' }
    ],
    therapeuticUses: {
        gynecological: ['Regula menstruação irregular ou ausente', 'Alivia cólicas, tensão pré-menstrual e bloqueios energéticos do ventre', 'Limpa memórias uterinas'],
        visionAndDreams: ['Estimula sonhos lúcidos e experiências xamânicas noturnas', 'Desperta o inconsciente e as mensagens simbólicas'],
        digestiveSystem: ['Elimina vermes intestinais', 'Estimula o fígado, desintoxica e melhora a digestão']
    },
    spiritualUses: {
        psychicProtection: ['Abre a intuição e o canal onírico', 'Limpeza profunda de magia, aborto energético e luto uterino', 'Rituais de reconexão com a linhagem feminina, ancestrais e arquétipos de poder']
    },
    ritual: {
        title: 'Banho Ritual Lunar',
        description: 'Ferva 1L de água, desligue. Coloque 1 colher de sopa de artemísia seca, abafe e coe. Jogue do pescoço para baixo antes de dormir, preferencialmente na Lua Minguante ou Cheia, com a intenção: “Que a Lua me mostre o que dorme. Que meu ventre lembre sua missão. Que minha visão se abra como flor da noite.”'
    },
    specialWarning: 'Planta de poder, seu uso deve ser moderado. Contraindicada para gestantes, lactantes e em casos de epilepsia. A tujona pode ser tóxica em altas doses ou uso prolongado.'
  },
  {
    id: 11,
    slug: 'aranto',
    name: 'Aranto',
    icon: '🌿',
    scientificName: 'Kalanchoe daigremontiana / K. pinnata',
    subtitle: 'A Planta da Libertação Celular e da Expulsão do Invasor Interno',
    color: '#718096',
    activePrinciples: [
        { name: 'Bufadienolídeos', description: 'potentes compostos anticancerígenos e antiproliferativos' },
        { name: 'Flavonoides', description: 'antioxidantes e regeneradores' },
        { name: 'Triterpenos', description: 'anti-inflamatórios' },
        { name: 'Mucilagens', description: 'cicatrizantes e protetores gástricos' },
        { name: 'Taninos', description: 'antissépticos e adstringentes' },
    ],
    therapeuticUses: {
        cellularAction: ['Inibe multiplicação de células tumorais (em estudos)', 'Auxilia em processos degenerativos crônicos', 'Co-adjuvante em casos de cistos, miomas e endometriose'],
        respiratory: ['Ajuda no tratamento de bronquites, tosses e alergias'],
        digestiveSystem: ['Atua no intestino inflamado, estômago e esôfago', 'Reduz azia, refluxo e desconforto gástrico'],
        general: ['Alivia dores nas articulações e dores menstruais', 'Promove equilíbrio no sistema imune'],
    },
    spiritualUses: {
        cellularPurification: ['Retirar trabalhos de doença espiritual', 'Romper ligações energéticas doentias (vampirismo)', 'Limpeza celular espiritual em casos de cistos e tumores'],
    },
    ritual: {
        title: 'Banho Ritual de Expulsão',
        description: 'Triture 3 folhas frescas com 1L de água, coe e jogue do pescoço para baixo após o banho. Pode ser feito por 7 dias seguidos, sempre em silêncio e à noite.'
    },
    specialWarning: 'Os bufadienolídeos, embora curativos, exigem moderação. O Aranto é uma planta medicinal com potencial tóxico em doses altas. Contraindicado para gestantes, lactantes, crianças e pessoas com doenças cardíacas.',
  },
  {
    id: 10,
    slug: 'camomila',
    name: 'Camomila',
    icon: '🌼',
    scientificName: 'Matricaria recutita',
    subtitle: 'A Guardiã da Paz Celular, do Sono da Alma e da Cura do Corpo Emocional',
    color: '#facc15',
    activePrinciples: [
      { name: 'Apigenina', description: 'calmante natural, leve sedativo' },
      { name: 'Bisabolol', description: 'anti-inflamatório, antialérgico e cicatrizante' },
      { name: 'Camazuleno', description: 'anti-histamínico e antioxidante' },
      { name: 'Óleos voláteis', description: 'ação relaxante e carminativa (para gases e cólicas)' },
    ],
    therapeuticUses: {
      nervousSystem: ['Calmante leve sem dependência', 'Trata insônia, ansiedade, estresse', 'Equilibra o sistema nervoso'],
      digestiveSystem: ['Ajuda em gastrite, má digestão e refluxo nervoso', 'Alivia cólicas intestinais e gases'],
      skin: ['Trata conjuntivite (compressas)', 'Acalma dermatites e peles sensíveis', 'Queimaduras leves'],
    },
    spiritualUses: {
      emotionalHealing: ['Rompe nós energéticos do passado', 'Acalma ambientes com brigas', 'Adoça aura de pessoas endurecidas'],
      associatedTo: ['Oxum', 'Anjos da guarda', 'Crianças espirituais'],
    },
    ritual: {
        title: 'Banho Ritual de Paz',
        description: 'Ferva um punhado de flores em 1 litro de água. Coe, espere amornar e jogue do pescoço para baixo antes de dormir para acalmar mágoas e limpar energias pesadas.'
    },
    pregnancyWarning: 'Considerada segura em doses moderadas, mas o excesso deve ser evitado. Sempre consulte um profissional.',
  },
  {
    id: 9,
    slug: 'folha-de-amora',
    name: 'Folha de Amora',
    icon: '🌿',
    scientificName: 'Morus nigra',
    subtitle: 'A Guardiã do Sangue Feminino, da Juventude Celular e do Hormônio Sereno',
    color: '#d946ef',
    activePrinciples: [
      { name: 'Fitoestrógenos naturais', description: 'regulam os níveis de estrogênio' },
      { name: 'Flavonoides e polifenóis', description: 'antioxidantes potentes' },
      { name: 'Ácido gálico e rutina', description: 'anti-inflamatórios e protetores vasculares' },
      { name: 'Cálcio, potássio e magnésio', description: 'minerais essenciais' },
    ],
    therapeuticUses: {
      gynecological: ['Alivia sintomas da TPM e menopausa (calores, irritação)', 'Regula menstruação desregulada', 'Suaviza cólicas menstruais'],
      bonesAndNails: ['Fortalece ossos e previne osteoporose'],
      circulatorySystem: ['Melhora circulação e reduz inchaço'],
      nervousSystem: ['Protege neurônios, ajuda na memória e ansiedade leve'],
    },
    spiritualUses: {
      emotionalHealing: ['Fortalece a linhagem feminina', 'Acalma o "fogo" do corpo sem apagar a paixão', 'Ajuda a fazer as pazes com a natureza cíclica'],
    },
    ritual: {
      title: 'Banho Ritual de Acolhimento',
      description: 'Cozinhe um punhado de folhas em 1 litro de água. Coe e derrame do pescoço para baixo, ideal para momentos de oscilação emocional e transições de vida.',
    },
    pregnancyWarning: 'Não indicado para gestantes sem orientação médica. O uso deve ser cíclico, com pausas.',
  },
  {
    id: 8,
    slug: 'cannabis',
    name: 'Cannabis',
    icon: '🌿',
    scientificName: 'Cannabis sativa/indica',
    subtitle: 'A guardiã da expansão consciente, da dor silenciosa e da cura multidimensional',
    color: '#4ade80',
    activePrinciples: [
      { name: 'CBD (Cannabidiol)', description: 'ansiolítico, anti-inflamatório, anticonvulsivo' },
      { name: 'THC (Tetrahidrocanabinol)', description: 'analgésico, psicoativo, relaxante profundo' },
      { name: 'CBG, CBN, CBC', description: 'moduladores do sistema endocanabinoide' },
      { name: 'Terpenos (Mirceno, Limoneno)', description: 'ação terapêutica e aromática combinada' },
    ],
    therapeuticUses: {
      nervousSystem: ['Alívio da ansiedade e estresse', 'Auxiliar em autismo, Parkinson, epilepsia', 'Regulação do sono e agitação mental'],
      musculoskeletal: ['Reduz dores crônicas, artrite, fibromialgia', 'Relaxante muscular', 'Diminui inflamações articulares'],
      skin: ['Tratamento tópico de psoríase e eczemas', 'Reduz acne e inflamações cutâneas'],
    },
    spiritualUses: {
       meditation: ['Abertura de consciência', 'Insights profundos e meditação guiada', 'Cura emocional ancestral', 'Expansão da consciência com propósito'],
    },
    extraInfo: {
        title: 'Sistema Endocanabinoide',
        description: 'Nosso corpo possui um sistema que regula sono, humor, dor, apetite e inflamações. A cannabis atua diretamente nesse sistema, promovendo equilíbrio.',
    },
    ritual: {
      title: 'Uso Espiritual Consciente',
      description: 'A cannabis é uma planta de poder para meditação e expansão da consciência. Use com propósito claro, em ambiente seguro e com respeito, para acessar insights e curas emocionais. Nunca use em excesso ou com desequilíbrio emocional, pois pode amplificar sombras internas.',
    },
    specialWarning: 'O uso de Cannabis, mesmo que medicinal, deve respeitar a legislação vigente no seu país/região. No Brasil, produtos à base de CBD são legalizados mediante prescrição médica. Contraindicado para gestantes e pessoas com histórico de psicose.',
  },
  {
    id: 6,
    slug: 'babosa',
    name: 'Babosa',
    icon: '🌿',
    scientificName: 'Aloe barbadensis miller',
    subtitle: 'A guardiã da regeneração celular, da cura íntima e da força ancestral do deserto',
    color: '#22c55e',
    activePrinciples: [
      { name: 'Aloína (na casca)', description: 'laxante e tóxica em excesso' },
      { name: 'Polissacarídeos', description: 'fortalecem o sistema imunológico' },
      { name: 'Enzimas digestivas', description: 'ajudam na regeneração do intestino' },
      { name: 'Vitaminas e Minerais', description: 'A, C, E, complexo B, zinco, magnésio, cálcio' },
      { name: 'Saponinas e ligninas', description: 'ação antibiótica, antifúngica e penetrante profunda' },
    ],
    therapeuticUses: {
      skin: ['Cicatriza feridas, queimaduras, dermatites', 'Trata acne, psoríase, coceiras e alergias', 'Lubrifica mucosa vaginal (uso externo)'],
      digestiveSystem: ['Regenera mucosa do estômago e intestino (uso interno do gel)', 'Útil em gastrite, úlceras e constipação leve'],
      hair: ['Fortalece, hidrata e estimula o crescimento', 'Trata caspa, queda e oleosidade'],
    },
    spiritualUses: {
      energeticCleansing: ['Serve como escudo energético contra invasões', 'Limpa mágoas antigas e doenças vibracionais'],
      emotionalHealing: ['Traz vida onde houve dor', 'Reconecta com a força da mulher medicina interna', 'Protege o útero e a pele da alma'],
    },
    ritual: {
      title: 'Banho Ritual de Regeneração',
      description: 'Bata o gel de 1 folha com 500 ml de água morna e um punhado de camomila. Coe e aplique no corpo (inclusive em regiões íntimas), deixe agir por 10 minutos e enxague. Ideal após relações tóxicas, abusos ou adoecimentos do útero e da libido.',
    },
    specialWarning: 'Atenção ao uso interno! Consumir apenas o gel cristalino, SEM a casca ou a seiva amarela (aloína), que é tóxica. O uso prolongado pode ser prejudicial. Contraindicado para gestantes, lactantes e crianças pequenas sem orientação profissional.',
  },
  {
    id: 7,
    slug: 'cavalinha',
    name: 'Cavalinha',
    icon: '🌿',
    scientificName: 'Equisetum arvense',
    subtitle: 'A guardiã da purificação, estrutura óssea e beleza celular',
    color: '#a8a29e', // a neutral, earthy tone
    activePrinciples: [
      { name: 'Silício orgânico', description: 'essencial para colágeno, pele, unhas e ossos' },
      { name: 'Flavonoides', description: 'antioxidantes e anti-inflamatórios' },
      { name: 'Saponinas e taninos', description: 'adstringentes e cicatrizantes' },
      { name: 'Potássio e cálcio', description: 'reequilibram eletrólitos e fortalecem os rins' },
    ],
    therapeuticUses: {
      urinarySystem: ['Potente diurética natural', 'Elimina toxinas e acúmulos', 'Auxilia em infecções urinárias leves, inchaços e celulites'],
      bonesAndNails: ['Fortalece cabelos quebradiços e unhas fracas', 'Previne osteoporose e descalcificação'],
      circulatorySystem: ['Melhora elasticidade dos vasos', 'Auxilia no controle de sangramentos', 'Útil em processos de cicatrização'],
    },
    spiritualUses: {
      innerWatersCleansing: ['Limpa o sangue ancestral e as águas internas', 'Fortalece o eixo vertical (espinha espiritual)', 'Recupera firmeza após traumas ou perdas'],
    },
    ritual: {
      title: 'Banho Ritual de Firmeza',
      description: 'Ferva a cavalinha em 1L de água, coe e derrame do pescoço para baixo para limpar o que ficou retido, recuperar a firmeza e se levantar com clareza.',
    },
    specialWarning: 'Contraindicado para gestantes, lactantes e pessoas com insuficiência renal crônica. O uso interno deve ser em ciclos curtos (máximo 10 dias) com pausas, para não sobrecarregar os rins.',
  },
  {
    id: 2,
    slug: 'folha-de-mamao',
    name: 'Folha de Mamão',
    icon: '🌿',
    scientificName: 'Carica papaya',
    subtitle: 'A Cura Amarga da Sabedoria',
    color: '#f97316',
    activePrinciples: [
      { name: 'Papaína e Quimopapaína', description: 'enzimas digestivas e de limpeza hepática' },
      { name: 'Alcaloides (Carpaína)', description: 'ação antiviral e antiparasitária' },
      { name: 'Flavonoides e Taninos', description: 'antioxidantes e anti-inflamatórios' },
      { name: 'Compostos Hematopoiéticos', description: 'ajudam na recuperação de plaquetas e glóbulos vermelhos' },
    ],
    therapeuticUses: {
      digestiveSystem: ['Combate vermes intestinais', 'Auxilia na digestão de proteínas', 'Limpeza do fígado'],
      general: ['Fortalece o sistema imunológico', 'Combate febres virais (dengue, malária)', 'Alivia dores e inflamações internas'],
      skin: ['Trata acne, verrugas, micoses e inflamações de pele'],
    },
    spiritualUses: {
      energeticCleansing: ['Purificação profunda do corpo sutil', 'Retira cargas pesadas e energias parasitárias', 'Limpa miasmas do plexo solar'],
      emotionalHealing: ['Corta energias de inveja', 'Ideal para banhos de limpeza após doenças'],
    },
    ritual: {
        title: 'Banho Ritual de Purificação Amarga',
        description: 'Faça uma infusão de 1 folha picada em 1 litro de água. Deixe amornar, coe e jogue do pescoço para baixo, com a intenção de purificar o corpo e fortalecer o espírito. Pode ser combinado com arruda para defesa.'
    },
    specialWarning: 'O uso interno (chá ou suco) deve ser moderado (máximo 5 dias). Contraindicado para gestantes e lactantes. O excesso pode irritar o estômago.'
  },
  {
    id: 3,
    slug: 'alecrim',
    name: 'Alecrim',
    icon: '🌿',
    scientificName: 'Rosmarinus officinalis',
    subtitle: 'O Guardião da Clareza, Alegria e Vitalidade',
    color: '#3b82f6',
    activePrinciples: [
      { name: 'Óleo essencial', description: 'rico em cineol, cânfora e pineno' },
      { name: 'Ácidos fenólicos e flavonoides', description: 'antioxidantes potentes' },
      { name: 'Taninos', description: 'ação anti-inflamatória e antibacteriana' },
      { name: 'Compostos estimulantes', description: 'ativam circulação e sistema nervoso' },
    ],
    therapeuticUses: {
      nervousSystem: ['Estimulante da memória e foco', 'Fadiga mental e depressão leve', 'TPM, ansiedade, esgotamento', 'Dores de cabeça emocionais'],
      skin: ['Tônico capilar estimulante', 'Reduz oleosidade e acne', 'Tônico facial refrescante'],
      gynecological: ['Equilibra útero (uso externo)', 'Melhora dores menstruais', 'Tonifica região pélvica'],
      hair: ['Tônico capilar estimulante', 'Reduz oleosidade e acne'],
    },
    spiritualUses: {
      solarPlant: ['Rompe demandas', 'Protege contra inveja', '"Acorda o espírito"', 'Limpeza + ativação de aura'],
      archetypes: ['Sol (vitalidade)', 'Arcanjo Miguel (proteção)', 'Ogum (força e coragem)'],
    },
    ritual: {
      title: 'Ritual de Ativação',
      description: 'Para momentos de fraqueza espiritual: Prepare chá forte de alecrim, tome banho normal, derrame o chá do pescoço para baixo com intenção de ativação. Diga: "Que Miguel me guie, que Ogum abra meus caminhos, que a luz volte ao meu peito."',
    },
  },
  {
    id: 4,
    slug: 'manjericao-roxo',
    name: 'Manjericão Roxo',
    icon: '🌿',
    scientificName: 'Ocimum basilicum var. purpurascens',
    subtitle: 'A Planta da Nobreza Espiritual e da Proteção Profunda',
    color: '#8b5cf6',
    activePrinciples: [
      { name: 'Óleos essenciais', description: 'eugenol, linalol, cineol (calmante e bactericida)' },
      { name: 'Antocianinas', description: 'pigmentos roxos com forte ação antioxidante' },
      { name: 'Flavonoides', description: 'anti-inflamatórios e adaptógenos' },
      { name: 'Compostos calmantes', description: 'equilibram sistema nervoso' },
    ],
    therapeuticUses: {
      emotionalSystem: ['Calmante suave natural', 'Alivia estresse e tristeza', 'TPM, luto, melancolia', 'Crises de pânico'],
      skin: ['Calmante para pele inflamada', 'Antisséptico natural', 'Ameniza coceiras alérgicas'],
      digestiveSystem: ['Alivia gases e cólicas', 'Acalma estômago nervoso', 'Estimula fígado suavemente'],
    },
    spiritualUses: {
      psychicProtection: ['Limpeza de miasmas emocionais', 'Fechamento de aura', 'Fortalece campo energético', 'Proteção contra feitiços'],
      emotionalHealing: ['Pós-rompimentos amorosos', 'Reestrutura identidade espiritual', 'Cura traumas do coração'],
    },
    ritual: {
      title: 'Banho Ritual de Proteção',
      description: 'Ferva um punhado de folhas em 1 litro de água, coe e espere esfriar. Após banho higiênico, derrame do coração para baixo mentalizando cura emocional e selamento da aura. Ideal com pontos de Ogum ou Iansã.',
    },
    pregnancyWarning: 'Evitar em excesso durante a gravidez (internamente), pois estimula circulação pélvica.',
  },
  {
    id: 5,
    slug: 'hortela',
    name: 'Menta (Hortelã-pimenta)',
    icon: '❄️',
    scientificName: 'Mentha piperita',
    subtitle: 'A Guardiã da Clareza Mental, do Alívio e da Renovação',
    color: '#5eead4',
    activePrinciples: [
      { name: 'Mentol', description: 'analgésico, descongestionante, antisséptico' },
      { name: 'Flavonoides e taninos', description: 'anti-inflamatórios, antioxidantes' },
      { name: 'Óleos essenciais', description: 'revigorantes, estimulantes circulatórios' },
      { name: 'Ácido rosmarínico', description: 'antialérgico e neuroprotetor' },
    ],
    therapeuticUses: {
      respiratory: ['Descongestiona vias aéreas (rinite, sinusite, gripes)'],
      nervousSystem: ['Estimula o foco, combate a fadiga mental', 'Alivia dores de cabeça e enxaqueca (uso externo e inalado)'],
      digestiveSystem: ['Potente carminativo (diminui gases e cólicas)', 'Alivia náuseas e má digestão', 'Refresca o trato gastrointestinal irritado'],
      thermoregulator: ['Reduz a sensação de calor corporal', 'Revigora em casos de cansaço extremo', 'Usada para baixar febre naturalmente (compressas)'],
    },
    spiritualUses: {
      clarityAndProtection: ['Limpeza de pensamentos densos', 'Corte de laços mentais confusos', 'Restauração do frescor interior', 'Expulsão de obsessores e energias pegajosas'],
      associatedTo: ['Elemento Ar', 'Lua Crescente'],
    },
  },
  {
    id: 12,
    slug: 'cravo-da-india',
    name: 'Cravo-da-Índia',
    icon: '🔥',
    scientificName: 'Syzygium aromaticum',
    subtitle: 'O Guardião do Fogo Interno, da Proteção e da Cura Digestiva e Feminina',
    color: '#dc2626',
    activePrinciples: [
      { name: 'Eugenol', description: 'potente analgésico, antifúngico e antiviral' },
      { name: 'Taninos', description: 'adstringentes, cicatrizantes' },
      { name: 'Flavonoides e triterpenos', description: 'antioxidantes' },
      { name: 'Óleo essencial de cravo', description: 'ação aquecedora, estimulante, protetora' },
    ],
    therapeuticUses: {
      digestiveSystem: ['Estimula os sucos digestivos', 'Alivia gases, náuseas e má digestão', 'Ajuda em casos de parasitas intestinais'],
      gynecological: ['Ameniza cólicas menstruais', 'Reativa a libido e a circulação pélvica', 'Estimula o útero energeticamente (com moderação)'],
      oralHealth: ['Anti-inflamatório e antisséptico para gengivas e aftas', 'Combate mau hálito e infecções leves na garganta'],
      general: ['Combate fungos e bactérias, sendo útil para micoses (uso externo)']
    },
    spiritualUses: {
      personalPower: ['Ativação do fogo do plexo solar (autoconfiança)', 'Aumenta o magnetismo pessoal', 'Banimento e blindagem'],
      energeticCleansing: ['Banhos de proteção e corte de demandas', 'Expulsa inveja, frio espiritual e apatia'],
    },
    ritual: {
      title: 'Banho Ritual de Poder Pessoal',
      description: 'Ferva 7 cravos em 1L de água (pode adicionar canela). Tome do pescoço para baixo com intenção de expulsar inveja e apatia, e firmar seu poder pessoal.',
    },
    specialWarning: 'Evitar o uso em gestantes. Usar com cautela em peles sensíveis.'
  },
  {
    id: 13,
    slug: 'erva-doce',
    name: 'Erva-Doce',
    icon: '🌼',
    scientificName: 'Foeniculum vulgare',
    subtitle: 'A Guardiã da Doçura, do Útero e do Alívio do Vento Interno',
    color: '#a3e635',
    activePrinciples: [
        { name: 'Anetol', description: 'antiespasmódico, digestivo, carminativo' },
        { name: 'Fenchona', description: 'estimulante e expectorante' },
        { name: 'Flavonoides', description: 'antioxidantes, reguladores hormonais' },
        { name: 'Óleo essencial de funcho', description: 'regulador do ciclo menstrual e da digestão' },
    ],
    therapeuticUses: {
        digestiveSystem: ['Alivia gases, inchaços, azia e má digestão', 'Excelente para bebês com cólicas (chá leve)', 'Suaviza o trato gastrointestinal irritado'],
        gynecological: ['Regula menstruação e ameniza cólicas', 'Estimula a produção de leite em lactantes', 'Acalma o útero emocional (TPM, menopausa)'],
        nervousSystem: ['Calmante leve, ajuda no sono e na ansiedade', 'Indicada para crianças agitadas ou com insônia leve'],
    },
    spiritualUses: {
        emotionalHealing: ['Abre caminhos amorosos e energias suaves', 'Desinflama campos sutis "azedos" ou "raivosos"'],
    },
    ritual: {
        title: 'Banho Ritual de Doçura',
        description: 'Ferva 1L de água com 1 colher de sopa de sementes. Coe e jogue do pescoço para baixo com intenção de reconectar-se ao prazer da vida e ao afeto. Ideal para reaproximar casais.',
    },
    pregnancyWarning: 'Evitar excesso em gestantes ou quem tem histórico de doenças hormônio-dependentes.',
  },
  {
    id: 14,
    slug: 'melissa',
    name: 'Melissa',
    icon: '✨',
    scientificName: 'Melissa officinalis',
    subtitle: 'A Guardiã do Coração Calmo, do Sono e da Intuição Suave',
    color: '#a7f3d0', // very light, calming green
    activePrinciples: [
      { name: 'Citral e citronelal', description: 'calmantes, relaxantes musculares' },
      { name: 'Flavonoides', description: 'antioxidantes, protetores cardíacos' },
      { name: 'Ácido rosmarínico', description: 'ansiolítico natural, neuroprotetor' },
      { name: 'Óleo essencial', description: 'suave, equilibrante, antidepressivo leve' },
    ],
    therapeuticUses: {
      nervousSystem: ['Alivia ansiedade, estresse e agitação mental', 'Induz ao sono natural, sem dependência', 'Reduz sintomas de TPM emocional e irritabilidade'],
      circulatorySystem: ['Regula batimentos cardíacos acelerados por nervosismo', 'Acalma palpitações leves', 'Pode ajudar em hipertensão leve de origem emocional'],
      digestiveSystem: ['Alivia má digestão ligada ao estresse', 'Reduz gases e cólicas intestinais', 'Relaxa o corpo e as vísceras (efeito antiespasmódico)'],
    },
    spiritualUses: {
      emotionalHealing: ['Curar corações magoados ou em luto', 'Acalmar casas tensas ou com conflitos familiares', 'Abrir caminhos de amor suave e proteção de Vênus'],
    },
    ritual: {
      title: 'Banho Ritual de Ternura',
      description: 'Ferva 1L de água. Junte 2 colheres de folhas de melissa, 1 rosa branca e 1 pitada de açúcar cristal. Abafe, coe e tome o banho do pescoço para baixo à noite.',
    },
    specialWarning: 'Evitar uso excessivo com antidepressivos ou hipotensores.',
  },
  {
    id: 15,
    slug: 'arruda',
    name: 'Arruda',
    icon: '🌿',
    scientificName: 'Ruta graveolens',
    subtitle: 'A Espada Verde da Alma e da Proteção Mística',
    color: '#166534', // a deep, protective green
    activePrinciples: [
      { name: 'Rutina e quercetina', description: 'flavonoides com ação anti-inflamatória' },
      { name: 'Óleo essencial', description: 'contém metilnonilcetona e ésteres aromáticos' },
      { name: 'Alcaloides potentes', description: 'ação inseticida, antisséptica e emenagoga' },
    ],
    therapeuticUses: {
      skin: ['Em chá bem diluído para coceiras, micoses e feridas (uso externo)', 'Auxilia em alergias e infecções cutâneas leves'],
      gynecological: ['Banho de assento para purificar energias do ventre e sexualidade'],
      nervousSystem: ['Banhos ou defumações para afastar cargas emocionais densas'],
    },
    spiritualUses: {
      psychicProtection: ['Afasta obsessores e cargas emocionais', 'Alivia dores de cabeça de fundo espiritual', 'Corta demandas e protege contra inveja e mau-olhado'],
      associatedTo: ['Ogum (corte de demandas)', 'Oxalá (purificação)', 'Arcanjo Miguel (proteção espiritual)'],
    },
    extraInfo: {
        title: 'Dica Especial de Xamã',
        description: 'Plante uma arruda na porta de casa ou na sacada. Ela absorve demandas, avisa quando tem energia negativa (amarela ou seca) e é um talismã vivo.'
    },
    ritual: {
      title: 'Banho de Descarrego e Proteção',
      description: 'Ferva um punhado de arruda em 1L de água e coe. Após o banho higiênico, derrame do pescoço para baixo mentalizando: "Que tudo que não me pertence vá embora. Que a luz volte a brilhar em mim." Use no máximo 1x por semana.'
    },
    specialWarning: 'Planta de uso exclusivamente EXTERNO. A ingestão é tóxica, venenosa e abortiva em doses mínimas. Nunca use o óleo essencial puro na pele. Evitar completamente durante a gravidez.',
  },
  {
    id: 16,
    slug: 'boldo-da-terra',
    name: 'Boldo-da-terra',
    icon: '🍃',
    scientificName: 'Plectranthus barbatus',
    subtitle: 'A Folha do Fígado, da Verdade e do Descarrego',
    color: '#15803d',
    activePrinciples: [
      { name: 'Óleo essencial', description: 'rico em carvacrol, timol e eugenol (bactericida)' },
      { name: 'Flavonoides e alcaloides', description: 'antioxidantes' },
      { name: 'Compostos amargos', description: 'ativam fígado e vesícula' },
    ],
    therapeuticUses: {
      digestiveSystem: ['Estimula fígado, vesícula e estômago', 'Alivia náuseas, gases e refluxo', 'Usado para "ressaca espiritual" (e literal)'],
      skin: ['Desintoxicante e levemente adstringente', 'Ajuda em acne, coceiras e inflamações de pele'],
      gynecological: ['Banho de assento para limpeza sutil do útero', 'Auxilia na TPM ligada à sobrecarga do fígado'],
    },
    spiritualUses: {
      energeticCleansing: ['Limpeza de energias pesadas e "peso" no corpo', 'Expurgo do que intoxica mente e espírito'],
      emotionalHealing: ['Para momentos de "não aguento mais"', 'Reconexão com a própria integridade'],
      associatedTo: ['Obaluaiê/Omolu (cura profunda)', 'Arcanjo Rafael (cura pelo amargo)', 'Nanã (purificação do passado)'],
    },
    ritual: {
        title: 'Ritual Xamânico com Boldo',
        description: 'Tome um chá leve, acenda uma vela verde e tome um banho com o chá de boldo. Deite-se em silêncio, respire sentindo o fígado e diga: "Eu me limpo, eu me curo, eu me lembro da minha luz."'
    },
    pregnancyWarning: 'Deve ser usado com moderação, o excesso sobrecarrega o fígado. Evitar em gestantes.',
  },
  {
    id: 17,
    slug: 'guine',
    name: 'Guiné',
    icon: '🌿',
    scientificName: 'Petiveria alliacea',
    subtitle: 'A Guardiã da Alma e Rasgadora de Maldições',
    color: '#14532d', 
    activePrinciples: [
      { name: 'Compostos sulfurados', description: 'ação bactericida e antifúngica semelhante ao alho' },
      { name: 'Alcaloides', description: 'ação repelente e anti-inflamatória' },
      { name: 'Compostos voláteis', description: 'associados à purificação astral' },
      { name: 'Carga eletromagnética', description: 'possui uma aura vegetal naturalmente forte' }
    ],
    therapeuticUses: {
      skin: ['Anti-inflamatória, cicatrizante e antisséptica', 'Micoses de pele e coceiras de fundo emocional', 'Dores musculares com origem energética'],
      gynecological: ['Banho de assento para retirar cargas do ventre', 'Alivia sintomas ligados à opressão espiritual, cansaço e medo']
    },
    spiritualUses: {
      psychicProtection: ['Corte de demanda e desobsessão', 'Limpeza de ancestralidade negativa', 'Fechamento de corpo e libertação energética profunda'],
      associatedTo: ['Ogum (guerreiro e cortador)', 'Exu (guardiões de fronteira)', 'Arcanjo Miguel (corte do mal)', 'Pretos Velhos (cura do mato)']
    },
    extraInfo: {
        title: 'Dica de Xamã',
        description: 'Para proteger a casa, coloque uma folha de guiné num copo com sal grosso e água atrás da porta. Troque toda segunda-feira.'
    },
    ritual: {
      title: 'Banho de Guiné (Corte e Limpeza)',
      description: 'Ferva um punhado de guiné em 1L de água. Coe e, após seu banho normal, derrame do pescoço para baixo com firme intenção de corte e libertação.'
    },
    specialWarning: 'Planta de uso exclusivamente EXTERNO. A ingestão é TÓXICA e só deve ser feita com acompanhamento profissional experiente. Evite o uso por muitos dias seguidos. Não indicada para gestantes ou pessoas em depressão profunda sem acompanhamento.',
  },
  {
    id: 18,
    slug: 'guaco',
    name: 'Guaco',
    icon: '🌿',
    scientificName: 'Mikania glomerata',
    subtitle: 'A Serpente Verde da Cura, do Alívio e da Respiração Sagrada',
    color: '#34d399', 
    activePrinciples: [
      { name: 'Cumarina', description: 'relaxante brônquico e vasodilatador' },
      { name: 'Ácido caurenoico', description: 'anti-inflamatório' },
      { name: 'Taninos e flavonoides', description: 'ação mucolítica e expectorante' }
    ],
    therapeuticUses: {
      respiratory: ['Alivia tosse, gripe, asma e bronquite', 'Dilui secreções e "abre o peito"', 'Age como um "óleo de desobstrução" do corpo'],
      skin: ['Calmante para pele inflamada', 'Auxilia em coceiras alérgicas e dermatites de fundo emocional', 'Dor muscular (ação rubefaciente suave)'],
      gynecological: ['Banho de assento suave para aliviar cólicas leves e tensão pré-menstrual']
    },
    spiritualUses: {
      emotionalHealing: ['Abrir o coração fechado', 'Tirar mágoas e tristezas antigas', 'Ajudar a respirar após traumas, luto e rompimentos'],
      associatedTo: ['Oxóssi (cura do mato)', 'Arcanjo Rafael (cura e expansão)', 'Serpente ancestral (sabedoria, respiração, renascimento)']
    },
    ritual: {
      title: 'Defumação / Inalação Ritual',
      description: 'Ferva folhas de guaco em água e inale o vapor com olhos fechados e respiração consciente. Use como um "respiro xamânico" em rituais ou antes de dormir.'
    },
    specialWarning: 'Não usar por mais de 10 dias seguidos. Proibido para hemofílicos, pessoas com problemas hepáticos ou que usam anticoagulantes. Não usar em gestantes.',
  },
  {
    id: 19,
    slug: 'folha-de-limao-siciliano',
    name: 'Folha de Limão-Siciliano',
    icon: '🍋',
    scientificName: 'Citrus limon',
    subtitle: 'A Erva da Luz, Clareza e Purificação do Corpo e da Mente',
    color: '#fde047',
    activePrinciples: [
      { name: 'Óleo essencial', description: 'limoneno, citral, geraniol' },
      { name: 'Flavonoides', description: 'antioxidantes' },
      { name: 'Compostos com ação', description: 'antisséptica, digestiva, calmante e energizante' }
    ],
    therapeuticUses: {
      respiratory: ['Alivia congestão leve e gripe'],
      digestiveSystem: ['Estimula o apetite', 'Equilibra acidez estomacal', 'Pode ajudar no controle de náuseas'],
      skin: ['Antisséptico suave', 'Refrescante', 'Ideal para pele oleosa'],
      hair: ['Couro cabeludo com caspa ou suor excessivo']
    },
    spiritualUses: {
      energeticCleansing: ['Purificador espiritual de alta vibração', 'Limpeza de casas e objetos'],
      emotionalHealing: ['Traz leveza, discernimento e frescor à alma', 'Quebra de tristeza sem explicação'],
      associatedTo: ['Oxalá e Oxum (claridade, pureza e beleza)', 'Arcanjo Jofiel (elevação da mente)', 'Elementais do ar e do sol']
    },
    ritual: {
      title: 'Banho Ritual de Luz',
      description: 'Ferva as folhas em água. Coe e use após banho higiênico, derramando do pescoço para baixo com a intenção: "Eu limpo com luz, eu purifico com verdade. Que o sol volte a brilhar em minha alma."'
    },
    extraInfo: {
        title: 'Dica de Xamã',
        description: 'Faça um “chá de aura” com folhas de limão-siciliano, camomila e um cristal citrino dentro da jarra. Deixe ao sol por 2h e use como água de banho, limpeza de altar ou borrifador de ambiente.'
    },
    specialWarning: 'Uso interno deve ser moderado e sempre com infusão leve (nunca ingerir óleo essencial puro!)'
  },
  {
    id: 20,
    slug: 'folha-de-jabuticabeira',
    name: 'Folha de Jabuticabeira',
    icon: '🌳',
    scientificName: 'Plinia cauliflora',
    subtitle: 'A Guardiã do Silêncio Interior, da Ancestralidade e da Pele',
    color: '#4a044e',
    activePrinciples: [
      { name: 'Compostos fenólicos e flavonoides', description: 'potentes antioxidantes' },
      { name: 'Taninos', description: 'ação adstringente e cicatrizante' },
      { name: 'Propriedades calmantes e anti-inflamatórias', description: 'para a pele e mucosas' }
    ],
    therapeuticUses: {
      skin: ['Calmante para peles irritadas ou sensíveis', 'Ajuda em coceiras leves, dermatites e assaduras', 'Infecções cutâneas de fundo emocional'],
      gynecological: ['Banho de assento para desconfortos leves'],
      digestiveSystem: ['Tradicionalmente usado para tratar diarreia'],
      urinarySystem: ['Auxilia em infecções urinárias leves'],
      nervousSystem: ['Suave sedativo, auxilia no relaxamento e insônia leve']
    },
    spiritualUses: {
      emotionalHealing: ['Cura traumas silenciosos', 'Acalma espíritos agitados', 'Reconexão com o corpo após perdas ou repressões'],
      psychicProtection: ['Protege a casa com ternura e firmeza']
    },
    ritual: {
      title: 'Banho Ritual de Enraizamento',
      description: 'Ferva um punhado de folhas em 1L de água. Coe e, após o banho, derrame lentamente do coração para baixo, meditando em silêncio com os pés no chão. Frase de poder: “Eu me nutro das raízes que me sustentam. A cura do tempo vive em mim. Minha pele é minha história, e nela repousa a luz da Terra.”'
    },
    extraInfo: {
        title: 'Dica de Xamã',
        description: 'Se puder, sente-se ao pé de uma jabuticabeira. Encoste as costas no tronco, respire fundo e diga mentalmente: “Avó Terra, me cura em silêncio. Me dá força sem grito, me dá amor sem ruído.”'
    }
  },
  {
    id: 21,
    slug: 'folha-de-pitanga',
    name: 'Folha de Pitanga',
    icon: '🌿',
    scientificName: 'Eugenia uniflora',
    subtitle: 'A Guardiã do Corpo Tropical, da Pele e do Espírito Vibrante',
    color: '#ef4444',
    activePrinciples: [
      { name: 'Óleo essencial (rico em sesquiterpenos)', description: 'antisséptico, antimicrobiano, repelente natural' },
      { name: 'Taninos', description: 'adstringentes, cicatrizantes' },
      { name: 'Flavonoides', description: 'antioxidantes, anti-inflamatórios' },
      { name: 'Ácido gálico e polifenóis', description: 'tonificantes e digestivos' }
    ],
    therapeuticUses: {
      skin: ['Combate oleosidade e acne', 'Trata feridas leves, picadas, inflamações cutâneas'],
      hair: ['Tônico capilar natural para brilho e força'],
      general: ['Reduz febres leves', 'Alivia dores de cabeça e musculares', 'Age como analgésico leve'],
      digestiveSystem: ['Combate infecções intestinais leves', 'Auxilia na digestão'],
      urinarySystem: ['Auxilia em infecções urinárias leves'],
    },
    spiritualUses: {
      psychicProtection: ['Proteção contra inveja', 'Cansaço espiritual', 'Energia de doenças'],
      energeticCleansing: ['Limpeza energética', 'Fortalece o campo áurico'],
      associatedTo: ['Oxóssi', 'Encantos da mata']
    },
    ritual: {
      title: 'Banho Ritual de Proteção e Vigor',
      description: 'Ferva 1L de água com folhas de pitanga e alecrim. Coe, deixe esfriar e jogue do pescoço para baixo ao entardecer, com a intenção de renovar suas energias e se proteger. Pode ser usado com um cristal verde ou citrino.'
    },
    pregnancyWarning: 'Evitar em grandes quantidades durante a gestação.',
  },
  {
    id: 22,
    slug: 'erva-de-santa-maria',
    name: 'Erva-de-Santa-Maria (Mastruz)',
    icon: '🌿',
    scientificName: 'Chenopodium ambrosioides',
    subtitle: 'A Grande Purificadora do Corpo e da Alma',
    color: '#16a34a',
    activePrinciples: [
      { name: 'Ascaridol', description: 'antiparasitário e antimicrobiano potente' },
      { name: 'Óleos essenciais voláteis', description: 'anti-inflamatórios e antifúngicos' },
      { name: 'Saponinas e taninos', description: 'expectorantes e adstringentes' },
      { name: 'Flavonoides', description: 'antioxidantes e imunomoduladores' }
    ],
    therapeuticUses: {
      digestiveSystem: ['Eficaz contra lombrigas e outros vermes intestinais', 'Estimula a digestão e alivia dores abdominais leves'],
      respiratory: ['Expectorante natural para bronquites, tosses e resfriados'],
      general: ['Estimula a defesa natural do corpo', 'Auxilia na recuperação de infecções leves e inflamações']
    },
    spiritualUses: {
      energeticCleansing: ['Expulsa miasmas, inveja, feitiços e obsessores'],
      psychicProtection: ['Fortalece médiuns, rezadeiras e xamãs após sessões intensas'],
    },
    ritual: {
      title: 'Banho Ritual de Descarrego',
      description: 'Ferva um punhado de folhas frescas em 1L de água, abafe por 10 minutos. Jogue do pescoço para baixo em dias de Lua Minguante com a intenção de dissolver o que não te pertence e retornar ao seu centro.'
    },
    specialWarning: 'Planta forte que contém compostos que podem ser tóxicos em excesso. Contraindicada para gestantes, lactantes e crianças pequenas. O uso interno deve ser por curto período (máximo 5 dias) para evitar intoxicação.',
  },
  {
    id: 23,
    slug: 'rosas',
    name: 'Rosas',
    icon: '🌹',
    scientificName: 'Rosa spp.',
    subtitle: 'As Guardiãs do Amor, da Beleza e da Frequência do Coração',
    color: '#f472b6',
    activePrinciples: [
      { name: 'Óleo essencial de rosa', description: 'antidepressivo, harmonizador hormonal, afrodisíaco' },
      { name: 'Taninos', description: 'adstringentes e cicatrizantes para a pele' },
      { name: 'Flavonoides', description: 'antioxidantes, regeneradores celulares' },
      { name: 'Mucilagens', description: 'calmantes, hidratantes e anti-inflamatórias suaves' }
    ],
    therapeuticUses: {
      emotionalSystem: ['Acalma o coração ferido e ansioso', 'Eleva a autoestima e a confiança feminina', 'Suaviza traumas emocionais e bloqueios afetivos'],
      skin: ['Hidrata, suaviza e regenera a pele', 'Indicada para peles sensíveis, maduras ou inflamadas', 'Clareia manchas leves e fecha poros'],
      gynecological: ['Harmoniza o útero emocional e físico', 'Usada em banhos pós-menstruais, pós-parto ou de reconexão', 'Atua como afrodisíaco sutil e purificador vaginal']
    },
    spiritualUses: {
      emotionalHealing: ['Banhos de amor-próprio, reconciliação e libertação emocional', 'Criação de amuletos e águas floridas', 'Rituais lunares, bodas, bênçãos e iniciações femininas']
    },
    ritual: {
      title: 'Banho Ritual de Amor e Beleza',
      description: 'Infusão de 3 rosas (branca, vermelha e rosa) em 1L de água quente. Pode adicionar mel, anis-estrelado ou água de flor de laranjeira. Jogar do pescoço para baixo, de preferência em noite de Lua Cheia, mentalizando a frase: “Que o amor me envolva. Que minha alma floresça. Que minha beleza seja o espelho do meu coração.”'
    },
    specialWarning: 'Evitar uso de rosas não orgânicas para ingestão (chás) devido a agrotóxicos. Sempre use pétalas de procedência segura e comestível.',
  },
  {
    id: 26,
    slug: 'hibisco',
    name: 'Hibisco',
    icon: '🌺',
    scientificName: 'Hibiscus sabdariffa',
    subtitle: 'A Flor do Sangue Feminino, da Beleza e da Liberdade Sexual',
    color: '#e11d48',
    activePrinciples: [
      { name: 'Ácidos orgânicos (málico, cítrico, hibísico)', description: 'diuréticos e desintoxicantes' },
      { name: 'Antocianinas', description: 'antioxidantes, protetores vasculares e anti-inflamatórios' },
      { name: 'Flavonoides', description: 'hepatoprotetores e circulatórios' },
      { name: 'Vitamina C e mucilagens', description: 'imunomoduladores e emolientes' }
    ],
    therapeuticUses: {
      gynecological: ['Regula o ciclo menstrual', 'Estimula menstruação ausente ou atrasada (uso moderado)', 'Alivia sintomas da TPM, como inchaço, irritação e dores abdominais'],
      circulatorySystem: ['Reduz a pressão arterial naturalmente', 'Protege os vasos sanguíneos e regula o colesterol', 'Ajuda na eliminação de toxinas e na perda de peso'],
      general: ['Forte ação diurética e depurativa', 'Auxilia na eliminação de toxinas e na perda de peso', 'Reduz inchaços e melhora circulação']
    },
    spiritualUses: {
      personalPower: ['Aumentar magnetismo sexual saudável', 'Despertar feminilidade e amor próprio'],
      emotionalHealing: ['Quebrar bloqueios emocionais no chakra sacral'],
      cellularPurification: ['Ativar memórias uterinas ancestrais']
    },
    specialWarning: 'Evitar em gestantes, lactantes, pessoas com pressão muito baixa ou com anemia grave.',
    ritual: {
      title: 'Banho Ritual de Libertação e Sensualidade',
      description: 'Faça uma infusão de hibisco, rosa vermelha e canela. Jogue do pescoço para baixo em rituais lunares (especialmente na Lua Cheia) para renascimento, sensualidade e libertação.'
    }
  },
  {
    id: 27,
    slug: 'canela',
    name: 'Canela',
    icon: '🔥',
    scientificName: 'Cinnamomum zeylanicum / Cinnamomum cassia',
    subtitle: 'A Guardiã do Fogo Criador, da Prosperidade e da Paixão Ancestral',
    color: '#78350f',
    activePrinciples: [
        { name: 'Cinamaldeído', description: 'anti-inflamatório, vasodilatador, antimicrobiano' },
        { name: 'Eugenol', description: 'antifúngico, anestésico leve' },
        { name: 'Óleos essenciais', description: 'altamente energizantes e circulatórios' },
        { name: 'Taninos', description: 'adstringentes e antissépticos' }
    ],
    therapeuticUses: {
        circulatorySystem: ['Estimula a circulação sanguínea', 'Aquece mãos e pés frios (uso interno e externo)', 'Auxilia em casos de fadiga, apatia e anemia leve'],
        gynecological: ['Ajuda a regular o ciclo menstrual (em chás leves)', 'Alivia cólicas (em uso combinado com cravo e gengibre)', 'Estimula o fogo uterino e o magnetismo pessoal'],
        general: ['Combate fungos e bactérias', 'Pode ser usada em bochechos, sabonetes e sprays', 'Antisséptica para pele e ambientes']
    },
    spiritualUses: {
        personalPower: ['Atrai amor, dinheiro, coragem e afasta energias frias'],
        energeticCleansing: ['Banhos de atração e empoderamento pessoal', 'Rituais de abertura de caminhos e abundância', 'Proteção energética de ambientes e corpo astral'],
    },
    ritual: {
        title: 'Banho Ritual de Atração e Empoderamento',
        description: 'Ferva 1L de água com 1 pau de canela, 3 cravos e 1 pitada de açúcar mascavo. Abafe, coe e jogue do pescoço para baixo com intenção de abrir caminhos, mentalizando: “Que meu fogo brilhe sem medo. Que minha presença atraia bênçãos. Que o que mereço venha com doçura e força.”'
    },
    specialWarning: 'Contraindicado para gestantes (pode induzir contrações) e pessoas com pressão alta descompensada. Testar antes em pele sensível, pois pode causar ardência.'
  },
  {
    id: 29,
    slug: 'copaiba',
    name: 'Copaíba',
    icon: '🌳',
    scientificName: 'Copaifera spp.',
    subtitle: 'O Ouro da Floresta Amazônica para Cura e Proteção',
    color: '#b45309',
    activePrinciples: [
      { name: 'Sesquiterpenos e diterpenos', description: 'potentes anti-inflamatórios e antimicrobianos' },
      { name: 'Ácidos resinosos', description: 'cicatrizantes e regeneradores celulares' },
      { name: 'Óleos essenciais', description: 'ação analgésica e antisséptica' },
      { name: 'Taninos', description: 'adstringentes' },
    ],
    therapeuticUses: {
      skin: ['Favorece a cicatrização de feridas, queimaduras e úlceras', 'Protege contra infecções cutâneas e acelera a recuperação da pele'],
      musculoskeletal: ['Reduz inflamações articulares, musculares e da pele', 'Ajuda no tratamento de artrites, tendinites e reumatismos'],
      respiratory: ['Auxilia no combate a infecções respiratórias e sinusites'],
      general: ['Fortalece as defesas naturais do organismo'],
    },
    spiritualUses: {
      energeticCleansing: ['Limpeza energética profunda e proteção contra energias densas', 'Banhos de descarrego e fortalecimento do campo áurico', 'Defumações para harmonizar ambientes e fortalecer o campo espiritual'],
    },
    ritual: {
      title: 'Banho Ritual de Limpeza da Floresta',
      description: 'Misture 1L de água morna com algumas gotas do óleo-resina de copaíba. Aplique do pescoço para baixo em momentos de limpeza energética intensa, visualizando uma luz dourada protetora vindo da terra.'
    },
    specialWarning: 'O uso interno do óleo de copaíba deve ser feito com cuidado e sob orientação profissional. Sempre faça um teste de toque na pele antes do uso para verificar possíveis alergias.',
  },
  {
    id: 30,
    slug: 'anis-estrelado',
    name: 'Anis-estrelado',
    icon: '🌟',
    scientificName: 'Illicium verum',
    subtitle: 'A Estrela da Proteção, da Digestão e da Magia',
    color: '#4f46e5',
    activePrinciples: [
        { name: 'Anetol', description: 'responsável pelo aroma doce e propriedades antiespasmódicas' },
        { name: 'Óleos essenciais', description: 'ação antimicrobiana, antioxidante e digestiva' },
        { name: 'Taninos', description: 'leve efeito adstringente' },
    ],
    therapeuticUses: {
        digestiveSystem: ['Alivia gases, cólicas e má digestão', 'Estimula o apetite e o fluxo da bile', 'Combate náuseas e enjôos'],
        antimicrobial: ['Combate infecções leves no trato respiratório e digestivo'],
        respiratory: ['Ação expectorante, ajuda a aliviar tosses e bronquites'],
        relaxing: ['Auxilia no relaxamento muscular e no alívio do estresse', 'Promove o sono tranquilo'],
    },
    spiritualUses: {
        purificationAndProtection: ['Purificação de ambientes e pessoas', 'Atração de sorte, prosperidade e proteção contra energias negativas', 'Eleva a vibração e clareia o pensamento'],
    },
    specialWarning: 'Evitar uso prolongado ou em grandes quantidades para gestantes e crianças pequenas.',
  },
  {
    id: 31,
    slug: 'folha-de-mangueira',
    name: 'Folha de Mangueira',
    icon: '🥭',
    scientificName: 'Mangifera indica',
    subtitle: 'A Guardiã do Doce Equilíbrio, da Purificação e da Vitalidade Tropical',
    color: '#f59e0b',
    activePrinciples: [
      { name: 'Mangiferina', description: 'antioxidante e anti-inflamatório potente' },
      { name: 'Taninos e flavonoides', description: 'adstringentes, antissépticos e cicatrizantes' },
      { name: 'Ácidos fenólicos', description: 'antioxidantes naturais' },
      { name: 'Compostos reguladores', description: 'ajudam na regulação do açúcar no sangue' },
    ],
    therapeuticUses: {
      digestiveSystem: ['Reduz acidez estomacal e queimação', 'Melhora a digestão e protege a mucosa gástrica', 'Auxilia na regulação do açúcar no sangue'],
      cardiovascular: ['Fortalece veias e artérias', 'Reduz inflamações internas'],
      general: ['Auxilia na imunidade geral do organismo'],
      skin: ['Cicatrizante natural para pequenas feridas', 'Reduz inflamações cutâneas e coceiras leves'],
      hair: ['Usada em lavagens capilares para brilho e controle da oleosidade'],
      respiratory: ['Combate tosse seca, rouquidão e problemas respiratórios leves'],
    },
    spiritualUses: {
      emotionalHealing: ['Harmonizar energias após brigas ou confusão', 'Atrair equilíbrio emocional e estabilidade'],
      energeticCleansing: ['Banhos de purificação e para acalmar a alma', 'Limpeza de ambientes com energia carregada'],
      associatedTo: ['sabedoria', 'longevidade', 'doçura da alma', 'paz mental'],
    },
    ritual: {
      title: 'Banho Ritual de Equilíbrio',
      description: 'Ferva 1L de água com 7 folhas frescas de mangueira. Adicione 1 colher de mel ou camomila (opcional). Coe e jogue do pescoço para baixo ao entardecer, com a intenção: "Que minha alma se adoce. Que meu corpo se purifique. Que a folha da mangueira me equilibre com leveza.”',
    },
    specialWarning: 'Evitar em grandes quantidades ou uso prolongado sem acompanhamento, especialmente em pessoas com hipotensão ou em uso de medicamentos para glicemia.',
  },
  {
    id: 32,
    slug: 'louro',
    name: 'Louro',
    icon: '👑',
    scientificName: 'Laurus nobilis',
    subtitle: 'A Folha da Vitória, da Proteção e da Conquista',
    color: '#22543d',
    activePrinciples: [
      { name: 'Eugenol, cineol e linalol', description: 'ação analgésica, antimicrobiana e expectorante' },
      { name: 'Taninos e flavonoides', description: 'antioxidantes e adstringentes' },
      { name: 'Óleos essenciais', description: 'purificadores e revigorantes do sistema nervoso' },
    ],
    therapeuticUses: {
      respiratory: ['Expectorante natural, ótimo para tosses, bronquites e gripes', 'Fortalece o sistema imunológico', 'Alivia congestão nasal e melhora a respiração'],
      nervousSystem: ['Calmante suave, mas com efeito tônico e revigorante', 'Estimula a clareza mental e combate a fadiga emocional', 'Usado em banhos e inalações para aliviar tensão e estresse'],
      digestiveSystem: ['Melhora a digestão e alivia gases', 'Estimula fígado e vesícula', 'Tem leve efeito diurético e detoxificante'],
    },
    spiritualUses: {
      psychicProtection: ['Atrair vitória em disputas (trabalhos, causas judiciais, superações)', 'Ritualizar metas e sonhos com clareza e poder pessoal', 'Proteção contra mal-olhado, inveja e insegurança espiritual'],
    },
    ritual: {
      title: 'Banho Ritual de Vitória',
      description: 'Ferver 7 folhas de louro em 1 litro de água. Coar e jogar do pescoço para baixo, com intenção de proteção e força, especialmente em dias de decisões importantes.',
    },
  },
  {
    id: 33,
    slug: 'oregano',
    name: 'Orégano',
    icon: '🔥',
    scientificName: 'Origanum vulgare',
    subtitle: 'A Erva do Fogo Interno, da Purificação e da Proteção Espiritual',
    color: '#8c4a2f',
    activePrinciples: [
      { name: 'Carvacrol', description: 'potente antibacteriano e antifúngico' },
      { name: 'Timol', description: 'antisséptico, anti-inflamatório e broncodilatador' },
      { name: 'Flavonoides e ácido rosmarínico', description: 'antioxidantes e anti-alérgicos' },
      { name: 'Óleos essenciais voláteis', description: 'ativam circulação, aquecem e desintoxicam' }
    ],
    therapeuticUses: {
      respiratory: ['Combate gripes, sinusites, bronquites e alergias respiratórias', 'Ajuda a soltar muco e aliviar tosse seca', 'Estimula o sistema imunológico e combate vírus e bactérias'],
      nervousSystem: ['Relaxante leve, alivia ansiedade e tensão'],
      digestiveSystem: ['Potente carminativo: reduz gases, cólicas e digestão lenta', 'Ativa o “fogo digestivo” e limpa o trato intestinal'],
      general: ['Excelente antifúngico tópico (especialmente na forma de óleo essencial)', 'Auxilia no tratamento de candidíase, micose e frieira']
    },
    spiritualUses: {
      psychicProtection: ['Limpezas pesadas e rituais de descarrego', 'Banhos de proteção contra feitiços, olho gordo e energias obscuras'],
      energeticCleansing: ['Defumações para “queimar” larvas astrais e sombras emocionais', 'Fortalecer o chakra do plexo solar (centro do poder pessoal)']
    },
    ritual: {
      title: 'Banho Ritual de Corte e Proteção',
      description: 'Ferva 1L de água com um punhado de orégano seco. Coe e jogue do pescoço para baixo em Lua Minguante, com a intenção de cortar energias negativas e fortalecer seu poder pessoal.'
    },
    specialWarning: 'O óleo essencial de orégano é muito forte e deve ser usado diluído. Evitar em gestantes, casos de gastrite severa ou hipertensão não controlada.'
  },
  {
    id: 34,
    slug: 'gengibre',
    name: 'Gengibre',
    icon: '🔥',
    scientificName: 'Zingiber officinale',
    subtitle: 'A Raiz do Fogo, do Movimento e da Cura Profunda',
    color: '#f97316',
    activePrinciples: [
      { name: 'Gingerol', description: 'anti-inflamatório, antioxidante, analgésico' },
      { name: 'Shogaol', description: 'aquecedor, eficaz para náuseas e cólicas' },
      { name: 'Óleos voláteis', description: 'estimulantes do sistema circulatório e digestivo' },
      { name: 'Vitaminas B, C e minerais', description: 'fortalecem imunidade e metabolismo' }
    ],
    therapeuticUses: {
      digestiveSystem: ['Alivia enjoo, refluxo, gases e má digestão', 'Estimula o apetite e a digestão de gorduras', 'Acelera o metabolismo'],
      respiratory: ['Expectorante natural: dissolve muco e limpa pulmões', 'Alivia sintomas de gripes, resfriados, sinusite e dor de garganta', 'Fortalece as defesas do corpo'],
      circulatorySystem: ['Ativa o sangue, aquece extremidades e reduz dores musculares', 'Melhora dores articulares e artrite'],
    },
    spiritualUses: {
      energeticCleansing: ['Abridor de caminhos, limpando obstáculos e estagnações', 'Energizador de banhos de vitalidade e autoestima', 'Potencializador de outras ervas'],
    },
    ritual: {
      title: 'Banho Ritual de Abertura de Caminhos',
      description: 'Ferva 1 litro de água com 4 rodelas de gengibre. Coe e misture com folhas de louro ou alecrim. Jogar do pescoço para baixo pedindo abertura, ânimo e proteção.'
    },
    specialWarning: 'Contraindicado para gestantes em excesso, pessoas com hipertireoidismo severo ou gastrite aguda. Evitar se estiver tomando anticoagulantes.',
  },
  {
    id: 35,
    slug: 'peixinho',
    name: 'Peixinho',
    icon: '🐟',
    scientificName: 'Stachys byzantina',
    subtitle: 'A Planta que Cura e Alimenta',
    color: '#d1d5db',
    activePrinciples: [
      { name: 'Taninos', description: 'adstringente, cicatrizante' },
      { name: 'Óleos essenciais e flavonoides', description: 'antioxidantes e anti-inflamatórios' },
      { name: 'Mucilagens', description: 'suavizante para mucosas' },
      { name: 'Fibras e minerais', description: 'uso alimentar' }
    ],
    therapeuticUses: {
        skin: ['Cicatrizante para feridas, cortes e queimaduras leves', 'Alivia hemorroidas, dermatites e picadas de insetos'],
        respiratory: ['Suaviza tosses secas e irritativas', 'Desinflama as vias respiratórias', 'Auxilia em casos leves de bronquite e rouquidão']
    },
    spiritualUses: {
        emotionalHealing: ['Remove mágoas e ressentimentos antigos', 'Traz ternura e leveza emocional'],
        psychicProtection: ['Proteção para o lar'],
    },
    ritual: {
        title: 'Banho Espiritual de Leveza',
        description: 'Faça uma infusão com 5 folhas em 1 litro de água. Espere amornar e jogue do pescoço para baixo, pedindo calma, carinho e cura, com o rezo: "Folha prata da paz, acalma meu ser e limpa minha pele e minha alma."'
    },
    pregnancyWarning: 'Evitar uso prolongado sem orientação. Não indicado para gestantes ou lactantes em excesso.'
  },
  {
    id: 36,
    slug: 'maria-pretinha',
    name: 'Maria-pretinha',
    icon: '⚫',
    scientificName: 'Solanum americanum / S. nigrum',
    subtitle: 'A PANC que cura e alimenta, mas exige sabedoria.',
    color: '#475569',
    activePrinciples: [
      { name: 'Solanina', description: 'alcaloide que pode ser tóxico em folhas cruas' },
      { name: 'Ferro, Cálcio e Fósforo', description: 'nutrientes essenciais' },
      { name: 'Compostos antioxidantes', description: 'protegem as células' },
    ],
    therapeuticUses: {
      skin: ['Lavagens para aliviar coceiras, eczemas e feridas (uso externo)'],
      general: ['Ação anti-inflamatória: Auxílio em casos de gastrite ou dores leves (uso interno moderado e cozido)'],
      digestiveSystem: ['PANC: As folhas cozidas são consumidas como espinafre, sendo nutritivas e seguras após o cozimento'],
    },
    spiritualUses: {
      emotionalHealing: ['Ensina sobre a dualidade da vida: o que pode ser veneno, também pode ser cura.', 'Trabalha a sabedoria de transformar o que é tóxico em nutrição.'],
    },
    specialWarning: 'Nunca consuma os frutinhos verdes, pois são altamente tóxicos. Apenas os frutos pretos e bem maduros são comestíveis. Grávidas e crianças devem evitar o chá. O consumo seguro das folhas exige cozimento ou fervura para reduzir a toxicidade.',
  },
  {
    id: 37,
    slug: 'picao-preto',
    name: 'Picão-Preto',
    icon: '🌼',
    scientificName: 'Bidens pilosa',
    subtitle: 'A joia da farmácia da terra, mestre da limpeza do fígado e do sangue.',
    color: '#facc15',
    activePrinciples: [
      { name: 'Flavonoides e compostos fenólicos', description: 'ação antioxidante e anti-inflamatória' },
      { name: 'Poliacetilenos', description: 'propriedades antibacterianas e antifúngicas' },
      { name: 'Terpenos', description: 'protetores do fígado e digestivos' },
    ],
    therapeuticUses: {
        digestiveSystem: ['Protetor hepático, usado em casos de icterícia', 'Estimula a digestão'],
        urinarySystem: ['Diurético, auxilia em infecções urinárias'],
        skin: ['Anti-inflamatório e cicatrizante para alergias e brotoejas (uso externo)'],
        general: ['Ajuda a regular os níveis de açúcar no sangue']
    },
    spiritualUses: {
      energeticCleansing: ['Descarrego de inveja e energias "grudentas"', 'Limpa o campo áurico'],
      emotionalHealing: ['Ensina sobre resiliência e humildade', 'Ajuda a focar no essencial e desapegar do superficial'],
    },
    ritual: {
      title: 'Banho Ritual de Limpeza e Descarrego',
      description: 'Faça uma infusão forte com a planta. Após o banho, jogue a infusão do pescoço para baixo, pedindo que a erva "agarre" e retire todas as energias negativas presas em sua aura.',
    },
    extraInfo: {
        title: 'Dica da Vovó',
        description: '"Não pise no Picão com desprezo, meu filho. Onde tem gente doente do fígado ou da alma, ele nasce no quintal pedindo para ajudar. Se a vista estiver amarela e o corpo cansado, o Picão é o amigo que te levanta pelo braço."'
    },
    pregnancyWarning: 'Gestantes e lactantes devem usar com precaução, assim como pessoas que usam medicamentos para pressão, por seu forte efeito diurético.',
  }
];
