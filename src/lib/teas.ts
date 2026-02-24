
export interface Tea {
    key: string;
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    canDrink?: string;
    whoShouldNot?: string[];
    benefits?: { icon: string; title: string; text: string }[];
    preparation?: {
        steps: { icon: string; text: string }[];
        tip?: {
            title: string;
            text: string;
        };
    };
    ritual?: {
        title: string;
        description: string;
        steps: string[];
        prayer: string;
    };
    criticalWarning?: {
        title: string;
        reasonTitle: string;
        reasons: string[];
    };
    careWarning?: {
        title: string;
        points: string[];
    };
}

export const teas: Tea[] = [
    {
        key: 'guine',
        icon: '☠️',
        title: 'Chá de Guiné',
        subtitle: 'Uso Interno PROIBIDO sem Orientação Profissional',
        description: 'A Guiné é uma planta de poder para uso externo em banhos e defumações. A ingestão é tóxica e perigosa sem o conhecimento adequado.',
        criticalWarning: {
            title: 'NÃO FAÇA CHÁ DE GUINÉ PARA BEBER',
            reasonTitle: 'Por que é perigoso?',
            reasons: [
                'Contém compostos que podem ser tóxicos para o sistema nervoso e fígado em doses incorretas.',
                'É uma planta abortiva potente.',
                'Sua força energética exige preparação e conhecimento; a ingestão pode abrir portais espirituais indesejados.'
            ]
        }
    },
    {
        key: 'arruda',
        icon: '☠️',
        title: 'Chá de Arruda',
        subtitle: 'Uso Interno PROIBIDO',
        description: 'A arruda é uma planta de uso exclusivamente externo. Sua ingestão é TÓXICA e pode ser venenosa e abortiva.',
        criticalWarning: {
            title: 'NUNCA FAÇA CHÁ DE ARRUDA PARA BEBER',
            reasonTitle: 'Por que é perigoso?',
            reasons: [
                'É altamente tóxica para o fígado e os rins.',
                'É uma planta abortiva potente, perigosa para gestantes.',
                'Pode causar graves hemorragias internas e danos ao sistema nervoso.',
                'O uso interno é considerado envenenamento.'
            ]
        }
    },
    {
        key: 'jurema',
        icon: '🌳',
        title: 'Chá de Jurema Preta (Vinho da Jurema)',
        subtitle: 'Uso Ritualístico Estrito e Guiado',
        description: 'Uma bebida sacramental da tradição indígena e afro-brasileira, usada para visões e cura espiritual. Não é um chá para uso recreativo ou caseiro.',
        criticalWarning: {
            title: 'NÃO FAÇA OU BEBA ESTE CHÁ SEM INICIAÇÃO',
            reasonTitle: 'Por que é extremamente perigoso?',
            reasons: [
                'Contém DMT, um potente psicoativo que pode causar surtos psicóticos, despersonalização e crises de pânico se usado sem preparo.',
                'A experiência é intensa e exige um guia experiente para garantir a segurança física e espiritual.',
                'O uso indevido é considerado uma profanação da medicina sagrada.'
            ]
        },
        preparation: {
            steps: [
                { icon: '🌿', text: 'Raiz da Jurema preta triturada' },
                { icon: '💧', text: 'Água pura' },
                { icon: '🔥', text: 'Cozido em ritual com rezas e intenções por um guia preparado.' }
            ],
            tip: {
                title: 'Preparado por um Mestre',
                text: 'O preparo do Vinho da Jurema é um ato sagrado e só pode ser feito por quem detém o conhecimento da tradição.'
            }
        }
    },
    {
        key: 'ayahuasca',
        icon: '🌿',
        title: 'Chá de Ayahuasca (Chacrona & Jagube)',
        subtitle: 'Uso Ritualístico Estrito e Guiado',
        description: 'Bebida sacramental amazônica que combina duas plantas para induzir a expansão da consciência e cura emocional profunda. Não é um chá para uso recreativo ou caseiro.',
        criticalWarning: {
            title: 'NÃO FAÇA OU BEBA ESTE CHÁ SEM INICIAÇÃO',
            reasonTitle: 'Por que é extremamente perigoso?',
            reasons: [
                'A combinação de DMT e IMAO é potente e pode ser fatal se misturada com certos alimentos ou medicamentos.',
                'Induz a uma "purga" (vômitos e diarreia) e a visões intensas que exigem um ambiente seguro e controlado.',
                'O uso sem guia pode levar a experiências aterrorizantes e desequilíbrios psicológicos permanentes.'
            ]
        },
        preparation: {
            steps: [
                { icon: '🌿', text: 'Cipó Jagube (Banisteriopsis caapi)' },
                { icon: '🍃', text: 'Folha da Chacrona (Psychotria viridis)' },
                { icon: '🔥', text: 'Cozidas juntas por horas em um processo ritualístico complexo e sagrado.' }
            ],
            tip: {
                title: 'A Alquimia Sagrada',
                text: 'A preparação da Ayahuasca é uma arte espiritual complexa, realizada apenas por mestres ayahuasqueiros.'
            }
        }
    },
    {
        key: 'peyote',
        icon: '🌵',
        title: 'Chá de Peyote (Mescalina)',
        subtitle: 'Uso Ritualístico Indígena Estrito',
        description: 'Cacto sagrado usado por povos nativos para visões profundas e contato com o Divino. Seu consumo é estritamente cerimonial.',
        criticalWarning: {
            title: 'NÃO FAÇA OU BEBA ESTE CHÁ SEM PERMISSÃO E GUIA',
            reasonTitle: 'Por que é extremamente perigoso?',
            reasons: [
                'Contém mescalina, um psicodélico poderoso que pode durar mais de 12 horas.',
                'O uso indevido pode causar desorientação severa, pânico e problemas psicológicos duradouros.',
                'É uma planta em risco de extinção e seu uso fora do contexto tradicional é desrespeitoso e predatório.'
            ]
        },
        preparation: {
            steps: [
                { icon: '🌵', text: 'Botões secos do cacto Peyote' },
                { icon: '💧', text: 'Água mineral pura' },
                { icon: '🔥', text: 'Cozido em fogo baixo por horas, em cerimônia conduzida por um xamã autorizado pela tradição.' }
            ],
            tip: {
                title: 'Planta Mestra',
                text: 'O Peyote é considerado um espírito professor e só se revela em um contexto de profundo respeito, jejum e ritual.'
            }
        }
    },
    {
        key: 'iboga',
        icon: '🌳',
        title: 'Chá/Uso da Iboga (Ibogaína)',
        subtitle: 'Uso Ritualístico Africano para Cura Profunda',
        description: 'Planta de poder africana usada em rituais de iniciação Bwiti para cura de vícios e morte do ego. Extremamente potente e perigosa sem guia.',
        criticalWarning: {
            title: 'NÃO CONSUMA IBOGA SEM UM GUIA BWITI EXPERIENTE',
            reasonTitle: 'Por que é fatalmente perigoso?',
            reasons: [
                'A ibogaína tem efeitos cardiotóxicos e pode causar parada cardíaca, especialmente se houver condições pré-existentes.',
                'A jornada pode durar mais de 24 horas, com visões intensas e confronto com verdades internas, o que exige supervisão médica e espiritual contínua.',
                'É considerada uma das plantas de poder mais fortes do planeta; o uso recreativo é impensável e pode levar à morte.'
            ]
        },
        preparation: {
            steps: [
                { icon: '🌳', text: 'Casca da raiz da planta Tabernanthe iboga' },
                { icon: '🔥', text: 'Consumida ralada ou em pó durante cerimônias Bwiti, com dosagem calculada por um mestre iniciado.' }
            ],
            tip: {
                title: 'Cirurgião da Alma',
                text: 'A Iboga é um "cirurgião da alma". Procedimentos tão profundos só podem ser feitos por especialistas.'
            }
        }
    },
    {
        key: 'soma',
        icon: '🌕',
        title: 'Chá de Soma (O Néctar dos Deuses)',
        subtitle: 'Bebida Mítica e Misteriosa da Tradição Védica',
        description: 'O Soma é uma bebida divina dos textos védicos, cuja planta original é um mistério. Representa o néctar da consciência divina. Não existe uma receita de chá como as outras.',
        criticalWarning: {
            title: 'O SOMA VERDADEIRO É UM ESTADO DE CONSCIÊNCIA',
            reasonTitle: 'Não há um "chá de Soma" para fazer em casa:',
            reasons: [
                'A identidade botânica do Soma original se perdeu no tempo. As teorias incluem cogumelos (Amanita muscaria), Ephedra, ou uma combinação de plantas.',
                'Qualquer tentativa de recriar a bebida original é especulativa e pode ser perigosa.',
                'O verdadeiro Soma é invocado através de rituais, devoção e pureza de coração, não por uma receita simples.'
            ]
        },
        preparation: {
            steps: [
                { icon: '🌕', text: 'Leite de coco, mel, açafrão, cardamomo (receita simbólica)' },
                { icon: '🧘', text: 'Misturado em ritual de silêncio e devoção' },
                { icon: '✨', text: 'Bebido para invocar a LUZ do Soma, não seus efeitos psicoativos.' }
            ],
            tip: {
                title: 'Soma é Você',
                text: 'O Soma, mais do que uma planta, é um estado de consciência. Ele é ativado no coração puro e na entrega ao Mistério.'
            }
        }
    },
    {
        key: 'picao-preto',
        icon: '🌼',
        title: 'Chá de Picão-Preto',
        subtitle: 'A Cura que Vem do Chão',
        description: 'Poderoso desintoxicante, protetor do fígado e anti-inflamatório.',
        canDrink: 'Sim, o chá de Picão é extremamente benéfico, especialmente para o sistema digestivo e urinário. Ele é famoso por ser um "limpador" natural, ajudando o corpo a expulsar o que não presta. É uma planta segura, mas como é muito diurética, deve-se manter a hidratação.',
        whoShouldNot: [
            'Pessoas com alergia a plantas da família Asteraceae (como margaridas).',
            'Gestantes e lactantes: Por precaução, como a maioria das ervas medicinais fortes.',
            'Quem usa medicamentos para pressão: Por ser muito diurético, pode potencializar o efeito do remédio.'
        ],
        benefits: [
            { icon: '💛', title: 'Saúde do Fígado', text: 'É um dos melhores remédios para icterícia (amarelão) e para ajudar o fígado a se recuperar de excessos ou inflamações.' },
            { icon: '🔥', title: 'Combate Infecções', text: 'Excelente para ajudar a curar infecções urinárias e dores de garganta devido à sua ação antibiótica natural.' },
            { icon: '🩺', title: 'Controle do Açúcar', text: 'Estudos mostram que ele auxilia no equilíbrio dos níveis de açúcar no sangue.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sopa da planta seca' },
                { icon: '💧', text: '500 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 2 a 3 xícaras por dia.' }
            ],
            tip: {
                title: "Dica da Vovó",
                text: '"Não pise no Picão com desprezo, meu filho. Onde tem gente doente do fígado ou da alma, ele nasce no quintal pedindo para ajudar. Se a vista estiver amarela e o corpo cansado, o Picão é o amigo que te levanta pelo braço."'
            }
        },
        ritual: {
            title: "Sabedoria Espiritual do Picão-Preto",
            description: 'O Picão-Preto representa a humildade e a sobrevivência. Ele se prende na gente (os "carrapichos") para ser levado adiante, ensinando sobre resiliência. Em banhos, serve para puxar e remover as energias negativas que grudam na nossa aura, ajudando a focar no essencial.',
            steps: [
                "Faça uma infusão forte da planta.",
                "Após seu banho de higiene, jogue a infusão do pescoço para baixo.",
                "Peça para que a planta 'agarre' e leve embora todas as energias densas e pensamentos que não te servem mais."
            ],
            prayer: "Que o Picão-Preto, com sua força humilde, limpe meu campo e me ajude a caminhar com leveza e foco no que é essencial."
        }
    },
    {
        key: 'maria-pretinha',
        icon: '⚫',
        title: 'Chá de Maria-pretinha',
        subtitle: 'A PANC que exige sabedoria no preparo',
        description: 'Usada para problemas de pele e inflamações, mas seu preparo correto é vital para eliminar a toxicidade.',
        canDrink: 'Sim, mas SOMENTE após as folhas serem fervidas por 3-5 minutos para reduzir a toxicidade da solanina. Não é um chá de infusão simples.',
        whoShouldNot: [
            'Grávidas e crianças',
            'Pessoas que consumirem as folhas cruas ou os frutos verdes (TÓXICO)',
        ],
        benefits: [
            { icon: '🩹', title: 'Saúde da Pele', text: 'Alivia coceiras, eczemas e ajuda na cicatrização de feridas (uso externo em lavagens).' },
            { icon: '🔥', title: 'Anti-inflamatório', text: 'Auxilia em casos de gastrite e dores leves (uso interno moderado e cozido).' },
            { icon: '🥬', title: 'Nutritivo (PANC)', text: 'Fonte de ferro, cálcio e fósforo quando consumida como alimento após cozimento.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sobremesa de folhas secas (ou 2 frescas)' },
                { icon: '💧', text: '1 xícara de água' },
                { icon: '🔥', text: 'Ferver as folhas na água por 3 a 5 minutos' },
                { icon: '⏰', text: 'Desligue, tampe e deixe em infusão por mais 10 minutos' },
                { icon: '☕', text: 'Coar e beber no máximo 1 a 2 xícaras por dia' }
            ],
            tip: {
                title: 'Fervura é Essencial',
                text: 'Diferente de outros chás, a fervura aqui é um passo de segurança para reduzir a toxicidade da planta antes do consumo.'
            }
        },
        criticalWarning: {
            title: 'PERIGO: NÃO CONSUMA AS PARTES ERRADAS',
            reasonTitle: 'A toxicidade da solanina é séria:',
            reasons: [
                'NUNCA consuma as folhas cruas.',
                'NUNCA consuma os frutinhos VERDES. São altamente tóxicos.',
                'O consumo seguro só acontece após o cozimento/fervura das folhas ou com os frutos bem pretos e maduros.'
            ]
        }
    },
    {
        key: 'artemisia',
        icon: '🌕',
        title: 'Chá de Artemísia',
        subtitle: 'A Erva dos Sonhos e do Útero',
        description: 'Para regular o ciclo menstrual, estimular sonhos e liberar emoções do ventre.',
        canDrink: 'Sim, com moderação e apenas para mulheres fora da gestação. É uma planta muito poderosa e não deve ser usada de forma contínua.',
        whoShouldNot: [
            'Gestantes e lactantes (é abortiva)',
            'Pessoas com epilepsia',
            'Uso contínuo sem pausas'
        ],
        benefits: [
            { icon: '🌸', title: 'Regulador Menstrual', text: 'Estimula a menstruação retida ou atrasada e alivia cólicas.' },
            { icon: '🌙', title: 'Sonhos e Intuição', text: 'Estimula sonhos lúcidos e a visão interior.' },
            { icon: '🌿', title: 'Digestivo Amargo', text: 'Ajuda a eliminar vermes e a desintoxicar o fígado.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 colher de chá de folhas secas' },
                { icon: '💧', text: '250 ml de água quente (não fervente)' },
                { icon: '⏰', text: 'Deixar em infusão por 5-10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 xícara por dia por no máximo 5 dias' }
            ],
            tip: {
                title: 'Ciclo de Uso',
                text: 'Ideal para usar nos dias que antecedem a menstruação para ajudar a regular o ciclo. Não use por mais de 5 dias seguidos.'
            }
        },
        criticalWarning: {
            title: 'Planta de Poder: Use com Respeito',
            reasonTitle: 'A tujona, seu princípio ativo, pode ser neurotóxica em altas doses:',
            reasons: [
                'Nunca exceda a dose recomendada.',
                'É estritamente proibida durante a gravidez e amamentação.',
                'Pode desencadear crises em epiléticos.'
            ]
        }
    },
    {
        key: 'aranto',
        icon: '🌿',
        title: 'Chá de Aranto',
        subtitle: 'Uso Interno com Extrema Moderação',
        description: 'Potente anti-inflamatório e auxiliar na limpeza celular',
        canDrink: 'Sim, com moderação extrema e sob orientação. A dose máxima recomendada é de 1 folha por dia, por no máximo 15 dias.',
        whoShouldNot: [
            'Gestantes, lactantes e crianças pequenas',
            'Pessoas com doenças cardíacas',
            'Não exceder a dose de 1 folha por dia'
        ],
        benefits: [
            { icon: '🧬', title: 'Ação Anticâncer (Popular)', text: 'Usado como coadjuvante em casos de câncer, cistos e miomas.' },
            { icon: '💨', title: 'Limpeza de Mucosas', text: 'Ajuda em bronquites, tosses, alergias e refluxo.' },
            { icon: '🌡️', title: 'Anti-inflamatório Geral', text: 'Alivia dores nas articulações e dores menstruais.' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 folha média fresca, lavada e picada' },
                { icon: '💧', text: '250 ml de água quente (não fervente)' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 xícara ao dia' }
            ],
            tip: {
                title: 'Ciclo de Uso',
                text: 'Tomar por no máximo 15 dias e pausar por pelo menos 7 dias antes de um novo ciclo.'
            }
        }
    },
    {
        key: 'camomila',
        icon: '🌼',
        title: 'Chá de Camomila',
        subtitle: 'A Guardiã da Paz Celular',
        description: 'Para calma, sono, digestão e saúde da pele',
        canDrink: 'Sim, é um dos chás mais seguros e benéficos, podendo ser usado por crianças, idosos e gestantes (com moderação).',
        whoShouldNot: [
            'Pessoas com alergia a plantas da família Asteraceae',
            'O uso excessivo pode causar sonolência.',
        ],
        benefits: [
            { icon: '🧘', title: 'Calmante e Sedativo', text: 'Trata insônia, ansiedade e estresse de forma gentil.' },
            { icon: '💨', title: 'Digestivo e Antiespasmódico', text: 'Alivia cólicas, gases e gastrite nervosa.' },
            { icon: '🌸', title: 'Saúde da Pele', text: 'Em compressas, acalma irritações nos olhos e dermatites.' },
        ],
        preparation: {
            steps: [
                { icon: '🌼', text: '1 colher de sopa de flores secas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5-10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber morno, até 3 xícaras por dia.' }
            ],
             tip: {
                title: 'Para Crianças',
                text: 'Pode ser adoçado com mel (para maiores de 2 anos) para um sono tranquilo.'
            }
        }
    },
    {
        key: 'amora',
        icon: '🍇',
        title: 'Chá de Folha de Amora',
        subtitle: 'O Fitohormonal da Mulher',
        description: 'Para equilíbrio hormonal, TPM, menopausa e saúde óssea',
        canDrink: 'Sim, é um dos chás mais eficazes e seguros para a saúde feminina, atuando como um regulador hormonal natural. O uso cíclico é o mais recomendado.',
        whoShouldNot: [
            'Gestantes sem orientação médica',
            'Uso contínuo e prolongado sem pausas'
        ],
        benefits: [
            { icon: '⚖️', title: 'Equilíbrio Hormonal', text: 'Alivia sintomas da TPM e da menopausa, como calores, irritação e insônia.' },
            { icon: '🦴', title: 'Fortalece os Ossos', text: 'Rica em cálcio, ajuda a prevenir a osteoporose.' },
            { icon: '🧠', title: 'Clareza Mental', text: 'Protege neurônios e ajuda em momentos de esquecimento e ansiedade leve.' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sopa de folhas secas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 a 2 xícaras por dia, em ciclos de 15 dias.' }
            ],
            tip: {
                title: 'Uso Cíclico',
                text: 'Para melhores resultados, tome o chá por 15 dias e faça uma pausa de 7 dias antes de recomeçar.'
            }
        }
    },
    {
        key: 'cannabis',
        icon: '🌿',
        title: 'Chá da Folha de Cannabis',
        subtitle: 'Uso Interno Natural e Não-Psicoativo',
        description: 'Para alívio da ansiedade, inflamações e auxílio no sono',
        canDrink: 'Sim, o chá da folha da cannabis pode ser usado, pois não possui os efeitos psicoativos concentrados nas flores. É rico em CBDA e outros canabinoides que atuam como anti-inflamatórios e calmantes.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Pessoas com histórico de psicose ou esquizofrenia (mesmo sem psicoativos, por precaução)',
            'Uso concomitante com outros medicamentos sem orientação profissional'
        ],
        benefits: [
            { icon: '🧘', title: 'Alívio da Ansiedade', text: 'Promove um estado de calma e bem-estar sem alterar a consciência.' },
            { icon: '🌿', title: 'Anti-inflamatório Sistêmico', text: 'Ajuda a reduzir inflamações gerais no corpo.' },
            { icon: '🌙', title: 'Auxílio no Sono', text: 'Pode ajudar a regular o ciclo do sono e a relaxar a mente antes de dormir.' },
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 colher de sopa de folhas secas' },
                { icon: '💧', text: '300 ml de água quente (não fervente)' },
                { icon: '⏰', text: 'Deixar em infusão por 10 a 15 minutos, tampado' },
                { icon: '🍋', text: 'Coar e beber, podendo adicionar limão ou mel a gosto' }
            ],
            tip: {
                title: 'Sem Efeito Psicoativo',
                text: 'O THC, principal componente psicoativo, não é ativado em um chá simples. A infusão extrai principalmente o CBDA, que é calmante e terapêutico.'
            }
        }
    },
    {
        key: 'pinha',
        icon: '🍃',
        title: 'Chá da Folha de Pinha',
        subtitle: 'Uso Interno com Cuidado e Sabedoria',
        description: 'Para purificação celular e espiritual profunda',
        canDrink: 'Sim, o chá da folha de pinha pode ser tomado em doses leves, com orientação tradicional e consciência de seus princípios ativos — especialmente suas acetogeninas, que são potentes, citotóxicas (eliminam células disfuncionais) e exigem respeito na dosagem.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Crianças pequenas (menores de 10 anos)',
            'Pessoas em quimioterapia (sem acompanhamento médico)',
            'Pessoas com pressão muito baixa ou fraqueza extrema'
        ],
        benefits: [
            { icon: '🦠', title: 'Antitumoral leve', text: 'Pode auxiliar na prevenção ou suporte a tratamentos (com responsabilidade)' },
            { icon: '🧬', title: 'Purificação uterina', text: 'Alivia cólicas, inflamações, corrimentos' },
            { icon: '🌡️', title: 'Febres e gripes leves', text: 'Reduz toxinas e atua como antisséptico' },
            { icon: '💨', title: 'Bronquite, catarro', text: 'Levemente expectorante e anti-inflamatório' },
            { icon: '⚖️', title: 'Equilíbrio hormonal', text: 'Harmoniza o ciclo menstrual leve' },
            { icon: '🔥', title: 'Descarrego espiritual', text: 'Limpa mágoas, parasitas energéticos e doenças simbólicas no sangue' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '3 a 5 folhas de pinha frescas ou secas' },
                { icon: '💧', text: '500 ml de água' },
                { icon: '🔥', text: 'Ferver a água, desligar o fogo' },
                { icon: '⏰', text: 'Adicionar as folhas, tampar e deixar em infusão por 10 minutos' },
                { icon: '☕', text: 'Coar e beber 1 xícara por dia, por no máximo 7 dias' }
            ],
            tip: {
                title: 'Dica xamânica',
                text: 'Tomar em jejum ou antes de dormir, com a intenção de "limpeza interna celular e emocional"'
            }
        },
        criticalWarning: {
            title: 'Nunca usar doses concentradas ou prolongadas',
            reasonTitle: 'Por quê? Porque as acetogeninas:',
            reasons: [
                'Têm ação citotóxica real (matam células — inclusive boas se usadas em excesso)',
                'Em grandes quantidades, sobrecarregam fígado, rins e sistema nervoso',
                'São remédio forte, não uso diário'
            ]
        }
    },
    {
        key: 'babosa',
        icon: '🌵',
        title: 'Uso Interno do Gel de Babosa',
        subtitle: 'Com Muita Atenção e Cuidado',
        description: 'Para regeneração digestiva e fortalecimento da imunidade',
        canDrink: 'Sim, pode ser consumida em pequenas doses, mas somente o gel cristalino interno, SEM a parte amarela da casca (aloína), que é tóxica e irritante.',
        whoShouldNot: [
            'Gestantes, lactantes e crianças pequenas',
            'Pessoas com problemas renais ou intestino muito sensível',
            'Não fazer uso prolongado (máximo 7 dias seguidos)'
        ],
        benefits: [
            { icon: '🌿', title: 'Gastrite e Refluxo', text: 'Regenera a mucosa do estômago e intestino' },
            { icon: '🛡️', title: 'Fortalece Imunidade', text: 'Estimula as defesas do corpo e realiza uma limpeza intestinal leve' },
            { icon: '🔥', title: 'Anti-inflamatório', text: 'Apoio a doenças autoimunes e inflamatórias (com cautela)' },
        ],
        preparation: {
            steps: [
                { icon: '🔪', text: 'Corte a folha e retire o gel transparente com uma colher' },
                { icon: '💧', text: 'Lave bem o gel em água corrente para remover resíduos amarelos' },
                { icon: '🍹', text: 'Bata 1 colher de sopa do gel com um suco natural (laranja, limão)' },
                { icon: '🌙', text: 'Tome em jejum ou antes de dormir' }
            ],
        },
        criticalWarning: {
            title: 'Atenção Máxima com a Aloína!',
            reasonTitle: 'A casca e a seiva amarelada são tóxicas:',
            reasons: [
                'Causam forte irritação intestinal e cólicas.',
                'O uso excessivo ou incorreto pode sobrecarregar os rins.',
                'Use apenas o gel puro, transparente e bem lavado.'
            ]
        }
    },
    {
        key: 'cavalinha',
        icon: '🌾',
        title: 'Chá de Cavalinha',
        subtitle: 'O Purificador dos Rins e da Pele',
        description: 'Para retenção de líquidos, beleza e fortalecimento',
        canDrink: 'Sim, é um dos chás mais seguros e eficazes para uso moderado. Ideal em ciclos curtos.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Pessoas com insuficiência renal crônica',
            'Uso contínuo sem pausa (pode sobrecarregar os rins)'
        ],
        benefits: [
            { icon: '💦', title: 'Diurético Potente', text: 'Combate retenção de líquidos, inchaços e celulite' },
            { icon: '💎', title: 'Beleza Celular', text: 'Fortalece unhas, cabelos e melhora a pele devido ao silício' },
            { icon: '🦴', title: 'Fortalece Ossos', text: 'Auxilia na prevenção de osteoporose' },
            { icon: '🧼', title: 'Depurativo do Sangue', text: 'Ajuda a eliminar toxinas e em cicatrizações' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sobremesa da haste seca' },
                { icon: '💧', text: '250 ml de água' },
                { icon: '🔥', text: 'Ferver por 5 minutos (decocção)' },
                { icon: '⏰', text: 'Desligar, tampar e descansar por mais 5 minutos' },
                { icon: '☕', text: 'Coar e beber 1 xícara ao dia por até 10 dias, depois pausar.' }
            ],
        },
        careWarning: {
            title: 'Cuidado com o Uso Contínuo',
            points: [
                'É um chá medicinal, não para uso diário indiscriminado.',
                'Sempre faça pausas entre os ciclos de uso para não forçar os rins.'
            ]
        }
    },
    {
        key: 'mamao',
        icon: '🥭',
        title: 'Chá de Folha de Mamão',
        subtitle: 'A Cura Amarga da Sabedoria',
        description: 'Potente chá antiviral, desintoxicante e regenerador do sangue. Usado em casos de dengue, febres e para limpeza do fígado.',
        canDrink: 'Sim, com moderação e por curtos períodos. É um remédio forte.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Uso por mais de 5 dias seguidos sem pausa',
            'Pessoas com estômago muito sensível (pelo amargor)'
        ],
        benefits: [
            { icon: '🦠', title: 'Antiviral e Imunoestimulante', text: 'Ajuda na recuperação de plaquetas (dengue) e fortalece o sistema imune.' },
            { icon: '🌿', title: 'Digestivo Intenso', text: 'Limpa o fígado e auxilia na digestão de proteínas.' },
            { icon: '🦟', title: 'Antiparasitário', text: 'Tradicionalmente usado contra vermes intestinais.' },
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 folha fresca picada' },
                { icon: '💧', text: 'Ferva em 500ml de água por 5 minutos' },
                { icon: '⏰', text: 'Deixe amornar, coe bem' },
                { icon: '☕', text: 'Tomar 1 xícara, até 2x ao dia.' }
            ],
            tip: {
                title: 'Suco Concentrado',
                text: 'Para um efeito mais forte, bata 1 folha com um pouco de água e coe. Tome 1 colher de sopa do suco amargo, no máximo 2x ao dia.'
            }
        },
        careWarning: {
            title: 'Uso Consciente',
            points: [
                'Use sempre folhas verdes e frescas.',
                'O sabor é extremamente amargo. Não exceda a dose.',
            ]
        }
    },
    {
        key: 'manjericao',
        icon: '🌿',
        title: 'Chá de Manjericão',
        subtitle: 'O Equilíbrio entre o Corpo e a Alma',
        description: 'Para fortalecer a imunidade, aliviar gripes, melhorar a digestão e acalmar a mente.',
        canDrink: 'Sim, é um chá muito seguro e tradicional.',
        whoShouldNot: [
            'Uso contínuo por mais de 2 semanas sem pausa.',
            'Gestantes e lactantes devem evitar uso frequente.',
            'Pessoas com pressão baixa (usar com cautela).'
        ],
        benefits: [
            { icon: '🛡️', title: 'Fortalece a Imunidade', text: 'Rico em antioxidantes que ajudam a combater infecções.' },
            { icon: '💨', title: 'Alívio Respiratório', text: 'Ajuda a soltar o muco e acalmar a garganta em gripes e tosses.' },
            { icon: '🌿', title: 'Melhora a Digestão', text: 'Combate gases, cólicas e estimula o apetite.' },
            { icon: '🧘', title: 'Reduz Estresse', text: 'Tem efeito calmante suave, equilibrando o sistema nervoso.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '10 folhas frescas ou 1 colher de sopa de folhas secas' },
                { icon: '💧', text: '200 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5 a 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 a 2 xícaras por dia.' }
            ]
        },
        careWarning: {
            title: 'Uso Consciente',
            points: [
                'Evite o uso contínuo por longos períodos para não sobrecarregar o fígado.',
                'Use com moderação se tiver pressão baixa.'
            ]
        }
    },
    {
        key: 'hortela',
        icon: '🍃',
        title: 'Chá de Menta (Hortelã-pimenta)',
        subtitle: 'A Guardiã da Clareza Mental e Renovação',
        description: 'Para digestão, respiração, foco e alívio de dores de cabeça.',
        canDrink: 'Sim, é um dos chás mais seguros e eficazes.',
        whoShouldNot: [
            'Casos de refluxo gastroesofágico severo (pode relaxar o esfíncter).',
            'Uso excessivo em crianças pequenas e lactantes.'
        ],
        benefits: [
            { icon: '💨', title: 'Alívio Digestivo', text: 'Reduz gases, cólicas, náuseas e má digestão.' },
            { icon: '🧠', title: 'Foco e Clareza', text: 'Estimula a mente, combate a fadiga e alivia dores de cabeça.' },
            { icon: '🫁', title: 'Descongestionante', text: 'Refresca e abre as vias aéreas, auxiliando em gripes e sinusites.' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sopa de folhas frescas (ou 1 de chá secas)' },
                { icon: '💧', text: '200 ml de água quente (não fervente)' },
                { icon: '⏰', text: 'Deixar em infusão por 5-10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber até 3x ao dia.' }
            ],
            tip: {
                title: 'Horário de Uso',
                text: 'Pode ser tomado a qualquer hora, mas evite muito próximo de dormir se for sensível a estímulos.'
            }
        }
    },
    {
        key: 'alecrim',
        icon: '🌿',
        title: 'Chá de Alecrim',
        subtitle: 'O Guardião da Clareza, Alegria e Vitalidade',
        description: 'Para memória, energia e proteção espiritual',
        benefits: [
            { icon: '💡', title: 'Estimulante da memória', text: 'Melhora foco, concentração e clareza mental' },
            { icon: '⚡', title: 'Combate fadiga', text: 'Ideal para depressão leve e esgotamento' },
            { icon: '🛡️', title: 'Proteção energética', text: 'Rompe demandas e protege contra inveja' },
            { icon: '💪', title: 'Estimula circulação', text: 'Ativa sistema nervoso e vitalidade' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de chá de alecrim seco ou 1 colher de sopa fresco' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Infusão por 5-10 minutos (tampado)' },
                { icon: '☕', text: 'Beber 1-2 xícaras por dia' }
            ],
            tip: {
                title: 'Melhor horário',
                text: 'Pela manhã ou início da tarde. Evitar à noite pois é estimulante.'
            }
        },
        careWarning: {
            title: 'Cuidados Importantes',
            points: [
                'Evitar à noite (pode causar insônia)',
                'Não usar em excesso na gravidez',
                'Pessoas hipertensas: usar com moderação',
                'Não combinar com estimulantes em excesso'
            ]
        }
    },
    {
        key: 'cravo-da-india',
        icon: '🔥',
        title: 'Chá de Cravo-da-Índia',
        subtitle: 'O Fogo Digestivo e Protetor',
        description: 'Para digestão, cólicas, gripes e vitalidade',
        canDrink: 'Sim, com moderação.',
        whoShouldNot: ['Gestantes devem evitar o consumo sem orientação médica.'],
        benefits: [
            { icon: '🔥', title: 'Estimulante Digestivo', text: 'Alivia gases, náuseas e má digestão.' },
            { icon: '🦠', title: 'Antiviral e Expectorante', text: 'Auxilia em gripes, tosses e infecções de garganta.' },
            { icon: '💖', title: 'Afrodisíaco Natural', text: 'Estimula a libido e a circulação sanguínea.' }
        ],
        preparation: {
            steps: [
                { icon: '✨', text: '3 a 5 cravos-da-índia' },
                { icon: '💧', text: '1 xícara de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos e coar' },
                { icon: '☕', text: 'Beber 1 a 2 vezes ao dia.' }
            ],
            tip: {
                title: 'Sinergia',
                text: 'Combine com canela, gengibre ou hortelã para potencializar os efeitos.'
            }
        }
    },
    {
        key: 'erva-doce',
        icon: '🌱',
        title: 'Chá de Erva-Doce',
        subtitle: 'O Alívio do Vento Interno',
        description: 'Calmante, digestivo e carinhoso com o ventre',
        canDrink: 'Sim, é muito seguro e tradicional, inclusive para crianças e gestantes (com moderação).',
        whoShouldNot: ['Evitar excesso em quem tem histórico de doenças hormônio-dependentes.'],
        benefits: [
            { icon: '💨', title: 'Antiflatulento e Digestivo', text: 'Alivia gases, inchaços e má digestão.' },
            { icon: '🌸', title: 'Alívio de Cólicas', text: 'Ameniza cólicas menstruais e intestinais, inclusive em bebês.' },
            { icon: '😴', title: 'Relaxante Suave', text: 'Induz ao relaxamento e a um sono tranquilo.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de chá de sementes levemente amassadas' },
                { icon: '💧', text: '200 ml de água fervente' },
                { icon: '⏰', text: 'Infundir por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber até 3x ao dia.' }
            ],
            tip: {
                title: 'Sinergia Calmante',
                text: 'Combine com camomila ou melissa para potencializar o efeito relaxante antes de dormir.'
            }
        }
    },
    {
        key: 'melissa',
        icon: '✨',
        title: 'Chá de Melissa',
        subtitle: 'O Guardião do Coração Calmo',
        description: 'Para ansiedade, sono e equilíbrio emocional',
        canDrink: 'Sim, é um dos chás mais seguros e eficazes para ansiedade leve. Pode ser usado por crianças, idosos e gestantes (com moderação).',
        whoShouldNot: [
            'Pessoas que usam antidepressivos ou hipotensores (usar com moderação e orientação)',
        ],
        benefits: [
            { icon: '😴', title: 'Indutor do Sono', text: 'Promove um sono natural e reparador, sem sonolência residual.' },
            { icon: '💖', title: 'Calmante Cardíaco', text: 'Alivia palpitações e taquicardia de origem nervosa.' },
            { icon: '🧠', title: 'Ansiolítico Suave', text: 'Reduz a agitação mental, angústia e tensão.' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sopa de folhas secas ou frescas' },
                { icon: '💧', text: '200 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5-10 minutos, com a xícara tampada' },
                { icon: '☕', text: 'Beber de 1 a 3 vezes ao dia, especialmente à noite.' }
            ],
            tip: {
                title: 'Elixir do Sono da Alma',
                text: 'Combine com camomila e um toque de erva-doce para um efeito relaxante potencializado.'
            }
        }
    },
    {
        key: 'boldo',
        icon: '🍃',
        title: 'Chá de Boldo-da-terra',
        subtitle: 'A Folha do Fígado e da Verdade',
        description: 'Para limpeza digestiva, alívio de náuseas e descarrego energético.',
        canDrink: 'Sim, em doses leves e com moderação. O boldo é um remédio potente e não deve ser usado de forma contínua.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Pessoas com doenças hepáticas graves (sem orientação)',
            'O uso excessivo e prolongado sobrecarrega o fígado.'
        ],
        benefits: [
            { icon: '🌿', title: 'Amigo do Fígado', text: 'Estimula a vesícula e o fígado, aliviando má digestão e "ressaca".' },
            { icon: '🤢', title: 'Alivia Náuseas', text: 'Ajuda a diminuir enjoos e desconfortos estomacais.' },
            { icon: '🔥', title: 'Limpeza Energética', text: 'Usado para descarrego e para limpar "peso" emocional.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 a 2 folhas frescas ou secas' },
                { icon: '💧', text: '200 ml de água fervente' },
                { icon: '⏰', text: 'Infusão por 5-10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 xícara, quando necessário.' }
            ],
            tip: {
                title: 'Uso Pontual',
                text: 'Não é um chá para o dia a dia. Use quando sentir necessidade de uma limpeza mais forte.'
            }
        }
    },
    {
        key: 'guaco',
        icon: '🐍',
        title: 'Chá de Guaco',
        subtitle: 'O Xarope da Natureza',
        description: 'Para tosse, gripe, asma, bronquite e congestão.',
        canDrink: 'Sim, é um dos chás mais eficazes para o sistema respiratório. Uso moderado e em ciclos.',
        whoShouldNot: [
            'Gestantes',
            'Pessoas com problemas hepáticos ou que usam anticoagulantes',
            'Hemofílicos'
        ],
        benefits: [
            { icon: '💨', title: 'Expectorante e Broncodilatador', text: 'Alivia a tosse e ajuda a soltar o catarro, abrindo as vias aéreas.' },
            { icon: '🌡️', title: 'Anti-inflamatório', text: 'Reduz a inflamação de gripes e resfriados.' },
            { icon: '🐍', title: 'Liberação Emocional', text: 'Ajuda a liberar tristezas e mágoas guardadas no peito.' },
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de sopa de folhas frescas ou secas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Infusão por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber até 2 xícaras por dia, por no máximo 10 dias.' }
            ],
            tip: {
                title: 'Uso em Ciclos',
                text: 'Use por 7 a 10 dias e faça uma pausa. Não é para uso contínuo.'
            }
        }
    },
    {
        key: 'siciliano',
        icon: '🍋',
        title: 'Chá de Folha de Limão-Siciliano',
        subtitle: 'A Luz Solar que Purifica',
        description: 'Para clareza mental, alívio respiratório e digestivo leve.',
        canDrink: 'Sim, em infusões leves e com moderação. É um chá refrescante e energizante.',
        whoShouldNot: [
            'Pessoas com alergia a cítricos.',
            'O uso excessivo pode ser irritante para estômagos sensíveis.'
        ],
        benefits: [
            { icon: '💡', title: 'Clareza e Foco', text: 'Ajuda a limpar a mente e a trazer uma sensação de alerta.' },
            { icon: '💨', title: 'Alívio Respiratório', text: 'Suavemente expectorante, bom para congestão leve.' },
            { icon: '🍋', title: 'Digestivo Suave', text: 'Equilibra a acidez estomacal e ajuda com náuseas.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '3 a 5 folhas frescas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5-7 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber morno ou frio.' }
            ],
            tip: {
                title: 'Sinergia Matinal',
                text: 'Combine com gengibre fresco ralado para um "shot" de energia e imunidade pela manhã.'
            }
        },
        careWarning: {
            title: 'Cuidados Importantes',
            points: ['Nunca ingira o óleo essencial puro.', 'Use com moderação para evitar qualquer irritação gástrica.']
        }
    },
    {
        key: 'jabuticabeira',
        icon: '🌳',
        title: 'Chá de Folha de Jabuticabeira',
        subtitle: 'O Silêncio que Cura',
        description: 'Chá suave para relaxamento, digestão e equilíbrio',
        canDrink: 'Sim, o chá das folhas é seguro e tradicionalmente usado como um calmante leve e para equilibrar o sistema digestivo.',
        whoShouldNot: [
            'Nenhuma contraindicação significativa conhecida em doses moderadas.'
        ],
        benefits: [
            { icon: '🧘', title: 'Calmante Suave', text: 'Ajuda a relaxar e pode auxiliar em casos de insônia leve.' },
            { icon: '🌿', title: 'Equilíbrio Digestivo', text: 'Tradicionalmente usado para tratar diarreias leves.' },
            { icon: '💧', title: 'Saúde Urinária', text: 'Pode auxiliar em infecções urinárias leves.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 colher de sopa de folhas frescas ou secas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos, tampado' },
                { icon: '☕', text: 'Coar e beber 1 a 2 xícaras ao dia.' }
            ]
        }
    },
    {
        key: 'pitanga',
        icon: '🍒',
        title: 'Chá de Folha de Pitanga',
        subtitle: 'O Vigor da Mata',
        description: 'Chá tradicional para alívio de dores, febre e digestão.',
        canDrink: 'Sim, é seguro e tradicionalmente usado na medicina popular brasileira.',
        whoShouldNot: [
            'Evitar em grandes quantidades durante a gestação.'
        ],
        benefits: [
            { icon: '🌡️', title: 'Febre e Dores', text: 'Alivia dores de cabeça e febres leves.' },
            { icon: '🌿', title: 'Digestivo', text: 'Melhora a digestão e combate vermes intestinais.' },
            { icon: '💧', title: 'Antisséptico', text: 'Excelente para infecções urinárias leves.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 colher de sopa de folhas frescas (ou 1 de chá secas)' },
                { icon: '💧', text: '200 ml de água quente' },
                { icon: '⏰', text: 'Infundir por 10 minutos, tampado' },
                { icon: '☕', text: 'Tomar até 2 xícaras por dia.' }
            ]
        }
    },
    {
        key: 'erva-de-santa-maria',
        icon: '🌿',
        title: 'Chá de Erva-de-Santa-Maria (Mastruz)',
        subtitle: 'O Grande Purificador (Uso com Cautela)',
        description: 'Para limpeza de vermes, parasitas e auxílio em quadros infecciosos.',
        canDrink: 'Sim, com muito cuidado e por curto período. A planta é forte e contém compostos que podem ser tóxicos em excesso.',
        whoShouldNot: [
            'Gestantes, lactantes e crianças pequenas.',
            'O uso prolongado pode causar intoxicação, náuseas e vômitos.'
        ],
        benefits: [
            { icon: '🦠', title: 'Vermífugo Natural', text: 'Eficaz contra lombrigas, oxiúros e outros parasitas intestinais.' },
            { icon: '💨', title: 'Expectorante', text: 'Ótimo para bronquites, tosses e resfriados, ajudando a limpar as vias aéreas.' },
            { icon: '🛡️', title: 'Anti-inflamatório', text: 'Auxilia na recuperação de gripes e infecções leves.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '5 folhas frescas (ou 1 colher de chá picada)' },
                { icon: '💧', text: '200 ml de água quente' },
                { icon: '⏰', text: 'Deixar em infusão por 5-7 minutos' },
                { icon: '☕', text: 'Tomar 1 xícara por dia por no máximo 5 dias.' }
            ]
        },
        careWarning: {
            title: 'Contraindicações Sérias',
            points: [
                'Gestantes, lactantes e crianças pequenas NÃO devem usar.',
                'Evitar uso prolongado — pode causar intoxicação hepática.',
                'Sempre usar em ciclos curtos e com respeito à dosagem.'
            ]
        }
    },
    {
        key: 'rosas',
        icon: '🌹',
        title: 'Chá de Rosas',
        subtitle: 'A Frequência do Coração',
        description: 'Chá suave para equilíbrio emocional, hormonal e digestivo.',
        canDrink: 'Sim, desde que as pétalas sejam orgânicas e comestíveis (não tratadas com agrotóxicos).',
        whoShouldNot: [
            'Pessoas com alergia a rosas.',
        ],
        benefits: [
            { icon: '💖', title: 'Calmante Emocional', text: 'Eleva a autoestima e suaviza traumas e bloqueios afetivos.' },
            { icon: '🌸', title: 'Equilíbrio Hormonal', text: 'Especialmente útil na TPM e menopausa.' },
            { icon: '🌿', title: 'Digestivo Suave', text: 'Alivia gases e ansiedade que afetam o estômago.' },
        ],
        preparation: {
            steps: [
                { icon: '🌹', text: '1 colher de chá de pétalas secas' },
                { icon: '💧', text: '200 ml de água quente (não fervente)' },
                { icon: '⏰', text: 'Deixar em infusão por 5-7 minutos, tampado.' },
                { icon: '☕', text: 'Coar e beber. Pode combinar com lavanda ou camomila.' }
            ],
             tip: {
                title: 'Uso Ritualístico',
                text: 'Ótimo para beber antes de rituais, banhos de lua ou para se reconectar com o feminino sagrado.'
            }
        },
        careWarning: {
            title: 'Atenção à Procedência',
            points: [
                'Nunca use pétalas de rosas de floriculturas, pois contêm agrotóxicos.',
                'Certifique-se de que as rosas são de cultivo orgânico e próprias para consumo.',
            ]
        }
    },
    {
        key: 'hibisco',
        icon: '🌺',
        title: 'Chá de Hibisco',
        subtitle: 'A Flor do Sangue Feminino e da Desintoxicação',
        description: 'Para emagrecimento, TPM, pressão e saúde do fígado.',
        canDrink: 'Sim, com moderação. É um chá forte e muito usado para detox e saúde feminina.',
        whoShouldNot: [
            'Gestantes e lactantes',
            'Pessoas com pressão muito baixa',
            'Pessoas com anemia grave',
            'Uso contínuo sem pausas'
        ],
        benefits: [
            { icon: '💧', title: 'Diurético e Detox', text: 'Auxilia no emagrecimento e na eliminação de toxinas.' },
            { icon: '🩸', title: 'Alívio da TPM', text: 'Reduz inchaço, irritação e dores menstruais.' },
            { icon: '💓', title: 'Saúde do Coração', text: 'Ajuda a reduzir a pressão arterial e a regular o colesterol.' },
        ],
        preparation: {
            steps: [
                { icon: '🌺', text: '1 colher de sopa de cálices secos' },
                { icon: '💧', text: '300 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5 a 10 minutos' },
                { icon: '☕', text: 'Coar e beber até 2 xícaras por dia.' }
            ],
            tip: {
                title: 'Uso Inteligente',
                text: 'Tome longe das refeições principais para não atrapalhar a absorção de ferro.'
            }
        },
        careWarning: {
            title: 'Cuidados Importantes',
            points: [
                'É uma planta potente, não deve ser consumida indiscriminadamente.',
                'Interfere na fertilidade feminina, evite se estiver tentando engravidar.',
            ]
        }
    },
    {
        key: 'canela',
        icon: '🪵',
        title: 'Chá de Canela',
        subtitle: 'O Fogo Criador',
        description: 'Para estimular circulação, metabolismo e aliviar cólicas.',
        canDrink: 'Sim, com moderação. É um chá tradicional e poderoso.',
        whoShouldNot: [
            'Gestantes (pode induzir contrações)',
            'Pessoas com pressão alta descompensada'
        ],
        benefits: [
            { icon: '🩸', title: 'Circulação e Metabolismo', text: 'Estimula o fluxo sanguíneo e pode ajudar a baixar o açúcar no sangue.' },
            { icon: '🌸', title: 'Alívio de Cólicas', text: 'Combate cólicas, gases e dores menstruais.' },
            { icon: '☀️', title: 'Tônico Quente', text: 'Ideal para dias frios, fadiga ou recuperação pós-parto.' }
        ],
        preparation: {
            steps: [
                { icon: '🪵', text: '1 pau de canela' },
                { icon: '💧', text: '200 a 300 ml de água' },
                { icon: '🔥', text: 'Ferver por 5 a 10 minutos' },
                { icon: '☕', text: 'Beber quente, até 2 xícaras por dia.' }
            ]
        },
        careWarning: {
            title: 'Cuidados Importantes',
            points: [
                'Não é recomendado para gestantes.',
                'Hipertensos devem consumir com moderação.'
            ]
        }
    },
    {
        key: 'copaiba',
        icon: '🌳',
        title: 'Chá/Uso Interno de Copaíba',
        subtitle: 'O Ouro da Amazônia (Uso com Cuidado)',
        description: 'Potente anti-inflamatório e fortalecedor da imunidade.',
        canDrink: 'O uso interno do óleo-resina deve ser feito com extremo cuidado, em doses mínimas (1 a 2 gotas diluídas) e, idealmente, sob orientação profissional. O chá das cascas/folhas é menos comum, mas também potente.',
        whoShouldNot: [
            'Gestantes e lactantes sem orientação médica.',
            'Pessoas com alergia à planta.',
            'Uso contínuo e em altas doses do óleo pode ser prejudicial.'
        ],
        benefits: [
            { icon: '🔥', title: 'Anti-inflamatório Poderoso', text: 'Reduz inflamações internas, articulares e da pele.' },
            { icon: '🛡️', title: 'Fortalece a Imunidade', text: 'Aumenta as defesas do organismo contra infecções.' },
            { icon: '💨', title: 'Saúde Respiratória', text: 'Auxilia em casos de sinusite e infecções respiratórias.' }
        ],
        preparation: {
            steps: [
                { icon: '💧', text: 'Uso do Óleo: 1 a 2 gotas diluídas em água, mel ou suco.' },
                { icon: '🌿', text: 'Chá da Casca: Ferver um pequeno pedaço em 200ml de água por 5 min.' },
                { icon: '⏰', text: 'Consumir 1 vez ao dia, por ciclos curtos.' }
            ]
        },
        careWarning: {
            title: 'Atenção ao Uso Interno',
            points: [
                'O óleo é muito concentrado. A dose faz o remédio ou o veneno.',
                'Comece sempre com a menor dose possível.',
                'O uso tópico (na pele) é mais seguro para a maioria das pessoas.',
            ]
        }
    },
    {
        key: 'anis-estrelado',
        icon: '🌟',
        title: 'Chá de Anis-estrelado',
        subtitle: 'A Estrela da Calma e da Digestão',
        description: 'Para digestão, relaxamento e combate a gripes.',
        canDrink: 'Sim, é um chá seguro e aromático para a maioria das pessoas.',
        whoShouldNot: [
            'Evitar uso prolongado ou em grandes quantidades para gestantes e crianças pequenas.',
        ],
        benefits: [
            { icon: '💨', title: 'Alívio Digestivo', text: 'Melhora a digestão e alivia cólicas e gases.' },
            { icon: '🦠', title: 'Combate a Gripe', text: 'Auxilia no combate a gripes e resfriados, atuando como expectorante.' },
            { icon: '😴', title: 'Promove Relaxamento', text: 'Combate a insônia e alivia o estresse.' },
        ],
        preparation: {
            steps: [
                { icon: '🌟', text: '1 a 2 estrelas de anis' },
                { icon: '💧', text: '250 ml de água quente' },
                { icon: '⏰', text: 'Deixar em infusão por 5 a 10 minutos' },
                { icon: '☕', text: 'Beber até 3 vezes ao dia.' },
            ]
        },
        careWarning: {
            title: 'Moderação é a Chave',
            points: [
                'O uso excessivo pode ser neurotóxico.',
                'Sempre use com moderação, especialmente em crianças e gestantes.',
            ]
        }
    },
    {
        key: 'mangueira',
        icon: '🥭',
        title: 'Chá de Folha de Mangueira',
        subtitle: 'O Doce Equilíbrio Tropical',
        description: 'Para controle da glicose, digestão e purificação.',
        canDrink: 'Sim, muito utilizado na medicina tradicional de forma segura.',
        whoShouldNot: [
            'Pessoas com hipotensão ou em uso de medicamentos para glicemia (usar com acompanhamento).'
        ],
        benefits: [
            { icon: '🩸', title: 'Controle de Glicose', text: 'Ajuda na regulação do açúcar no sangue.' },
            { icon: '🌿', title: 'Alívio Digestivo', text: 'Melhora a digestão e protege a mucosa gástrica.' },
            { icon: '💨', title: 'Saúde Respiratória', text: 'Combate tosse seca e problemas respiratórios leves.' },
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '5 a 10 folhas frescas ou 1 colher de sopa picadas' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Infundir por 10 minutos' },
                { icon: '☕', text: 'Tomar até 2 vezes ao dia.' },
            ]
        },
        careWarning: {
            title: 'Atenção ao Uso',
            points: [
                'Evitar uso prolongado sem acompanhamento.',
                'Pode potencializar efeitos de medicamentos para glicemia.'
            ]
        }
    },
    {
        key: 'louro',
        icon: '👑',
        title: 'Chá de Louro',
        subtitle: 'A Folha da Vitória',
        description: 'Para digestão, respiração e fortalecimento do sistema imune.',
        canDrink: 'Sim, é um chá seguro e tradicional.',
        whoShouldNot: [
            'Gestantes devem evitar grandes quantidades.',
            'Não usar continuamente por mais de 7 dias sem pausa.',
        ],
        benefits: [
            { icon: '💨', title: 'Digestivo', text: 'Estimula a digestão, combate gases e cólicas.' },
            { icon: '🌿', title: 'Respiratório', text: 'Acalma dores musculares e cólicas menstruais.' },
            { icon: '🛡️', title: 'Imunidade', text: 'Auxilia na limpeza hepática e na retenção de líquidos.' },
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '2 folhas secas de louro' },
                { icon: '💧', text: '250 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 10 minutos, tampado.' },
                { icon: '☕', text: 'Beber até 2 vezes ao dia.' },
            ],
        },
    },
    {
        key: 'oregano',
        icon: '🌿',
        title: 'Chá de Orégano',
        subtitle: 'O Antibiótico Natural',
        description: 'Para gripes, digestão e limpeza energética.',
        canDrink: 'Sim, é muito eficaz e tradicional.',
        whoShouldNot: [
            'Gestantes (por ser emenagogo, estimula a menstruação).',
            'Pessoas com gastrite severa ou hipertensão não controlada.'
        ],
        benefits: [
            { icon: '🦠', title: 'Antibiótico Natural', text: 'Combate sintomas de gripes, tosse e infecções leves.' },
            { icon: '💨', title: 'Alívio Digestivo', text: 'Melhora a digestão, reduzindo gases e cólicas.' },
            { icon: '🩸', title: 'Regulador Menstrual', text: 'Ajuda a estimular a menstruação em casos de atraso.' }
        ],
        preparation: {
            steps: [
                { icon: '🌿', text: '1 colher de chá de orégano seco' },
                { icon: '💧', text: '200 ml de água fervente' },
                { icon: '⏰', text: 'Deixar em infusão por 5 a 7 minutos, tampado.' },
                { icon: '☕', text: 'Coar e beber 1 a 2 vezes por dia.' }
            ]
        },
        careWarning: {
            title: 'Cuidados Importantes',
            points: [
                'É um chá forte, use com moderação.',
                'Não é recomendado para gestantes.',
                'O óleo essencial é muito potente e deve ser usado com extrema cautela.'
            ]
        }
    },
    {
        key: 'gengibre',
        icon: '🔥',
        title: 'Chá de Gengibre',
        subtitle: 'A Raiz do Fogo e do Movimento',
        description: 'Para náuseas, gripes, inflamações e vitalidade.',
        canDrink: 'Sim, é uma das formas mais populares e eficazes de uso.',
        whoShouldNot: [
            'Gestantes em excesso (pode estimular contrações).',
            'Pessoas com hipertireoidismo severo ou gastrite aguda.',
            'Evitar se estiver tomando anticoagulantes.'
        ],
        benefits: [
            { icon: '🤢', title: 'Combate Náuseas', text: 'Eficaz contra enjoos de viagem, gravidez (com moderação) e digestivos.' },
            { icon: '🌡️', title: 'Anti-inflamatório', text: 'Alivia dores de garganta, musculares e articulares.' },
            { icon: '🔥', title: 'Termogênico', text: 'Aquece o corpo, acelera o metabolismo e fortalece a imunidade.' }
        ],
        preparation: {
            steps: [
                { icon: '🔥', text: 'Fatie 2 a 3 rodelas finas de gengibre fresco' },
                { icon: '💧', text: 'Ferva por 5 a 10 minutos em 300 ml de água' },
                { icon: '🍯', text: 'Coe, adoce com mel se desejar, e tome quente.' }
            ]
        }
    },
    {
        key: 'peixinho',
        icon: '🐟',
        title: 'Chá de Peixinho',
        subtitle: 'A Planta que Cura e Alimenta',
        description: 'Para suavizar mucosas, acalmar tosses e como anti-inflamatório leve.',
        canDrink: 'Sim, pode-se fazer chá com as folhas frescas ou secas.',
        whoShouldNot: [
            'Evitar uso prolongado sem orientação.',
            'Não indicado para gestantes ou lactantes em excesso.'
        ],
        benefits: [
            { icon: '😮‍💨', title: 'Alívio Respiratório', text: 'Suaviza tosses secas, rouquidão e desinflama as vias aéreas.' },
            { icon: '🩹', title: 'Calmante de Mucosas', text: 'Ajuda a acalmar boca, garganta e estômago.' },
            { icon: '🌿', title: 'Anti-inflamatório Leve', text: 'Atua como um anti-inflamatório natural e suave.' }
        ],
        preparation: {
            steps: [
                { icon: '🍃', text: '1 colher de sopa de folhas picadas' },
                { icon: '💧', text: '250 ml de água' },
                { icon: '🔥', text: 'Ferva por 5 minutos' },
                { icon: '⏰', text: 'Deixe descansar tampado por 10 minutos' },
                { icon: '☕', text: 'Coar e tomar até 2x ao dia.' }
            ]
        }
    },
];
