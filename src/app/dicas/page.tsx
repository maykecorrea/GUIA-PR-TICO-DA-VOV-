import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';

export default function DicasPage() {
  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/dicas" />
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <section id="tips" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
                    💡 Dicas Importantes &amp; Cuidados Sagrados
                </h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xl font-semibold text-red-700 mb-4 flex items-center">
                            <span className="text-2xl mr-3">⚠️</span>
                            Precauções de Segurança
                        </h3>
                        <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
                            <ul className="space-y-2 text-red-800 text-sm">
                                <li>• Sempre teste em pequena área da pele primeiro</li>
                                <li>• Verifique alergias às plantas utilizadas</li>
                                <li>• Use equipamentos de proteção ao manusear</li>
                                <li>• Mantenha longe de crianças durante o preparo</li>
                                <li>• Nunca bata folha crua no sabonete - use apenas infusões coadas</li>
                                <li>• Respeite as contraindicações de cada planta</li>
                                <li>• Para chás: sempre começar com doses pequenas</li>
                                <li>• Consulte profissionais para problemas graves</li>
                            </ul>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-blue-700 mb-4 flex items-center">
                            <span className="text-2xl mr-3">📦</span>
                            Armazenamento e Conservação
                        </h3>
                        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                            <ul className="space-y-2 text-blue-800 text-sm">
                                <li>• Guarde em local seco e arejado</li>
                                <li>• Evite exposição direta ao sol</li>
                                <li>• Use sabonetes dentro de 6 meses</li>
                                <li>• Embale em papel ou tecido natural</li>
                                <li>• Álcool de cereais ajuda na conservação</li>
                                <li>• Plantas secas: recipientes herméticos</li>
                                <li>• Chás: prepare sempre frescos</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
                            <span className="text-2xl mr-3">✨</span>
                            Dicas da Vovó para o Sucesso
                        </h3>
                        <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                                <h4 className="font-semibold text-green-800 mb-2">Temperatura Ideal</h4>
                                <p className="text-green-700 text-sm">Mantenha a base derretida entre 60-70°C para preservar as propriedades das plantas.</p>
                            </div>
                            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                                <h4 className="font-semibold text-yellow-800 mb-2">Coleta Sagrada</h4>
                                <p className="text-yellow-700 text-sm">Colete pela manhã, após o orvalho secar, pedindo licença à planta e agradecendo sua medicina.</p>
                            </div>
                            <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                                <h4 className="font-semibold text-purple-800 mb-2">Intenção e Oração</h4>
                                <p className="text-purple-700 text-sm">Sempre prepare com intenção e amor, conectando-se com o espírito da planta.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </>
  );
}
