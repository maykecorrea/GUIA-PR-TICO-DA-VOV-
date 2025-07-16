import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, TriangleAlert, Sparkles, Archive, Leaf } from 'lucide-react';

export default function DicasPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Nav />
      <main className="container mx-auto px-4 py-12">
        <div 
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-sm border border-black/5"
          style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d8f3dc' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}
        >
          <header className="text-center mb-12">
            <h1 className="font-headline text-4xl text-primary flex items-center justify-center gap-3">
              <Lightbulb className="h-8 w-8" />
              Dicas Importantes & Cuidados Sagrados
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <Card className="bg-red-50 border-red-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-headline text-2xl text-red-700">
                    <TriangleAlert className="h-6 w-6" />
                    Precauções de Segurança
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside text-red-900/80">
                    <li>Sempre teste em pequena área da pele primeiro</li>
                    <li>Verifique alergias às plantas utilizadas</li>
                    <li>Use equipamentos de proteção ao manusear</li>
                    <li>Mantenha longe de crianças durante o preparo</li>
                    <li>Nunca bata folha crua no sabonete - use apenas infusões coadas</li>
                    <li>Respeite as contraindicações de cada planta</li>
                    <li>Para chás: sempre começar com doses pequenas</li>
                    <li>Consulte profissionais para problemas graves</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-headline text-2xl text-blue-700">
                    <Archive className="h-6 w-6" />
                    Armazenamento e Conservação
                  </CardTitle>
                </CardHeader>
                <CardContent>
                   <ul className="space-y-2 list-disc list-inside text-blue-900/80">
                    <li>Guarde em local seco e arejado</li>
                    <li>Evite exposição direta ao sol</li>
                    <li>Use sabonetes dentro de 6 meses</li>
                    <li>Embale em papel ou tecido natural</li>
                    <li>Álcool de cereais ajuda na conservação</li>
                    <li>Plantas secas: recipientes herméticos</li>
                    <li>Chás: prepare sempre frescos</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
               <h2 className="font-headline text-3xl text-primary flex items-center gap-3">
                  <Sparkles className="h-7 w-7 text-yellow-500" />
                  Dicas da Vovó para o Sucesso
               </h2>

              <Card className="bg-green-50 border-green-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-green-700">
                    Temperatura Ideal
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-green-900/80">
                  <p>Mantenha a base derretida entre 60-70°C para preservar as propriedades das plantas.</p>
                </CardContent>
              </Card>

              <Card className="bg-yellow-50 border-yellow-200 shadow-sm">
                 <CardHeader>
                  <CardTitle className="font-headline text-xl text-yellow-700">
                    Coleta Sagrada
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-yellow-900/80">
                  <p>Colete pela manhã, após o orvalho secar, pedindo licença à planta e agradecendo sua medicina.</p>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200 shadow-sm">
                 <CardHeader>
                  <CardTitle className="font-headline text-xl text-purple-700">
                    Intenção e Oração
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-purple-900/80">
                  <p>Sempre prepare com intenção e amor, conectando-se com o espírito da planta.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
