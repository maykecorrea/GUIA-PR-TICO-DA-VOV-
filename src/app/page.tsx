import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { Sprout } from 'lucide-react';
import { ClientOnly } from '@/components/client-only';
import { AdBanner } from '@/components/ad-banner';

export default function Home() {
  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/" />
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="intro" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.05'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}>
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-6 text-center flex items-center justify-center gap-3">
                    <Sprout className="h-8 w-8 text-green-600"/> Bem-vindos ao Mundo da Medicina das Plantas
                </h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4">A Sabedoria da Vovó</h3>
                        <p className="text-gray-700 mb-4">
                            Este guia reúne conhecimentos ancestrais sobre plantas medicinais e sua aplicação em sabonetes funcionais e chás curativos. 
                            Cada planta carrega em si não apenas princípios ativos terapêuticos, mas também uma energia espiritual única.
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start">
                                <span className="text-green-600 mr-3 text-lg font-bold">✓</span>
                                <span>Conhecimento tradicional validado</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-600 mr-3 text-lg font-bold">✓</span>
                                <span>Receitas práticas e seguras</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-600 mr-3 text-lg font-bold">✓</span>
                                <span>Aspectos terapêuticos e espirituais</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-green-600 mr-3 text-lg font-bold">✓</span>
                                <span>Cuidados e contraindicações</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-semibold text-purple-700 mb-4">Bênçãos de Jurema Flecheira</h3>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                            <p className="text-purple-800 text-sm italic mb-3">
                                "Que cada folha seja medicina, que cada banho seja cura, 
                                que cada sabonete carregue a força da natureza e a proteção dos ancestrais."
                            </p>
                            <div className="text-center">
                                <span className="text-2xl">🏹</span>
                                <p className="text-purple-600 text-xs mt-2">Jurema Flecheira - Guardiã das Plantas Sagradas</p>
                            </div>
                        </div>
                        
                        <div className="mt-6">
                            <h4 className="text-lg font-semibold text-green-700 mb-3">Materiais Básicos</h4>
                            <div className="bg-green-50 p-4 rounded-lg">
                                <ul className="space-y-2 text-gray-700 text-sm">
                                    <li>• Base de sabão glicerinado vegetal</li>
                                    <li>• Plantas medicinais frescas ou secas</li>
                                    <li>• Álcool de cereais (conservante)</li>
                                    <li>• Óleos essenciais (potencializadores)</li>
                                    <li>• Formas de silicone</li>
                                    <li>• Panela para banho-maria</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <AdBanner />
        </section>
      </main>
    </>
  );
}
