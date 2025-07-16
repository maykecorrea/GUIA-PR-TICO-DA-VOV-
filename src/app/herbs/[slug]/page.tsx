import { herbs } from '@/lib/herbs';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Beaker, Droplets, Leaf, Sparkles, TreePine, Heart, BrainCircuit, HandHeart, Shield, TriangleAlert, Star, Wind } from 'lucide-react';
import { HerbDisclaimer } from '@/components/herb-disclaimer';
import React from 'react';
import { ClientOnly } from '@/components/client-only';
import { cn } from '@/lib/utils';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

function EyeIcon() {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
  );
}

function StarIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-yellow-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    )
}

function ShowerIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-primary"><path d="M16 4h-3a3 3 0 0 0-6 0H4v4.77a4 4 0 0 0 1.17 2.83l1.83 1.83a1 1 0 0 0 1.41 0l1.83-1.83A4 4 0 0 0 12 8.77V4Z"/><path d="M8 4v4"/><path d="M12 4v4"/><path d="m21 15-2.06-2.06a1 1 0 0 0-1.41 0L15.47 15"/><path d="m18 12 1 1"/><path d="m19.53 16.47-2.06-2.06a1 1 0 0 0-1.41 0L14 16.53"/><path d="m15 19 1 1"/><path d="m16.47 20.47-2.06-2.06a1 1 0 0 0-1.41 0L11 20.53"/><path d="m12 16 1 1"/><path d="m4 16 3 3h14"/></svg>
  );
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
    <div className={cn("min-h-screen", herb.bgColor)}>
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

        <div 
          className={cn("rounded-2xl p-8 lg:p-12 shadow-sm border border-black/10", herb.bgColor === 'bg-[#FDF6E3]' ? 'bg-[#FDF6E3]/80' : 'bg-white/70')}
          style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d8f3dc' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}
        >
            <article>
              <div className="text-center mb-12">
                  <Leaf className="h-12 w-12 mx-auto text-primary mb-2" />
                  <h1 className="font-headline text-4xl lg:text-5xl text-primary mb-1">{herb.name}</h1>
                  <p className="text-lg text-primary/80 italic mb-3">({herb.scientificName})</p>
                  <p className="text-muted-foreground text-lg">{herb.subtitle}</p>
              </div>
              
              <div className="mb-12">
                <ClientOnly>
                    <HerbDisclaimer herb={herb} />
                </ClientOnly>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                
                <Card className="bg-white/80 shadow-lg border-primary/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                            <Leaf className="h-6 w-6" />
                            Princípios Ativos
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-primary/90">
                        <ul className="space-y-3">
                            {herb.activePrinciples.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-primary mt-1.5">&#x25CF;</span>
                                    <span><span className="font-semibold">{item.name}:</span> {item.description}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-lg border-primary/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                            <Droplets className="h-6 w-6" />
                            Usos Terapêuticos
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-primary/90">
                        {herb.therapeuticUses.respiratory && (
                            <div>
                                <h3 className="font-semibold text-primary mb-2 flex items-center gap-2"><Wind size={16}/> Respiração e sinusite:</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {herb.therapeuticUses.respiratory.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </div>
                        )}
                        {herb.therapeuticUses.nervousSystem && (
                          <div className={cn(herb.therapeuticUses.respiratory && 'mt-4')}>
                              <h3 className="font-semibold text-primary mb-2">Sistema Nervoso:</h3>
                              <ul className="list-disc list-inside space-y-1">
                                  {herb.therapeuticUses.nervousSystem.map((item, index) => <li key={index}>{item}</li>)}
                              </ul>
                          </div>
                        )}
                        {herb.therapeuticUses.emotionalSystem && (
                          <div className="mt-4">
                              <h3 className="font-semibold text-primary mb-2">Sistema Emocional:</h3>
                              <ul className="list-disc list-inside space-y-1">
                                  {herb.therapeuticUses.emotionalSystem.map((item, index) => <li key={index}>{item}</li>)}
                              </ul>
                          </div>
                        )}
                        {herb.therapeuticUses.skin && (
                          <div className="mt-4">
                              <h3 className="font-semibold text-primary mb-2">Pele e Cabelo:</h3>
                              <ul className="list-disc list-inside space-y-1">
                                  {herb.therapeuticUses.skin.map((item, index) => <li key={index}>{item}</li>)}
                              </ul>
                          </div>
                        )}
                         {herb.therapeuticUses.gynecological && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-primary mb-2">Ginecológico:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.therapeuticUses.gynecological.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                         )}
                         {herb.therapeuticUses.hair && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-primary mb-2">Cabelos:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.therapeuticUses.hair.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                         )}
                         {herb.therapeuticUses.digestiveSystem && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-primary mb-2">Sistema Digestivo:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.therapeuticUses.digestiveSystem.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                         )}
                    </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-lg border-primary/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                            <EyeIcon />
                            Uso Espiritual
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-primary/90">
                        {herb.spiritualUses.clarityAndProtection && (
                           <div>
                                <h3 className="font-semibold text-primary mb-2">Planta de clareza e proteção:</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {herb.spiritualUses.clarityAndProtection.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </div>
                        )}
                        {herb.spiritualUses.associatedTo && (
                           <div className="mt-4">
                                <h3 className="font-semibold text-primary mb-2">Associada a:</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {herb.spiritualUses.associatedTo.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </div>
                        )}
                       {herb.spiritualUses.energeticCleansing && (
                       <div>
                            <h3 className="font-semibold text-primary mb-2">Purificação Profunda:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.energeticCleansing.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.psychicProtection && (
                       <div>
                            <h3 className="font-semibold text-primary mb-2">Proteção Psíquica:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.psychicProtection.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.emotionalHealing && (
                          <div className="mt-4">
                            <h3 className="font-semibold text-primary mb-2">Cura Emocional:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.emotionalHealing.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.solarPlant && (
                       <div className="mt-4">
                            <h3 className="font-semibold text-primary mb-2">Planta Solar:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {herb.spiritualUses.solarPlant.map((item, index) => <li key={index}>{item}</li>)}
                            </ul>
                        </div>
                        )}
                        {herb.spiritualUses.archetypes && (
                           <div className="mt-4">
                                <h3 className="font-semibold text-primary mb-2">Arquétipos:</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {herb.spiritualUses.archetypes.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </div>
                        )}
                    </CardContent>
                </Card>
              </div>

              {herb.ritual && (
                <Card className="bg-white/80 shadow-lg border-primary/10 mb-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                      <ShowerIcon />
                      {herb.ritual.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-primary/90">
                    <p>{herb.ritual.description}</p>
                  </CardContent>
                </Card>
              )}

              {herb.pregnancyWarning && (
                <Alert variant="destructive" className="bg-yellow-50 border-yellow-200 text-yellow-900">
                    <TriangleAlert className="h-5 w-5 !text-yellow-700" />
                    <AlertTitle className="font-headline text-xl text-yellow-700">Cuidado na Gravidez</AlertTitle>
                    <AlertDescription className="mt-2">
                        {herb.pregnancyWarning}
                    </AlertDescription>
                </Alert>
              )}
            </article>
        </div>
      </main>
    </div>
  );
}
