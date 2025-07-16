import { getSafetyDisclaimer } from '@/ai/flows/safety-disclaimer';
import { herbs } from '@/lib/herbs';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, ArrowLeft, Leaf, Beaker, BookOpen, Droplets, ListOrdered } from 'lucide-react';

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

  const disclaimerResult = await getSafetyDisclaimer({
    herbName: herb.name,
    herbProperties: herb.properties,
    activePrinciples: herb.activePrinciples,
    traditionalUses: herb.traditionalUses,
  });

  return (
    <div className="animate-fade-in bg-background">
      <main className="container mx-auto px-4 py-8 lg:py-12 font-body">
        <div className="mb-8">
          <Link href="/#plantas" className="inline-flex items-center gap-2 text-primary hover:underline transition-all hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
            <ArrowLeft size={16} />
            Voltar para a Biblioteca
          </Link>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-sm border border-black/5">
            <article>
              <div className="grid md:grid-cols-5 gap-8 lg:gap-12 mb-12">
                <div className="md:col-span-2 relative aspect-1 w-full rounded-lg overflow-hidden shadow-lg self-start">
                  <Image 
                    src={herb.image.url} 
                    alt={herb.name} 
                    fill 
                    data-ai-hint={herb.image.aiHint}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                </div>
                <div className="md:col-span-3">
                  <h1 className="font-headline text-4xl lg:text-5xl text-primary mb-2">{herb.name}</h1>
                  <p className="text-xl text-muted-foreground italic mb-6">{herb.scientificName}</p>
                  <p className="text-lg leading-relaxed mb-6">{herb.description}</p>
                  
                  <Accordion type="single" collapsible className="w-full" defaultValue="properties">
                    <AccordionItem value="properties">
                      <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline"><Leaf className="mr-2 h-5 w-5" /> Propriedades Medicinais</AccordionTrigger>
                      <AccordionContent className="text-base">{herb.properties}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="principles">
                      <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline"><Beaker className="mr-2 h-5 w-5" /> Princípios Ativos</AccordionTrigger>
                      <AccordionContent className="text-base">{herb.activePrinciples}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="uses">
                      <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline"><BookOpen className="mr-2 h-5 w-5" /> Usos Tradicionais</AccordionTrigger>
                      <AccordionContent className="text-base">{herb.traditionalUses}</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>

              <section className="mb-12" aria-labelledby="safety-warning-title">
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle id="safety-warning-title" className="font-headline text-xl">Aviso de Segurança Importante</AlertTitle>
                  <AlertDescription className="mt-2 text-base">
                    {disclaimerResult.safetyDisclaimer}
                  </AlertDescription>
                </Alert>
              </section>
              
              <section aria-labelledby="recipe-title">
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                  <CardHeader>
                    <CardTitle id="recipe-title" className="font-headline text-3xl text-primary">{herb.recipe.title}</CardTitle>
                    <CardDescription className="text-base">{herb.recipe.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-headline text-xl text-primary mb-3 flex items-center"><Droplets className="mr-2 h-5 w-5" />Ingredientes</h3>
                      <ul className="list-disc list-inside space-y-2 text-base">
                        {herb.recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-headline text-xl text-primary mb-3 flex items-center"><ListOrdered className="mr-2 h-5 w-5" />Passo a Passo</h3>
                      <ol className="list-decimal list-inside space-y-3 text-base">
                        {herb.recipe.steps.map((item, index) => <li key={index}>{item}</li>)}
                      </ol>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </article>
        </div>
      </main>
    </div>
  );
}
