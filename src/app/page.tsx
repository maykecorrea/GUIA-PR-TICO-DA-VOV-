import { herbs } from '@/lib/herbs';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Header } from '@/components/header';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-4 pb-12">
        <Header />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {herbs.map((herb) => (
            <Link href={`/herbs/${herb.slug}`} key={herb.id} className="group block" aria-label={`Ver detalhes de ${herb.name}`}>
              <Card className="h-full overflow-hidden rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 border-transparent hover:border-primary/50 bg-card">
                <CardHeader className="p-0">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={herb.image.url}
                      alt={herb.name}
                      fill
                      data-ai-hint={herb.image.aiHint}
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <h2 className="font-headline text-2xl text-primary group-hover:text-accent transition-colors">{herb.name}</h2>
                  <p className="font-body text-sm text-muted-foreground italic">{herb.scientificName}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
