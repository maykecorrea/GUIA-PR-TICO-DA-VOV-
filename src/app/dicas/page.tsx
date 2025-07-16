import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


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

            <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-6 text-center">
                    🧼✨ Como Fazer Sua Própria Base de Sabonete Artesanal (Vegetal)
                </h2>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center">
                            <span className="text-2xl mr-3">🧪</span>
                            Ingredientes Básicos (Receita Simples e Segura)
                        </h3>
                        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                             <p className="text-green-800 text-sm mb-3 font-semibold">Para cerca de 1kg de base:</p>
                            <ul className="space-y-2 text-green-800 text-sm">
                                <li>• <strong>300 ml</strong> de óleo de coco (ou 200 ml de coco + 100 ml de azeite)</li>
                                <li>• <strong>100 ml</strong> de óleo de rícino (mamona)</li>
                                <li>• <strong>134 g</strong> de soda cáustica 99% pura (sólida, escamas)</li>
                                <li>• <strong>300 ml</strong> de água destilada ou mineral fria</li>
                                <li>• <strong>(Opcional) 10 g</strong> de manteiga vegetal (karité, cacau)</li>
                            </ul>
                        </div>
                         <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg mt-4">
                            <p className="text-sm text-yellow-800">
                                <strong>Atenção:</strong> A soda cáustica é indispensável na saboaria! Ela desaparece na reação química e não fica no produto final, mas seu manuseio exige cuidado.
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-red-700 mb-4 flex items-center">
                            <span className="text-2xl mr-3">⚠️</span>
                            Segurança em Primeiro Lugar!
                        </h3>
                        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                            <ul className="space-y-2 text-red-800 text-sm">
                                <li>• Use <strong>luvas, óculos de proteção e máscara</strong>.</li>
                                <li>• Trabalhe em ambiente <strong>ventilado</strong>.</li>
                                <li>• Sempre adicione a <strong>soda na água</strong> (nunca o contrário!).</li>
                                <li>• <strong>Não use</strong> utensílios de alumínio.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-semibold text-green-800 mb-6 text-center flex items-center justify-center gap-3">
                        <span className="text-3xl">🔥</span> Passo a Passo — Base de Sabonete Natural
                    </h3>
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">1</div>
                            <div>
                                <h4 className="font-semibold text-green-700">Mistura da Soda (com cuidado)</h4>
                                <p className="text-gray-600 text-sm">Em um recipiente de vidro ou plástico resistente, adicione a água e, aos poucos, a soda cáustica. Misture com colher de plástico/silicone. A mistura vai esquentar! Deixe esfriar até 40–45°C.</p>
                            </div>
                        </div>
                         <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">2</div>
                            <div>
                                <h4 className="font-semibold text-green-700">Preparar os Óleos</h4>
                                <p className="text-gray-600 text-sm">Aqueça os óleos e manteigas vegetais juntos até estarem líquidos e mornos (40–45°C também).</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">3</div>
                            <div>
                                <h4 className="font-semibold text-green-700">Saponificação</h4>
                                <p className="text-gray-600 text-sm">Quando ambas as misturas estiverem com temperaturas próximas, misture os dois e use um mixer de mão para bater até virar um creme grosso (ponto de “trace”).</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">4</div>
                            <div>
                                <h4 className="font-semibold text-green-700">(Opcional) Adicionar Ativos</h4>
                                <p className="text-gray-600 text-sm">Agora você pode colocar argilas, infusões de ervas (frias), óleos essenciais, mel, própolis, etc.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">5</div>
                            <div>
                                <h4 className="font-semibold text-green-700">Colocar em Moldes</h4>
                                <p className="text-gray-600 text-sm">Despeje em moldes de silicone, cubra com filme plástico ou pano e deixe descansar por 24h a 48h.</p>
                            </div>
                        </div>
                         <div className="flex items-start">
                            <div className="text-white text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center mr-4 mt-1 shrink-0 bg-green-600">6</div>
                            <div>
                                <h4 className="font-semibold text-green-700">Cura</h4>
                                <p className="text-gray-600 text-sm">Desenforme e deixe curar por 30 dias em local seco e arejado. Isso neutraliza a soda cáustica e forma a espuma perfeita.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-8">
                     <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <h4 className="text-xl font-semibold text-purple-700 mb-3 flex items-center gap-2">
                           <span className="text-2xl">🧿</span> Dica Xamânica
                        </h4>
                        <p className="text-purple-800 text-sm italic">
                            "Na hora de bater o sabonete, você pode entoar mentalmente ou em voz baixa: 'Que esta base receba luz, que cure, que purifique. Que cada banho seja um retorno à essência.'"
                        </p>
                    </div>

                    <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                         <h4 className="text-xl font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                           <span className="text-2xl">✅</span> Benefícios de Fazer Sua Base
                        </h4>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="text-emerald-800">Aspecto</TableHead>
                                    <TableHead className="text-emerald-800">Benefício</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="text-emerald-700 text-sm">
                                <TableRow>
                                    <TableCell>🌱 Ingredientes puros</TableCell>
                                    <TableCell>Sem corantes, lauril, ou conservantes nocivos.</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>🧼 Espuma suave</TableCell>
                                    <TableCell>Ideal para pele sensível e rituais sagrados.</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>💖 Carrega sua energia</TableCell>
                                    <TableCell>Banhos com sua vibração curadora.</TableCell>
                                </TableRow>
                                 <TableRow>
                                    <TableCell>🌿 Ervas vivas</TableCell>
                                    <TableCell>Você pode usar infusões frescas com segurança.</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </div>

            </div>
        </section>
      </main>
    </>
  );
}
