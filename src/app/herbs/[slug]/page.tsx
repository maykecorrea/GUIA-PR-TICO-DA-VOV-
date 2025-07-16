import { herbs } from '@/lib/herbs';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Beaker, Droplets, Leaf, Sparkles, TreePine } from 'lucide-react';
import { HerbDisclaimer } from '@/components/herb-disclaimer';
import React from 'react';
import { ClientOnly } from '@/components/client-only';

function EyeIcon() {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-[#A67B5B]"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
  );
}

function StarIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-yellow-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    )
}

export async function generateStaticParams() {
  return herbs.map((herb) => ({
    slug: herb.slug,
  }));
}

export default async function HerbPage({ params }: { params: { slug: string } }) {
  const herb = herbs.find((h) => h.slug === params.slug);

  if (!herb) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
       <header className="py-6">
        <div className="container mx-auto text-center">
            <h1 className="font-headline text-4xl text-primary flex items-center justify-center gap-3">
                <TreePine className="h-8 w-8" /> Plantas Medicinais Sagradas
            </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-12 font-body">
         <div className="mb-8">
          <Link href="/plantas" className="inline-flex items-center gap-2 text-primary hover:underline transition-all hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
            <ArrowLeft size={16} />
            Voltar para a Biblioteca
          </Link>
        </div>

        <div className="bg-[#FDF6E3] rounded-2xl p-8 lg:p-12 shadow-sm border border-[#EADDCA]">
            <article>
              <div className="text-center mb-12">
                  <Leaf className="h-12 w-12 mx-auto text-primary mb-2" />
                  <h1 className="font-headline text-4xl lg:text-5xl text-[#A67B5B] mb-1">{herb.name}</h1>
                  <p className="text-lg text-[#A67B5B]/80 italic mb-3">({herb.scientificName})</p>
                  <p className="text-muted-foreground text-lg">{herb.subtitle}</p>
              </div>
              
              <div className="mb-12">
                <ClientOnly>
                    <HerbDisclaimer herb={herb} />
                </ClientOnly>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                
                <Card className="bg-white/80 shadow-lg border-[#EADDCA]">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-[#A67B5B]">
                            <Beaker className="h-6 w-6" />
                            Princípios Ativos
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-[#A67B5B]/90">
                        <ul className="space-y-3">
                            {herb.activePrinciples.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-[#A67B5B] mt-1.5">&#x25CF;</span>
                                    <span><span className="font-semibold">{item.name}:</span> {item.description}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-lg border-[#EADDCA]">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-[#A67B5B]">
                            <Droplets className="h-6 w-6" />
                            Usos Terapêuticos
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-[#A67B5B]/90">
                         {herb.therapeuticUses.nervousSystem && herb.therapeuticUses.nervousSystem.length > 0 && (
                          <div>
                              <h3 className="font-semibold text-[#A67B5B] mb-2">Sistema Nervoso:</h3>
                              <ul className="list-disc list-inside space-y-1">
                                  {herb.therapeuticUses.nervousSystem.map((item, index) => <li key={index}>{item}</li>)}
                              </ul>
                          </div>
                        )}
                        {herb.therapeuticUses.skin && herb.therapeuticUses.skin.length > 0 && (
                          <div className={herb.therapeuticUses.nervousSystem ? 'mt-4' : ''}>
                              <h3 className="font-semibold text-[#A67B5B] mb-2">Pele e Cabelo:</h3>
                              <ul className="list-disc list-inside space-y-1">
                                  {herb.therapeuticUses.skin.map((item, index) => <li key={index}>{item}</li>)}
                              </ul>
                          </div>
                        )}
                         {herb.therapeuticUses.gynecological && herb.therapeuticUses.gynecological.length > 0 && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-[#A67B5B] mb-2">Ginecológico:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.therapeuticUses.gynecological.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                         )}
                         {herb.therapeuticUses.hair && herb.therapeuticUses.hair.length > 0 && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-[#A67B5B] mb-2">Cabelos:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.therapeuticUses.hair.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                         )}
                    </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-lg border-[#EADDCA]">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-[#A67B5B]">
                            <EyeIcon />
                            Uso Espiritual
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-[#A67B5B]/90">
                       {herb.spiritualUses.energeticCleansing && herb.spiritualUses.energeticCleansing.length > 0 && (
                       <div>
                            <h3 className="font-semibold text-[#A67B5B] mb-2">Purificação Profunda:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.energeticCleansing.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.solarPlant && herb.spiritualUses.solarPlant.length > 0 && (
                       <div>
                            <h3 className="font-semibold text-[#A67B5B] mb-2">Planta Solar:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.solarPlant.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.archetypes && herb.spiritualUses.archetypes.length > 0 && (
                           <div className="mt-4">
                                <h3 className="font-semibold text-[#A67B5B] mb-2">Arquétipos:</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {herb.spiritualUses.archetypes.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </div>
                        )}
                    </CardContent>
                </Card>

              </div>

              {herb.ritual && (
                <Card className="bg-yellow-50 border-yellow-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 font-headline text-2xl text-yellow-700">
                      <StarIcon />
                      {herb.ritual.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-yellow-900/80">
                    <p>{herb.ritual.description}</p>
                  </CardContent>
                </Card>
              )}
            </article>
        </div>
      </main>
    </div>
  );
}
