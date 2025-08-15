
"use client";

import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, AlertTriangle, ChevronDown } from 'lucide-react';
import { AdBanner } from '@/components/ad-banner';

const powerPlants = [
  {
    key: 'ayahuasca',
    icon: '🌿',
    title: 'Chacrona & Jagube (Ayahuasca)',
    origin: 'Amazônia',
    actives: 'DMT & IMAO',
    function: 'Expansão da consciência, cura emocional, comunicação espiritual.',
    details: (
       <div className="space-y-4">
        <p className="text-sm text-gray-600">
          A Ayahuasca, também conhecida como "o vinho das almas", é uma bebida sacramental produzida a partir da decocção de duas plantas mestras da Amazônia: o cipó Jagube (Banisteriopsis caapi), que traz a força e a introspecção, e a folha da Chacrona (Psychotria viridis), que traz a luz e a visão. Juntas, elas abrem um portal para o autoconhecimento profundo e a cura espiritual.
        </p>
        <blockquote className="border-l-4 border-purple-300 pl-4 italic text-purple-800">
          "Sou a união da força com a luz. A serpente que te enraíza na terra e a folha que te mostra o céu. Em minha medicina, você não foge de si, você se encontra."
        </blockquote>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">✨ Uso Terapêutico e Cura Profunda</h4>
          <p className="text-sm text-gray-700">
            A Ayahuasca é utilizada em contextos cerimoniais para tratar questões profundas da psique, como depressão, ansiedade e traumas. Ela promove uma "purga" (limpeza) física e emocional, permitindo que o participante libere bloqueios energéticos e ressignifique experiências dolorosas.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🔥 Uso em Rituais Sagrados</h4>
          <p className="text-sm text-gray-700">
            As cerimônias são conduzidas por guias experientes, geralmente à noite, em um ambiente seguro e com propósitos claros de cura e autoconhecimento. Os cânticos (icaros) são ferramentas essenciais para guiar a energia do ritual e a jornada de cada participante.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🍵 Receita de Infusão (Uso Tradicional e Cerimonial)</h4>
          <p className="text-sm text-red-600 font-medium mb-2">⚠️ Importante: esta receita é para fins informativos. O preparo e o uso da Ayahuasca devem ser feitos apenas por pessoas com conhecimento profundo da tradição.</p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li><strong>Ingredientes:</strong> Cipó Jagube (Banisteriopsis caapi) limpo e macerado, folhas frescas de Chacrona (Psychotria viridis), água pura.</li>
            <li><strong>Preparo:</strong> As plantas são cozidas em camadas alternadas em grandes caldeirões por muitas horas, ou até dias. O processo é acompanhado de cânticos, rezas e intenções de cura. O líquido é coado e reduzido até se tornar um chá concentrado.</li>
            <li><strong>Uso:</strong> A bebida é consagrada em pequenas doses durante a cerimônia, sob a condução de um guia experiente.</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    key: 'peyote',
    icon: '🌵',
    title: 'Peyote (Lophophora williamsii)',
    origin: 'México e EUA',
    actives: 'Mescalina',
    function: 'Visões profundas, contato com o Divino, dissolução de ilusões e revelação do espírito.',
    details: (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          O Peyote é um pequeno cacto, considerado planta sagrada por diversos povos indígenas, principalmente pelos Huicholes, Tarahumaras e tribos norte-americanas. É usado há milênios como enteógeno, ou seja, como substância que permite o encontro direto com o divino. O nome “peyotl” vem do náuatle e significa “brilho” ou “resplandecente”.
        </p>
        <blockquote className="border-l-4 border-purple-300 pl-4 italic text-purple-800">
          "Sou o portal vivo entre mundos. Minha essência dissolve ilusões e revela o espírito por trás da matéria. Não temas a verdade: ela é tua libertação."
        </blockquote>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">✨ Uso Terapêutico e Cura Profunda</h4>
          <p className="text-sm text-gray-700">
            Embora o uso seja tradicionalmente ritualístico, relatos incluem purga emocional e física, dissolução de traumas, ampliação da empatia e reconexão com a alma. O Peyote não é um remédio comum: é um mestre vegetal.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🔥 Uso em Rituais Sagrados</h4>
          <p className="text-sm text-gray-700">
            Cerimônias com Peyote são conduzidas por xamãs, geralmente à noite, ao redor do fogo sagrado, com o objetivo de cura espiritual, visão e orientação divina. Os cânticos (peyote songs) acompanham a jornada, guiando os participantes.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🍵 Receita de Infusão (Uso Tradicional e Cerimonial)</h4>
          <p className="text-sm text-red-600 font-medium mb-2">⚠️ Importante: esta receita é para fins informativos e não estimula o uso sem acompanhamento ritualístico adequado.</p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li><strong>Ingredientes:</strong> 5 a 10 botões de Peyote secos, água mineral pura.</li>
            <li><strong>Preparo:</strong> Corte os botões, cozinhe em fogo baixo por 2-3 horas com intenção e cânticos. Coe.</li>
            <li><strong>Uso:</strong> A infusão é tomada em pequenos goles durante a cerimônia, em jejum.</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    key: 'jurema',
    icon: '🌳',
    title: 'Jurema Preta (Mimosa tenuiflora)',
    origin: 'Brasil (Caatinga)',
    actives: 'DMT',
    function: 'Visão, cura e conexão com o mundo dos encantados.',
    details: (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          A Jurema preta é uma árvore nativa da Caatinga brasileira, reverenciada há séculos por povos indígenas e em rituais afro-indígenas. É considerada uma Mestra Encantada, capaz de abrir portais para o mundo espiritual, conectando o ser humano à ancestralidade, à cura e ao reino invisível de luz.
        </p>
        <blockquote className="border-l-4 border-purple-300 pl-4 italic text-purple-800">
          "Sou o ventre da terra nordestina, árvore de sabedoria e encantamento. Em meu caule pulsa a força dos antigos, e no chá que me consagra há caminho de luz e revelação."
        </blockquote>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">✨ Usos Espirituais e de Cura</h4>
          <p className="text-sm text-gray-700">
            A Jurema atua como medicina da alma, despertando a cura de traumas ancestrais, liberação emocional profunda, reencontro com guias espirituais e a expansão da intuição e da mediunidade. É também usada para fortalecer defesas psíquicas e abrir caminhos.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🔥 Uso em Rituais Sagrados</h4>
          <p className="text-sm text-gray-700">
            Nas tradições do Catimbó e da Jurema Sagrada, os rituais incluem o chá sagrado da raiz, tomado com cantos e tambores para o chamamento dos Encantados, trabalhos de limpeza espiritual e incorporação. Não é um enteógeno recreativo; é uma entidade viva que exige respeito.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🍵 Receita de Infusão (Vinho da Jurema)</h4>
          <p className="text-sm text-red-600 font-medium mb-2">⚠️ Importante: esta receita é para fins informativos e não estimula o uso sem acompanhamento espiritual adequado.</p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li><strong>Ingredientes:</strong> 30 a 50g de raiz da Jurema preta triturada, 500 ml de água pura, elementos de intenção (louro, canela).</li>
            <li><strong>Preparo:</strong> Ferva a água e cozinhe a raiz por 30-45 minutos em oração. Coe.</li>
            <li><strong>Uso:</strong> Tomado em rituais noturnos, pode induzir estados alterados de consciência e visões. Deve ser usado com guia espiritual.</li>
          </ul>
        </div>
         <div>
          <h4 className="font-semibold text-purple-700 mb-2">🛁 Banho Espiritual de Jurema</h4>
          <p className="text-sm text-gray-700">
            Para limpeza e proteção, faça uma infusão com 3 punhados de folhas secas de Jurema em 1 litro de água fervente. Pode adicionar pétalas de rosa branca ou alfazema. Após amornar, tome o banho do pescoço para baixo, com intenção e agradecimento.
          </p>
        </div>
      </div>
    )
  },
  {
    key: 'iboga',
    icon: '🌳',
    title: 'Iboga (Tabernanthe iboga)',
    origin: 'África Central',
    actives: 'Ibogaína',
    function: 'Cura de vícios, conexão com ancestrais e morte do ego.',
    details: (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          A Iboga é uma planta de poder ancestral originária das florestas do Gabão, reverenciada pelos Bwiti como um portal à cura profunda e ao autoconhecimento radical. Seu princípio ativo, a ibogaína, induz um estado onde o indivíduo confronta suas verdades internas para um renascimento espiritual.
        </p>
        <blockquote className="border-l-4 border-purple-300 pl-4 italic text-purple-800">
           “Eu sou tua raiz, tua verdade esquecida. Venho te mostrar aquilo que escondeste de ti mesmo. Não temas a dor: nela habita tua liberdade.”
        </blockquote>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">✨ Uso Terapêutico e Cura Profunda</h4>
          <p className="text-sm text-gray-700">
            A Iboga é reconhecida por suas propriedades terapêuticas no tratamento de dependências químicas, regeneração neurológica e acesso a memórias profundas (infância, ancestralidade). Ela promove uma desintoxicação emocional, física e energética, levando a uma morte simbólica do ego e resgate da essência.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🔥 Uso em Rituais Sagrados</h4>
          <p className="text-sm text-gray-700">
            No culto Bwiti, a Iboga é um "espírito professor" que guia o iniciado em jornadas intensas de morte e renascimento. As cerimônias são noturnas, com a casca da raiz sendo ralada e consumida ao som de música e dança, com o objetivo de despertar a missão da alma e confrontar verdades internas.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🧉 Receita Ritualística Tradicional</h4>
          <p className="text-sm text-red-600 font-medium mb-2">⚠️ ATENÇÃO: A ingestão de ibogaína pode ser perigosa e deve ocorrer apenas em contextos iniciáticos com guias experientes.</p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li><strong>Preparo:</strong> Na tradição Bwiti, a casca da raiz é ralada e mastigada em cerimônias. A dosagem depende do peso corporal e da intenção.</li>
            <li><strong>Jornada:</strong> A substância pode induzir uma jornada de 12 a 24 horas com visões profundas e introspecção total, exigindo jejum e ambiente controlado.</li>
            <li><strong>Acompanhamento:</strong> O uso é sempre acompanhado por guias Bwiti ou xamãs preparados, com tambores e canções para guiar a alma.</li>
          </ul>
        </div>
         <div className="bg-amber-50/70 border-l-4 border-amber-400 p-4 rounded-r-lg mt-4">
            <div className="flex items-start">
                <div className="text-2xl mr-3">💡</div>
                <div>
                    <h5 className="font-semibold text-amber-800 mb-1">Cuidado e Respeito</h5>
                    <p className="text-amber-700 text-sm">A Iboga é uma das plantas de poder mais fortes do planeta, um "cirurgião da alma". Seu uso deve ser sagrado, respeitoso e nunca recreativo, indicada para quem está pronto para morrer para si mesmo e renascer.</p>
                </div>
            </div>
        </div>
      </div>
    )
  },
  {
    key: 'soma',
    icon: '🌕',
    title: 'Soma - O Néctar dos Deuses',
    origin: 'Índia (Védica)',
    actives: 'Mistério (Amanita, Ephedra, Cannabis, etc.)',
    function: 'Expansão da consciência cósmica, visão da unidade e despertar do fogo interno.',
    details: (
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          O Soma é uma das plantas de poder mais enigmáticas da história espiritual da humanidade. Celebrado nos antigos textos védicos da Índia como a bebida sagrada dos deuses, o Soma era considerado um elixir divino, capaz de conferir sabedoria, vigor, êxtase e imortalidade espiritual. Seu verdadeiro conteúdo botânico é até hoje um mistério, mas seu espírito simboliza o néctar da consciência divina.
        </p>
        <blockquote className="border-l-4 border-purple-300 pl-4 italic text-purple-800">
          “Eu sou o néctar entre mundos, o fluxo da eternidade que embriaga com verdade. Quando me bebes com pureza, revelo os segredos do tempo e dissolvo os véus da ilusão.”
        </blockquote>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">✨ Uso Terapêutico e Espiritual</h4>
          <p className="text-sm text-gray-700">
            A medicina do Soma é a da expansão da consciência cósmica, acesso a planos superiores de realidade e a visão da unidade entre todas as coisas. Ele promove a cura emocional, a abertura do coração e a vitalização do corpo energético, despertando o fogo interno (Agni).
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🔥 Uso em Rituais</h4>
          <p className="text-sm text-gray-700">
            Nos rituais védicos, era consumido por sacerdotes para alcançar o êxtase místico. Hoje, seu espírito pode ser invocado em rituais modernos com outras plantas de poder, ou em práticas de meditação profunda.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-purple-700 mb-2">🧉 Receita Simbólica de Soma (Não-Enteógena)</h4>
           <p className="text-sm text-gray-700 mb-2">Este é um elixir para rituais de Lua Cheia ou práticas de devoção (bhakti).</p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            <li><strong>Ingredientes:</strong> 1 copo de leite de coco fresco, 1 colher de mel, pó de açafrão (cúrcuma), cardamomo em pó, pitada de noz-moscada, gotas de essência de rosa (opcional).</li>
            <li><strong>Preparo:</strong> Misture tudo em um ritual de silêncio, entoando o mantra “Soma Soma Amrita”, e beba visualizando a luz dourada fluindo por sua coluna vertebral até o topo da cabeça.</li>
          </ul>
        </div>
        <div className="bg-amber-50/70 border-l-4 border-amber-400 p-4 rounded-r-lg mt-4">
            <div className="flex items-start">
                <div className="text-2xl mr-3">💡</div>
                <div>
                    <h5 className="font-semibold text-amber-800 mb-1">Soma é Você</h5>
                    <p className="text-amber-700 text-sm">O Soma, mais do que uma planta, é um estado de consciência. Ele é ativado no coração puro, no olhar devocional e na entrega ao Mistério. Você pode beber o Soma ao tocar o sagrado com reverência.</p>
                </div>
            </div>
        </div>
      </div>
    )
  },
];


function PowerPlantCard({ plant }: {
    key: string;
    icon: string;
    title: string;
    origin: string;
    actives: string;
    function: string;
    details: React.ReactNode;
}) {
  return (
    <AccordionItem value={plant.key} className="border-b-0 rounded-2xl mb-4 overflow-hidden shadow-lg bg-gradient-to-br from-gray-50 to-slate-200 border-slate-300">
        <AccordionTrigger className="p-6 text-left hover:no-underline group relative">
            <div className="flex items-center w-full">
                <div className="text-5xl mr-6">{plant.icon}</div>
                <div className="flex-grow">
                    <h3 className="text-2xl font-serif font-bold text-slate-800">{plant.title}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 mt-2">
                        <span><strong>Origem:</strong> {plant.origin}</span>
                        <span className="hidden md:inline">•</span>
                        <span><strong>Ativos:</strong> {plant.actives}</span>
                    </div>
                </div>
                 <ChevronDown className="h-6 w-6 shrink-0 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180 absolute top-1/2 -translate-y-1/2 right-6" />
            </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-2">
            <div className="border-t border-slate-300 pt-4">
                 <p className="text-lg font-semibold text-purple-800 mb-2">{plant.function}</p>
                 <div className="text-slate-700 text-base">{plant.details}</div>
            </div>
        </AccordionContent>
    </AccordionItem>
  );
}


export default function PlantasDePoderPage() {
  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/plantas-de-poder" />
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="power-plants" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-purple-800 mb-4 text-center flex items-center justify-center gap-3">
                    <Sparkles className="h-8 w-8 text-purple-600"/> Plantas de Poder: Os Espíritos Mestres da Natureza
                </h2>
                 <p className="text-center text-gray-700 max-w-4xl mx-auto mb-6">
                    As Plantas de Poder, também chamadas de plantas mestras ou professoras, são consideradas sagradas por diversas culturas ancestrais. Utilizadas de forma cerimonial, com respeito e intenção, elas nos guiam para a cura, o autoconhecimento e a expansão espiritual. Elas não são “remédios comuns”. São entidades vivas que se comunicam com o corpo e o espírito.
                </p>

                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg max-w-3xl mx-auto mb-8">
                    <div className="flex items-start">
                        <AlertTriangle className="h-6 w-6 mr-3 text-red-600 shrink-0"/>
                        <div>
                            <h3 className="font-bold text-red-800">Aviso Importante</h3>
                            <p className="text-red-700 text-sm">O uso dessas plantas exige preparação, acompanhamento de guias experientes e profundo respeito. O uso incorreto ou recreativo pode causar desequilíbrios mentais, emocionais e físicos graves. Este guia é puramente informativo e educacional.</p>
                        </div>
                    </div>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {powerPlants.map(plant => (
                        <PowerPlantCard key={plant.key} plant={plant} />
                    ))}
                </Accordion>
                <AdBanner />
            </div>
        </section>
      </main>
    </>
  );
}
