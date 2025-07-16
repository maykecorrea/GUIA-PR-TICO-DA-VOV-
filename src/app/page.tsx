import { Header } from '@/components/header';
import { Check, Heart, Sprout } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { herbs } from '@/lib/herbs';

function JuremaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-5 w-5 -rotate-45">
      <path d="M12 2v8" />
      <path d="M12 14v8" />
      <path d="M16 6l-8 8" />
      <path d="M8 6l8 8" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
      <path d="M6 16L4 14" />
      <path d="M18 16l2-2" />
      <path d="M6 8l-2 2" />
      <path d="M18 8l2 2" />
    </svg>
  );
}

function Nav() {
  const navItems = [
    { name: 'Introdução', href: '#introducao' },
    { name: 'Plantas Medicinais', href: '/#plantas' },
    { name: 'Receitas de Sabonetes', href: '/#plantas' },
    { name: 'Chás Medicinais', href: '#' },
    { name: 'Dicas & Cuidados', href: '#' },
  ];

  return (
    <nav className="bg-primary shadow-md">
      <div className="container mx-auto flex justify-center items-center py-3">
        <ul className="flex items-center space-x-6">
          {navItems.map((item, index) => (
            <li key={item.name}>
              <Link href={item.href} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${index === 0 ? 'bg-primary-foreground/20 text-white' : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-white'}`}>
                  {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Nav />
      <main className="container mx-auto px-4 py-12" id="introducao">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-sm border border-black/5"
             style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d8f3dc' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}>

            <h2 className="font-headline text-4xl text-primary mb-8 flex items-center gap-3"><Sprout className="h-8 w-8"/>Bem-vindos ao Mundo da Medicina das Plantas</h2>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <h3 className="font-headline text-2xl text-accent mb-4">A Sabedoria da Vovó</h3>
                <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
                  <p>Este guia reúne conhecimentos ancestrais sobre plantas medicinais e sua aplicação em sabonetes funcionais e chás curativos. Cada planta carrega em si não apenas princípios ativos terapêuticos, mas também uma energia espiritual única.</p>
                  <ul className="space-y-3 pt-4">
                    <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" /> Conhecimento tradicional validado</li>
                    <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" /> Receitas práticas e seguras</li>
                    <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" /> Aspectos terapêuticos e espirituais</li>
                    <li className="flex items-center gap-3"><Check className="h-6 w-6 text-primary" /> Cuidados e contraindicações</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="font-headline text-2xl text-purple-600 mb-4">Bênçãos de Jurema Flecheira</h3>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-center italic space-y-4 text-purple-800/90 relative shadow-sm">
                     <JuremaIcon />
                    <p>&quot;Que cada folha seja medicina, que cada banho seja cura, que cada sabonete carregue a força da natureza e a proteção dos ancestrais.&quot;</p>
                    <p className="font-sans text-sm not-italic font-medium">Jurema Flecheira - Guardiã das Plantas Sagradas</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-2xl text-accent mb-4">Materiais Básicos</h3>
                  <ul className="list-disc list-inside space-y-2 text-lg text-foreground/80">
                    <li>Base de sabão glicerinado vegetal</li>
                    <li>Plantas medicinais frescas ou secas</li>
                    <li>Óleos essenciais e vegetais</li>
                    <li>Utensílios de cozinha dedicados</li>
                  </ul>
                </div>
              </div>
            </div>
        </div>

        <section id="plantas" className="py-20">
            <h2 className="font-headline text-4xl text-primary mb-12 text-center">Nossa Biblioteca de Plantas</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {herbs.map((herb) => (
                <Link href={`/herbs/${herb.slug}`} key={herb.id} className="group block" aria-label={`Ver detalhes de ${herb.name}`}>
                  <div className="h-full overflow-hidden rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 border-transparent hover:border-primary/30 bg-card">
                    <div className="relative aspect-[4/3] w-full">
                      <img
                        src={herb.image.url}
                        alt={herb.name}
                        data-ai-hint={herb.image.aiHint}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-headline text-2xl text-primary group-hover:text-accent transition-colors">{herb.name}</h3>
                      <p className="font-body text-sm text-muted-foreground italic">{herb.scientificName}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
        </section>

      </main>
    </div>
  );
}
