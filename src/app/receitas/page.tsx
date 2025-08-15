
"use client";

import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { recipes, Recipe } from '@/lib/recipes';
import { ClientOnly } from '@/components/client-only';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChevronDown } from 'lucide-react';
import { AdBanner } from '@/components/ad-banner';

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const cardColors: { [key: string]: string } = {
    'goiaba': 'bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200',
    'mamao': 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200',
    'alecrim': 'bg-gradient-to-r from-blue-50 to-sky-50 border-blue-200',
    'manjericao': 'bg-gradient-to-r from-purple-50 to-violet-50 border-purple-200',
    'hortela': 'bg-gradient-to-r from-cyan-50 to-sky-100 border-cyan-200',
    'babosa': 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-200',
    'cavalinha': 'bg-gradient-to-r from-stone-50 to-slate-100 border-stone-200',
    'cannabis': 'bg-gradient-to-r from-teal-50 to-green-100 border-teal-200',
    'amora': 'bg-gradient-to-r from-fuchsia-50 to-pink-100 border-fuchsia-200',
    'camomila': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'arruda': 'bg-gradient-to-r from-green-100 to-green-200 border-green-300',
    'boldo': 'bg-gradient-to-r from-green-100 to-lime-200 border-green-300',
    'guine': 'bg-gradient-to-r from-gray-800 to-gray-900 border-gray-700',
    'guaco': 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200',
    'siciliano': 'bg-gradient-to-r from-yellow-50 to-amber-100 border-yellow-200',
    'jabuticabeira': 'bg-gradient-to-r from-purple-50 to-violet-50 border-purple-200',
    'pitanga': 'bg-gradient-to-r from-red-50 to-orange-50 border-red-200',
    'maria': 'bg-gradient-to-r from-green-50 to-lime-50 border-green-200',
    'rosas': 'bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200',
    'artemisia': 'bg-gradient-to-r from-indigo-50 to-purple-100 border-indigo-200',
    'hibisco': 'bg-gradient-to-r from-rose-50 to-red-100 border-rose-200',
    'canela': 'bg-gradient-to-r from-amber-50 to-orange-100 border-amber-200',
    'cravo-da-india': 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200',
    'erva-doce': 'bg-gradient-to-r from-lime-50 to-green-100 border-lime-200',
    'copaiba': 'bg-gradient-to-r from-amber-100 to-yellow-200 border-amber-300',
    'anis-estrelado': 'bg-gradient-to-r from-indigo-50 to-violet-100 border-indigo-200',
    'mangueira': 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200',
    'louro': 'bg-gradient-to-r from-yellow-50 to-amber-50 border-amber-200',
    'oregano': 'bg-gradient-to-r from-amber-50 to-orange-100 border-amber-200',
    'gengibre': 'bg-gradient-to-r from-orange-50 to-amber-100 border-orange-200',
    'peixinho': 'bg-gradient-to-r from-gray-100 to-slate-200 border-gray-300',
  };

  const titleColors: { [key: string]: string } = {
    'goiaba': 'text-pink-800', 'mamao': 'text-orange-800', 'alecrim': 'text-blue-800',
    'manjericao': 'text-purple-800', 'hortela': 'text-cyan-800', 'babosa': 'text-green-800',
    'cavalinha': 'text-stone-800', 'cannabis': 'text-teal-800', 'amora': 'text-fuchsia-800',
    'camomila': 'text-yellow-800', 'arruda': 'text-green-900', 'boldo': 'text-green-900',
    'guine': 'text-green-100', 'guaco': 'text-emerald-800', 'siciliano': 'text-yellow-800',
    'jabuticabeira': 'text-purple-800', 'pitanga': 'text-red-800', 'maria': 'text-green-800',
    'rosas': 'text-rose-800', 'artemisia': 'text-indigo-800', 'hibisco': 'text-rose-800',
    'canela': 'text-amber-800', 'cravo-da-india': 'text-red-800', 'erva-doce': 'text-lime-800',
    'copaiba': 'text-amber-800', 'anis-estrelado': 'text-indigo-800', 'mangueira': 'text-yellow-800',
    'louro': 'text-amber-800', 'oregano': 'text-amber-800', 'gengibre': 'text-orange-800',
    'peixinho': 'text-gray-700',
  };

   const textColors: { [key: string]: string } = {
    'goiaba': 'text-pink-700', 'mamao': 'text-orange-700', 'alecrim': 'text-blue-700',
    'manjericao': 'text-purple-700', 'hortela': 'text-cyan-700', 'babosa': 'text-green-700',
    'cavalinha': 'text-stone-700', 'cannabis': 'text-teal-700', 'amora': 'text-fuchsia-700',
    'camomila': 'text-yellow-700', 'arruda': 'text-green-700', 'boldo': 'text-green-700',
    'guine': 'text-green-200', 'guaco': 'text-emerald-700', 'siciliano': 'text-yellow-700',
    'jabuticabeira': 'text-purple-700', 'pitanga': 'text-red-700', 'maria': 'text-green-700',
    'rosas': 'text-rose-700', 'artemisia': 'text-indigo-700', 'hibisco': 'text-rose-700',
    'canela': 'text-amber-700', 'cravo-da-india': 'text-red-700', 'erva-doce': 'text-lime-700',
    'copaiba': 'text-amber-700', 'anis-estrelado': 'text-indigo-700', 'mangueira': 'text-yellow-700',
    'louro': 'text-amber-700', 'oregano': 'text-amber-700', 'gengibre': 'text-orange-700',
    'peixinho': 'text-gray-600',
  };

   const stepColors: { [key: string]: string } = {
    'goiaba': 'bg-pink-500', 'mamao': 'bg-orange-500', 'alecrim': 'bg-blue-500',
    'manjericao': 'bg-purple-500', 'hortela': 'bg-cyan-500', 'babosa': 'bg-green-500',
    'cavalinha': 'bg-stone-500', 'cannabis': 'bg-teal-500', 'amora': 'bg-fuchsia-500',
    'camomila': 'bg-yellow-500', 'arruda': 'bg-green-800', 'boldo': 'bg-green-800',
    'guine': 'bg-green-600', 'guaco': 'bg-emerald-500', 'siciliano': 'bg-yellow-500',
    'jabuticabeira': 'bg-purple-500', 'pitanga': 'bg-red-500', 'maria': 'bg-green-500',
    'rosas': 'bg-rose-500', 'artemisia': 'bg-indigo-500', 'hibisco': 'bg-rose-500',
    'canela': 'bg-amber-500', 'cravo-da-india': 'bg-red-500', 'erva-doce': 'bg-lime-500',
    'copaiba': 'bg-amber-500', 'anis-estrelado': 'bg-indigo-500', 'mangueira': 'bg-yellow-500',
    'louro': 'bg-yellow-500', 'oregano': 'bg-amber-500', 'gengibre': 'bg-orange-500',
    'peixinho': 'bg-gray-500',
  };
  
  const colorKey = recipe.key;

  const cardTextColor = colorKey === 'guine' ? 'text-gray-300' : `text-lg ${textColors[colorKey]}`;
  const ingredientsBgColor = colorKey === 'guine' ? 'bg-gray-800/80' : 'bg-white/70';
  const stepsBgColor = colorKey === 'guine' ? 'bg-gray-800/80' : 'bg-white/70';
  const ingredientsTitleColor = colorKey === 'guine' ? 'text-green-200' : titleColors[colorKey];
  const ingredientItemTextColor = colorKey === 'guine' ? 'text-gray-200' : titleColors[colorKey];
  const stepTextColor = colorKey === 'guine' ? 'text-gray-300' : 'text-gray-700';


  return (
    <AccordionItem value={recipe.key} className={`border-b-0 rounded-2xl mb-4 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl ${cardColors[colorKey]}`}>
        <AccordionTrigger className="p-8 text-left hover:no-underline group relative">
            <div className="w-full">
                <div className="text-center">
                    <div className="text-5xl mb-4">🧼</div>
                    <h3 className={`text-3xl font-serif font-bold mb-2 ${titleColors[colorKey]}`}>{recipe.title}</h3>
                    <h4 className={`text-2xl font-serif mb-3 ${textColors[colorKey]}`}>{recipe.herb}</h4>
                    <p className={cardTextColor}>{recipe.description}</p>
                </div>
            </div>
            <ChevronDown className="h-6 w-6 shrink-0 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180 absolute top-4 right-4" />
        </AccordionTrigger>
        <AccordionContent className="p-8 pt-0">
            <div className="grid md:grid-cols-2 gap-8">
                <div className={`${ingredientsBgColor} p-6 rounded-xl shadow-sm`}>
                <h4 className={`text-xl font-semibold mb-4 ${ingredientsTitleColor}`}>Ingredientes</h4>
                <ul className="space-y-3">
                    {recipe.ingredients.map((item, index) => (
                    <li key={index} className="ingredient-item p-3 rounded-lg border hover:bg-green-50/10" style={{borderColor: recipe.color+'33'}}>
                        <strong className={ingredientItemTextColor}>{item.name}:</strong> <span className={colorKey === 'guine' ? 'text-gray-300' : 'text-gray-700'}>{item.amount}</span>
                    </li>
                    ))}
                </ul>
                </div>

                <div className={`${stepsBgColor} p-6 rounded-xl shadow-sm`}>
                {recipe.steps ? (
                    <>
                    <h4 className={`text-xl font-semibold mb-4 ${ingredientsTitleColor}`}>Modo de Preparo</h4>
                    <div className="space-y-4">
                        {recipe.steps.map((step, index) => (
                        <div key={index} className="flex items-start">
                            <div className={`text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-1 shrink-0 ${stepColors[colorKey]}`}>
                                {index + 1}
                            </div>
                            <p className={`${stepTextColor} text-sm`}>{step}</p>
                        </div>
                        ))}
                    </div>
                    </>
                ) : (
                    <>
                    <h4 className={`text-xl font-semibold mb-4 ${ingredientsTitleColor}`}>Indicações Especiais</h4>
                    <div className="space-y-3 text-sm text-gray-700">
                        {recipe.indications?.idealFor && (
                            <div className="bg-blue-50/80 p-3 rounded-lg">
                                <strong className="text-blue-800">Ideal para pessoas com:</strong>
                                <ul className="mt-2 ml-3 space-y-1 text-blue-700">
                                {recipe.indications.idealFor.map((item, i) => <li key={i}>• {item}</li>)}
                                </ul>
                            </div>
                        )}
                        {recipe.indications?.bestTime && (
                            <div className="bg-yellow-50/80 p-3 rounded-lg mt-3">
                                <strong className="text-yellow-800">Melhor horário:</strong>
                                <p className="text-yellow-700 mt-1">{recipe.indications.bestTime}</p>
                            </div>
                        )}
                    </div>
                    </>
                )}
                </div>
            </div>
            {recipe.warning && (
                <div className={`mt-6 ${colorKey === 'guine' ? 'bg-red-900/50 border-red-400' : 'bg-red-50 border-red-400'} border-l-4 p-4 rounded-r-lg`}>
                    <p className={`${colorKey === 'guine' ? 'text-red-200' : 'text-red-700'} text-sm`}>
                        <strong>⚠️ {recipe.warning}</strong>
                    </p>
                </div>
            )}
        </AccordionContent>
    </AccordionItem>
  );
}

export default function ReceitasPage() {
  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/receitas"/>
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="recipes" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
                    📖 Receitas de Sabonetes Funcionais
                </h2>
                
                 <Accordion type="single" collapsible className="w-full">
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.key} recipe={recipe} />
                    ))}
                </Accordion>
                <AdBanner />
            </div>
        </section>
      </main>
    </>
  );
}
