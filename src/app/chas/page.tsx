
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { teas, Tea } from '@/lib/teas';
import { ClientOnly } from '@/components/client-only';
import { Input } from '@/components/ui/input';
import { Search, LoaderCircle, ChevronDown } from 'lucide-react';
import { searchHerbsOrTeas } from '@/ai/flows/search-flow';
import { useDebounce } from '@/hooks/use-debounce';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AdBanner } from '@/components/ad-banner';


function TeaCard({ tea }: { tea: Tea }) {
  const cardColors: { [key: string]: string } = {
    'pinha': 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200',
    'hortela': 'bg-gradient-to-r from-cyan-50 to-sky-100 border-cyan-200',
    'alecrim': 'bg-gradient-to-r from-blue-50 to-sky-50 border-blue-200',
    'babosa': 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-200',
    'cavalinha': 'bg-gradient-to-r from-stone-50 to-slate-100 border-stone-200',
    'cannabis': 'bg-gradient-to-r from-teal-50 to-green-100 border-teal-200',
    'amora': 'bg-gradient-to-r from-fuchsia-50 to-pink-100 border-fuchsia-200',
    'camomila': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'aranto': 'bg-gradient-to-r from-slate-100 to-gray-200 border-slate-300',
    'arruda': 'bg-gradient-to-r from-red-100 to-red-200 border-red-300',
    'boldo': 'bg-gradient-to-r from-green-100 to-lime-200 border-green-300',
    'guaco': 'bg-gradient-to-r from-emerald-50 to-teal-100 border-emerald-200',
    'siciliano': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'pitanga': 'bg-gradient-to-r from-red-50 to-orange-100 border-red-200',
    'maria': 'bg-gradient-to-r from-green-100 to-lime-100 border-green-200',
    'rosas': 'bg-gradient-to-r from-rose-50 to-pink-100 border-rose-200',
    'hibisco': 'bg-gradient-to-r from-rose-100 to-red-200 border-rose-300',
    'canela': 'bg-gradient-to-r from-amber-50 to-orange-100 border-amber-200',
    'cravo-da-india': 'bg-gradient-to-r from-red-50 to-rose-100 border-red-200',
    'erva-doce': 'bg-gradient-to-r from-lime-50 to-green-100 border-lime-200',
    'copaiba': 'bg-gradient-to-r from-amber-100 to-yellow-200 border-amber-300',
    'mangueira': 'bg-gradient-to-r from-yellow-50 to-orange-100 border-yellow-200',
    'louro': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'oregano': 'bg-gradient-to-r from-amber-50 to-orange-100 border-amber-200',
    'guine': 'bg-gradient-to-r from-red-200 to-red-300 border-red-400',
    'artemisia': 'bg-gradient-to-r from-indigo-100 to-purple-200 border-indigo-300',
    'melissa': 'bg-gradient-to-r from-emerald-50 to-teal-100 border-emerald-200',
    'anis-estrelado': 'bg-gradient-to-r from-indigo-50 to-violet-100 border-indigo-200',
    'jabuticabeira': 'bg-gradient-to-r from-purple-100 to-purple-200 border-purple-300',
    'gengibre': 'bg-gradient-to-r from-orange-100 to-amber-200 border-orange-300',
    'peixinho': 'bg-gradient-to-r from-gray-100 to-slate-200 border-gray-300',
    'maria-pretinha': 'bg-gradient-to-r from-gray-100 to-slate-200 border-gray-300',
    'picao-preto': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
  };

  const titleColors: { [key: string]: string } = {
    'pinha': 'text-green-800', 'hortela': 'text-cyan-800', 'alecrim': 'text-blue-800',
    'babosa': 'text-green-800', 'cavalinha': 'text-stone-800', 'cannabis': 'text-teal-800',
    'amora': 'text-fuchsia-800', 'camomila': 'text-yellow-800', 'aranto': 'text-slate-800',
    'arruda': 'text-red-900', 'boldo': 'text-green-900', 'guaco': 'text-emerald-800',
    'siciliano': 'text-yellow-800', 'pitanga': 'text-red-800', 'maria': 'text-green-900',
    'rosas': 'text-rose-800', 'hibisco': 'text-rose-800', 'canela': 'text-amber-800',
    'cravo-da-india': 'text-red-800', 'erva-doce': 'text-lime-800', 'copaiba': 'text-amber-800',
    'mangueira': 'text-yellow-800', 'louro': 'text-amber-800', 'oregano': 'text-amber-800',
    'guine': 'text-red-900', 'artemisia': 'text-indigo-900', 'melissa': 'text-emerald-800',
    'anis-estrelado': 'text-indigo-800', 'jabuticabeira': 'text-purple-900',
    'gengibre': 'text-orange-900',
    'peixinho': 'text-gray-700',
    'maria-pretinha': 'text-gray-800',
    'picao-preto': 'text-amber-800',
  };

  const textColors: { [key: string]: string } = {
    'pinha': 'text-green-700', 'hortela': 'text-cyan-700', 'alecrim': 'text-blue-700',
    'babosa': 'text-green-700', 'cavalinha': 'text-stone-700', 'cannabis': 'text-teal-700',
    'amora': 'text-fuchsia-700', 'camomila': 'text-yellow-700', 'aranto': 'text-slate-700',
    'arruda': 'text-red-800', 'boldo': 'text-green-700', 'guaco': 'text-emerald-700',
    'siciliano': 'text-yellow-700', 'pitanga': 'text-red-700', 'maria': 'text-green-700',
    'rosas': 'text-rose-700', 'hibisco': 'text-rose-700', 'canela': 'text-amber-700',
    'cravo-da-india': 'text-red-700', 'erva-doce': 'text-lime-700', 'copaiba': 'text-amber-700',
    'mangueira': 'text-yellow-700', 'louro': 'text-amber-700', 'oregano': 'text-amber-700',
    'guine': 'text-red-700', 'artemisia': 'text-indigo-700', 'melissa': 'text-emerald-700',
    'anis-estrelado': 'text-indigo-700', 'jabuticabeira': 'text-purple-700',
    'gengibre': 'text-orange-700',
    'peixinho': 'text-gray-600',
    'maria-pretinha': 'text-gray-700',
    'picao-preto': 'text-amber-700',
  };

  const colorKey = tea.key;

  return (
    <AccordionItem value={tea.key} className={`border-b-0 rounded-2xl mb-4 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl ${cardColors[colorKey]}`}>
        <AccordionTrigger className="p-8 text-left hover:no-underline group relative">
            <div className="w-full">
                <div className="text-center">
                    <div className="text-5xl mb-4">{tea.icon}</div>
                    <h3 className={`text-3xl font-serif font-bold mb-2 ${titleColors[colorKey]}`}>{tea.title}</h3>
                    <h4 className={`text-2xl font-serif mb-3 ${textColors[colorKey]}`}>{tea.subtitle}</h4>
                    <p className={`text-lg ${textColors[colorKey]}`}>{tea.description}</p>
                </div>
            </div>
             <ChevronDown className="h-6 w-6 shrink-0 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180 absolute top-4 right-4" />
        </AccordionTrigger>
        <AccordionContent className="p-8 pt-0">
          {tea.canDrink !== undefined && (
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div className="bg-white/70 p-6 rounded-xl shadow-sm">
                <h4 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
                  <span className="text-2xl mr-2">✅</span> Pode tomar o chá?
                </h4>
                <p className="text-gray-700 text-sm mb-4">{tea.canDrink}</p>
                {tea.whoShouldNot && (
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h5 className="font-semibold text-red-800 mb-2">⚠️ Quem não deve tomar:</h5>
                    <ul className="text-red-700 text-sm space-y-1">
                      {tea.whoShouldNot.map((item, i) => <li key={i}>• {item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
              <div className="bg-white/70 p-6 rounded-xl shadow-sm">
                <h4 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
                  <span className="text-2xl mr-2">💡</span> Para que serve?
                </h4>
                <div className="space-y-3 text-sm">
                  {tea.benefits?.map((benefit, i) => (
                    <div key={i} className="flex items-start">
                      <span className="text-green-600 mr-2">{benefit.icon}</span>
                      <div>
                        <strong className={titleColors[colorKey]}>{benefit.title}:</strong>
                        <span className="text-gray-700"> {benefit.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tea.preparation && (
            <div className="bg-emerald-50/70 border-l-4 border-emerald-400 p-6 rounded-r-lg mb-6">
              <h4 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center">
                <span className="text-2xl mr-2">🍵</span> Como preparar?
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-semibold text-emerald-700 mb-3">Receita tradicional segura:</h5>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    {tea.preparation.steps.map((step, i) => (
                      <li key={i} className="flex items-center"><span className="mr-2">{step.icon}</span> {step.text}</li>
                    ))}
                  </ul>
                </div>
                {tea.preparation.tip && (
                  <div>
                    <div className="bg-yellow-50/70 p-4 rounded-lg border border-yellow-200">
                      <h6 className="font-semibold text-yellow-800 mb-2">{tea.preparation.tip.title}:</h6>
                      <p className="text-yellow-700 text-sm">{tea.preparation.tip.text}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {tea.criticalWarning && (
            <div className="bg-red-50/70 border-l-4 border-red-500 p-6 rounded-r-lg mb-6">
                <h4 className="text-xl font-semibold text-red-800 mb-4 flex items-center">
                    <span className="text-2xl mr-2">☠️</span> {tea.criticalWarning.title}
                </h4>
                <div className="space-y-3 text-sm text-red-700">
                    <p><strong>{tea.criticalWarning.reasonTitle}</strong></p>
                    <ul className="ml-4 space-y-1">
                        {tea.criticalWarning.reasons.map((reason, i) => <li key={i}>• {reason}</li>)}
                    </ul>
                </div>
            </div>
          )}

          {tea.careWarning && (
            <div className="bg-amber-50/70 border-l-4 border-amber-400 p-4 rounded-r-lg mt-4">
                <div className="flex items-start">
                    <div className="text-2xl mr-3">⚠️</div>
                    <div>
                        <h5 className="font-semibold text-amber-800 mb-1">{tea.careWarning.title}</h5>
                         <ul className="text-amber-700 text-sm space-y-1">
                           {tea.careWarning.points.map((point, i) => <li key={i}>• {point}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
           )}
        </AccordionContent>
    </AccordionItem>
  );
}

const teaDataForAI = teas.map(tea => ({
  key: tea.key,
  name: tea.title,
  description: tea.description,
  uses: tea.benefits?.map(b => `${b.title}: ${b.text}`).join('; ') || '',
}));

export default function ChasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTeas, setFilteredTeas] = useState(teas);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true);
    try {
      const result = await searchHerbsOrTeas({ query, data: teaDataForAI });
      const relevantTeas = teas.filter(tea => result.relevantKeys.includes(tea.key));
      setFilteredTeas(relevantTeas);
    } catch (error) {
      console.error("Error during AI search:", error);
      // Fallback to simple search on error
      const lowercasedFilter = query.toLowerCase();
      const filteredData = teas.filter((tea) => {
        const benefitsText = tea.benefits?.map(b => `${b.title} ${b.text}`).join(' ').toLowerCase() || '';
        return (
          tea.title.toLowerCase().includes(lowercasedFilter) ||
          tea.subtitle.toLowerCase().includes(lowercasedFilter) ||
          tea.description.toLowerCase().includes(lowercasedFilter) ||
          benefitsText.includes(lowercasedFilter)
        );
      });
      setFilteredTeas(filteredData);
    } finally {
      setIsSearching(false);
    }
  }, []);

  useEffect(() => {
    handleSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, handleSearch]);

  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/chas"/>
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="teas" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
                    🍵 Chás Medicinais Sagrados
                </h2>

                <div className="mb-8 max-w-lg mx-auto">
                    <div className="relative">
                        {isSearching ? (
                            <LoaderCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 animate-spin" />
                        ) : (
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        )}
                        <Input
                            type="text"
                            placeholder="Busque por chá, uso ou problema (ex: cólica, gripe...)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-full shadow-sm focus-visible:ring-orange-500"
                        />
                    </div>
                </div>
                
                <Accordion type="single" collapsible className="w-full space-y-4">
                    {filteredTeas.length > 0 ? (
                        filteredTeas.map((tea, index) => (
                           <React.Fragment key={tea.key}>
                                <TeaCard tea={tea} />
                                {(index + 1) % 5 === 0 && <AdBanner />}
                            </React.Fragment>
                        ))
                    ) : (
                       !isSearching && <p className="text-center text-gray-500 py-8">Nenhum chá encontrado para sua busca.</p>
                    )}
                </Accordion>
            </div>
        </section>
      </main>
    </>
  );
}

    

    

    
