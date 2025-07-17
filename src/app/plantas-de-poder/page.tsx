
"use client";

import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, AlertTriangle } from 'lucide-react';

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
  // As proximas plantas serao adicionadas aqui
];


function PowerPlantCard({ plant }: { plant: {
    key: string;
    icon: string;
    title: string;
    origin: string;
    actives: string;
    function: string;
    details: string | React.ReactNode;
} }) {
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
                 {typeof plant.details === 'string' ? (
                    <p className="text-slate-700 text-base">{plant.details}</p>
                 ) : (
                    <div className="text-slate-700 text-base">{plant.details}</div>
                 )}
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
