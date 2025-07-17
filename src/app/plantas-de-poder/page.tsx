
"use client";

import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Leaf, Brain, Heart, Sparkles, AlertTriangle, Droplets } from 'lucide-react';

const powerPlants = [
  {
    key: 'ayahuasca',
    icon: '🌿',
    title: 'Chacrona & Jagube (Ayahuasca)',
    origin: 'Amazônia',
    actives: 'DMT & IMAO',
    function: 'Expansão da consciência, cura emocional, comunicação espiritual.',
    details: `A Chacrona (Psychotria viridis) contém DMT, e o Jagube (Banisteriopsis caapi) contém inibidores da MAO. Juntos, formam a Ayahuasca, uma bebida sagrada que permite a ativação da DMT no corpo, levando a profundas experiências visionárias e curas emocionais. É usada para desvendar o subconsciente, curar traumas e reconectar o indivíduo ao seu propósito divino.`
  },
  {
    key: 'peyote',
    icon: '🌵',
    title: 'Peyote',
    origin: 'México e EUA',
    actives: 'Mescalina',
    function: 'Visões profundas, contato com o Divino.',
    details: 'Cacto sagrado para os povos nativos norte-americanos, o Peyote é usado em cerimônias de cura e visão. A mescalina promove um estado de introspecção profunda, visões coloridas e uma sensação de unidade com o universo, sendo um portal para o Grande Espírito.'
  },
  {
    key: 'sanpedro',
    icon: '🌵',
    title: 'Wachuma / San Pedro',
    origin: 'Andes',
    actives: 'Mescalina',
    function: 'Visão espiritual, cura energética.',
    details: 'Outro cacto sagrado que contém mescalina, o San Pedro é conhecido como o "cacto dos quatro ventos". É usado em cerimônias diurnas nos Andes para remover bloqueios emocionais e energéticos, curar o corpo e o espírito e abrir o coração.'
  },
  {
    key: 'iboga',
    icon: '🌳',
    title: 'Iboga',
    origin: 'África',
    actives: 'Ibogaína',
    function: 'Cura de vícios, conexão com ancestrais.',
    details: 'A Iboga é uma planta mestra da tradição Bwiti da África Central. É usada em rituais de iniciação e cura, sendo mundialmente conhecida por sua eficácia no tratamento de dependência química, pois promove uma "reinicialização" neurológica e uma profunda revisão da própria vida.'
  },
    {
    key: 'jurema',
    icon: '🌳',
    title: 'Jurema',
    origin: 'Brasil',
    actives: 'DMT',
    function: 'Experiências místicas, sonhos sagrados.',
    details: 'A Jurema Preta é uma árvore sagrada do Nordeste brasileiro, usada em rituais indígenas e afro-brasileiros. Sua casca é rica em DMT e, quando preparada corretamente, induz a estados de transe e visões, conhecidos como os "encantos da Jurema".'
  },
    {
    key: 'cannabis',
    icon: '🌿',
    title: 'Cannabis',
    origin: 'Ásia Central/Índia',
    actives: 'THC, CBD',
    function: 'Cura, meditação, introspecção, relaxamento.',
    details: 'Considerada sagrada na Índia, associada ao deus Shiva, a Cannabis é usada em cerimônias devocionais para aprofundar a meditação, expandir a consciência e promover um estado de paz interior. Seu uso ritualístico foca na introspecção e na cura do corpo e da mente.'
  },
  {
    key: 'sananga',
    icon: '💧',
    title: 'Sananga',
    origin: 'Amazônia',
    actives: 'Alcaloides (Ibogaína em algumas espécies)',
    function: 'Limpeza espiritual profunda, clareza visual e energética.',
    details: 'A Sananga é um colírio feito a partir da raiz e casca de um arbusto amazônico. Causa uma ardência intensa nos olhos que, espiritualmente, representa a queima de energias negativas e padrões mentais limitantes. Melhora a "panema" (má sorte ou preguiça espiritual) e aguça a percepção física e espiritual.'
  },
  {
    key: 'tabaco',
    icon: '🍂',
    title: 'Tabaco Sagrado (Mapacho)',
    origin: 'Américas',
    actives: 'Nicotina',
    function: 'Planta de respeito, usada para abrir e encerrar cerimônias, proteção e oração.',
    details: 'Diferente do cigarro industrial, o Tabaco sagrado (Mapacho) é uma das plantas mais importantes no xamanismo. Não é tragado. Sua fumaça é usada para limpar, proteger, levar preces ao mundo espiritual e como um guia. É uma planta de poder que exige respeito e intenção clara.'
  },
  {
    key: 'datura',
    icon: '🌸',
    title: 'Datura (Trombeta)',
    origin: 'Mundial',
    actives: 'Escopolamina, Atropina',
    function: 'Alta magia xamânica, viagens astrais.',
    details: 'Também conhecida como "Erva do Diabo", é uma das plantas de poder mais perigosas. Causa delírios intensos e pode levar à morte. Seu uso é restrito a xamãs extremamente experientes que sabem como "viajar" em seus efeitos sem perder o caminho de volta. Não é para iniciantes.'
  },
  {
    key: 'soma',
    icon: '🍄',
    title: 'Soma (Amanita muscaria)',
    origin: 'Ásia, Sibéria',
    actives: 'Muscimol, Ácido Ibotênico',
    function: 'Transes extáticos, expansão mística.',
    details: 'Este cogumelo vermelho com pontos brancos é uma das plantas sagradas mais antigas, mencionado nos Vedas hindus como "Soma". Induz a estados de transe, euforia e visões. Seu preparo é complexo para remover toxinas.'
  },
    {
    key: 'lotus',
    icon: '🌺',
    title: 'Lótus Azul',
    origin: 'Egito',
    actives: 'Apomorfina, Nuciferina',
    function: 'Relaxamento, sonhos lúcidos, afrodisíaco espiritual.',
    details: 'Sagrado no antigo Egito, o Lótus Azul era usado em rituais para induzir estados de relaxamento profundo, sonhos vívidos e como um afrodisíaco espiritual que conectava o usuário aos deuses. Geralmente consumido como chá ou em vinhos.'
  },
];


function PowerPlantCard({ plant }: { plant: typeof powerPlants[0] }) {
  return (
    <AccordionItem value={plant.key} className="border-b-0 rounded-2xl mb-4 overflow-hidden shadow-lg bg-gradient-to-br from-gray-50 to-slate-200 border-slate-300">
        <AccordionTrigger className="p-6 text-left hover:no-underline group">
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
            </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-2">
            <div className="border-t border-slate-300 pt-4">
                 <p className="text-lg font-semibold text-purple-800 mb-2">{plant.function}</p>
                 <p className="text-slate-700 text-base">{plant.details}</p>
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
            </div>
        </section>
      </main>
    </>
  );
}
