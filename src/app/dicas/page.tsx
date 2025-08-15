
import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { ClientOnly } from '@/components/client-only';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Flame, HandHeart, Moon, Shield, Sprout, TestTube } from 'lucide-react';
import { AdBanner } from '@/components/ad-banner';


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
                    💡 Dicas Importantes & Cuidados Sagrados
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

            <AdBanner />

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
                                <p className="text-gray-600 text-sm">Em um recipiente de vidro ou plástico resistente, adicione a água e, aos poucos, a soda cáustrica. Misture com colher de plástico/silicone. A mistura vai esquentar! Deixe esfriar até 40–45°C.</p>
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
            
             <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 border-t-4 border-amber-700">
                <h2 className="text-3xl font-serif font-bold text-amber-800 mb-2 text-center flex items-center justify-center gap-3">
                    🌿 Cuidados Especiais: A Seiva da Bananeira
                </h2>
                <p className="text-center text-gray-600 mb-6 italic">Nome popular: Seiva, leite ou látex da bananeira | Nome científico: Musa spp.</p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2"><Sprout /> Propriedades Medicinais</h3>
                        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                           <ul className="space-y-2 text-green-800 text-sm">
                                <li>• <strong>Anti-inflamatória e Antisséptica</strong></li>
                                <li>• <strong>Cicatrizante e Hemostática</strong> (estanca sangramentos)</li>
                                <li>• <strong>Antivenenosa</strong> (uso popular em picadas)</li>
                                <li>• <strong>Calmante local</strong> para dores e irritações</li>
                            </ul>
                        </div>
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mt-4">
                            <div className="flex items-start">
                                <AlertTriangle className="h-6 w-6 mr-3 text-red-600 shrink-0 mt-1"/>
                                <div>
                                    <h3 className="font-bold text-red-800">Uso em Picadas de Cobra</h3>
                                    <p className="text-red-700 text-sm">Na medicina popular, a seiva é aplicada como primeiro socorro em picadas para neutralizar parcialmente o veneno. <strong>Este uso é complementar e NÃO substitui o atendimento médico emergencial e o soro antiofídico.</strong></p>
                                </div>
                            </div>
                        </div>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2"><HandHeart /> Outros Usos Tradicionais</h3>
                        <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                           <ul className="space-y-2 text-purple-800 text-sm list-disc list-inside">
                                <li><strong>Feridas e cortes:</strong> aplicar diretamente para acelerar a cicatrização.</li>
                                <li><strong>Verrugas e calos:</strong> uso tópico diário até desaparecerem.</li>
                                <li><strong>Inflamações de pele e furúnculos:</strong> usar em compressas.</li>
                                <li><strong>Gargarejos (com cuidado):</strong> seiva diluída em água para inflamações na garganta (consulte um profissional).</li>
                                <li><strong>Mistura com argila:</strong> potencializa a ação cicatrizante.</li>
                           </ul>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-8">
                     <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="text-xl font-semibold text-blue-700 mb-3 flex items-center gap-2">
                           <span className="text-2xl">🧪</span> Como Coletar e Usar
                        </h4>
                        <ul className="text-blue-800 text-sm space-y-2 ">
                           <li>• <strong>Coleta:</strong> Corte o caule ou um talo de folha e recolha a seiva que escorre. Use-a imediatamente, pois oxida rápido.</li>
                           <li>• <strong>Uso Tópico:</strong> Aplique com algodão ou gaze na área afetada, 2x ao dia.</li>
                           <li>• <strong>Compressa:</strong> Embeba uma gaze na seiva e aplique por 15-20 minutos.</li>
                        </ul>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                         <h4 className="text-xl font-semibold text-yellow-700 mb-3 flex items-center gap-2">
                           <span className="text-2xl">⚠️</span> Cuidados e Contraindicações
                        </h4>
                        <ul className="text-yellow-800 text-sm space-y-2 list-disc list-inside">
                            <li>Pode causar irritação em peles sensíveis. Faça um teste antes.</li>
                            <li>Não aplicar diretamente em mucosas (olhos, boca).</li>
                            <li>Evite o uso interno sem orientação profissional.</li>
                            <li>Gestantes e lactantes devem evitar.</li>
                            <li>Lembre-se: em caso de picada de cobra, procure um hospital imediatamente.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 border-t-4 border-red-800">
                <h2 className="text-3xl font-serif font-bold text-red-900 mb-2 text-center flex items-center justify-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>
                    Plantas com Potencial Antiofídico
                </h2>
                 <p className="text-center text-gray-600 mb-6 italic">Saberes Tradicionais sobre o Uso de Plantas em Acidentes com Animais Peçonhentos</p>

                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg max-w-4xl mx-auto mb-8">
                    <div className="flex items-start">
                        <AlertTriangle className="h-6 w-6 mr-3 text-red-600 shrink-0 mt-1"/>
                        <div>
                            <h3 className="font-bold text-red-800">ATENÇÃO GERAL</h3>
                             <p className="text-red-700 text-sm">Nenhuma planta neutraliza completamente o veneno de cobra. A ação antiofídica das plantas é coadjuvante: ajuda a reduzir o impacto do veneno e fortalece o corpo até o atendimento. <strong>Sempre procure um hospital imediatamente</strong> e, se possível, leve o animal (ou uma foto) para identificação. Jamais substitua o soro antiofídico por tratamentos alternativos.</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-3 flex items-center gap-2">
                           1. Samambaia Antiofídica (Phlebodium decumanum)
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">Também chamada de Samambaia Azul ou Samambaia-do-Mato, é muito usada na medicina popular amazônica, no Cerrado e em regiões do Nordeste.</p>
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-sm">
                           <p><strong>🧪 Propriedades:</strong> Antiofídica, anti-inflamatória, imunoestimulante, desintoxicante.</p>
                           <p className="mt-2"><strong>✅ Como é usada:</strong> Infusão das folhas secas (chá) ou decocção da raiz, tomada em pequenas doses após a picada, sempre como complemento ao atendimento médico.</p>
                           <p className="mt-2"><strong>⚠️ Observações:</strong> Só deve ser usada se houver certeza da identificação. Nunca substituir o soro. Não indicada para gestantes ou crianças.</p>
                        </div>
                    </div>

                     <div>
                        <h3 className="text-xl font-semibold text-red-700 mb-3 flex items-center gap-2">
                           2. Jarrinha ou Cipó-Timbó (Aristolochia spp.)
                        </h3>
                        <div className="bg-red-100 p-4 rounded-lg border border-red-300 text-sm">
                           <p className="text-red-800"><strong>⚠️ Muito perigosa se usada de forma errada!</strong> Apesar de muito usada como antiofídica, essa planta contém aristolactonas e ácido aristolóquico, substâncias com alto potencial tóxico e cancerígeno. Por isso, <strong>NÃO se recomenda o uso interno atualmente</strong>, mesmo que a tradição traga registros.</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-3 flex items-center gap-2">
                           3. Aroeira (Schinus terebinthifolius)
                        </h3>
                         <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-sm">
                            <p>Usada externamente e em banhos, e ocasionalmente em chás fracos. Possui propriedades anti-inflamatórias e pode ajudar no tratamento auxiliar de picadas leves, mas não é específica contra veneno de cobra.</p>
                        </div>
                    </div>
                </div>
                
                <div className="mt-8">
                    <h3 className="text-2xl font-semibold text-green-800 mb-4 text-center">Outras plantas com estudo ou uso tradicional (com cautela)</h3>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-green-800">Planta</TableHead>
                                <TableHead className="text-green-800">Nome Popular</TableHead>
                                <TableHead className="text-green-800">Uso Tradicional</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className="text-gray-700">
                            <TableRow>
                                <TableCell>Mastruz (Chenopodium ambrosioides)</TableCell>
                                <TableCell>Mastruz, erva-de-santa-maria</TableCell>
                                <TableCell>Em suco (pouquíssimo) como purificador do sangue, inclusive em casos de mordidas.</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Jucá (Libidibia ferrea)</TableCell>
                                <TableCell>Pau-ferro</TableCell>
                                <TableCell>Chá ou banho com casca, usado contra inflamações, inclusive de mordidas de animais.</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Sucupira (Pterodon emarginatus)</TableCell>
                                <TableCell>Sucupira-branca</TableCell>
                                <TableCell>Suco e chá da semente usados como antídoto natural e anti-inflamatório.</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </div>


             <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 border-t-4 border-red-700">
                <h2 className="text-3xl font-serif font-bold text-red-800 mb-2 text-center flex items-center justify-center gap-3">
                    <Flame className="h-8 w-8"/> Receita Ancestral – Pinga Flambada com Arruda
                </h2>
                <p className="text-center text-gray-600 mb-6 italic">Para limpezas uterinas profundas, emocionais e espirituais.</p>
                
                 <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg max-w-4xl mx-auto mb-8">
                    <div className="flex items-start">
                        <AlertTriangle className="h-6 w-6 mr-3 text-red-600 shrink-0 mt-1"/>
                        <div>
                            <h3 className="font-bold text-red-800">Uso Reservado e Advertências</h3>
                             <p className="text-red-700 text-sm">Esta é uma medicina de poder. Seu uso é reservado a mulheres maduras, em menopausa ou com histórico de traumas, perdas ou abortos. É **PROIBIDO** para gestantes ou tentantes, pois há risco de aborto. Não recomendado para mulheres com doenças hepáticas ou sensibilidade ao álcool. Use com discernimento, respeito e fé.</p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2"><Sprout /> Finalidade</h3>
                        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                           <ul className="space-y-2 text-green-800 text-sm">
                                <li>• Remover memórias dolorosas do útero</li>
                                <li>• Liberar traumas emocionais e energias estagnadas no ventre</li>
                                <li>• Curar o feminino ferido através do fogo e da planta sagrada</li>
                                <li>• Trabalhar a reconexão com o ventre como templo da alma</li>
                            </ul>
                        </div>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2"><HandHeart /> Para Quem é Indicado</h3>
                        <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
                           <ul className="space-y-2 text-purple-800 text-sm">
                                <li>• Mulheres em transição menopausal ou com amenorreia por trauma</li>
                                <li>• Mulheres com histórico de violência, abuso ou relações tóxicas</li>
                                <li>• Guardiãs do sagrado feminino que precisam purificar o ventre</li>
                                <li>• Mulheres que passaram por aborto espontâneo ou provocado</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-semibold text-red-800 mb-6 text-center flex items-center justify-center gap-3">
                        <Flame className="h-7 w-7"/> Preparo e Ritual
                    </h3>
                    <div className="max-w-3xl mx-auto space-y-6">
                        <div>
                             <h4 className="font-semibold text-gray-700 mb-3 text-lg">🌿 Ingredientes:</h4>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>1 copo pequeno de pinga artesanal ou cachaça de boa qualidade</li>
                                <li>1 ramo pequeno de arruda fresca</li>
                                <li>1 recipiente de metal, barro ou cerâmica (não inflamável)</li>
                                <li>1 fósforo de madeira ou vela para acendimento</li>
                            </ul>
                        </div>
                       
                        <div>
                            <h4 className="font-semibold text-gray-700 mb-3 text-lg">🔥 Passo a Passo:</h4>
                             <ol className="list-decimal list-inside space-y-3 text-gray-700">
                                <li>Coloque o ramo de arruda dentro do recipiente.</li>
                                <li>Despeje a pinga por cima da arruda, o suficiente para umedecer bem.</li>
                                <li>Com foco e presença, acenda cuidadosamente com fósforo. A chama será alta e rápida — observe com reverência enquanto queima.</li>
                                <li>Após a flambagem, apague o fogo com um prato ou sopro consciente.</li>
                                <li>Coe o líquido com atenção e recolha em um copinho.</li>
                                <li>Leve o copo às mãos e declare: <em className="text-purple-700 block my-2 text-center">“Que o fogo da Mãe queime toda dor escondida. Que este remédio limpe o que não serve mais. Eu consagro esta medicina à libertação do meu ventre.”</em></li>
                                <li>Tome <strong>uma única colher de sopa</strong>, de preferência em jejum ou antes de deitar.</li>
                            </ol>
                        </div>

                         <div>
                             <h4 className="font-semibold text-gray-700 mb-3 text-lg">🤍 Após o uso:</h4>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Deite-se em silêncio, coberta com um pano branco ou xale ritual.</li>
                                <li>Coloque as mãos sobre o útero e respire lentamente.</li>
                                <li>Permita-se suar, chorar, lembrar — o corpo sabe o que precisa eliminar.</li>
                                <li>Pode surgir leve cólica, calor, arrepios, sonhos vívidos — isso é normal.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 mt-8">
                     <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="text-xl font-semibold text-blue-700 mb-3 flex items-center gap-2">
                           <Moon className="h-6 w-6" /> Frequência de Uso
                        </h4>
                        <ul className="text-blue-800 text-sm space-y-2 list-disc list-inside">
                           <li>Fazer 1 vez por mês, de preferência na Lua Minguante.</li>
                           <li>Ideal após a menstruação (em mulheres que ainda menstruam).</li>
                           <li>Pode ser repetido por até 3 ciclos consecutivos, com pausa após.</li>
                        </ul>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                         <h4 className="text-xl font-semibold text-yellow-700 mb-3 flex items-center gap-2">
                           <span className="text-2xl">🧿</span> Sugestões Complementares
                        </h4>
                        <ul className="text-yellow-800 text-sm space-y-2 list-disc list-inside">
                            <li>Realizar um banho de assento com camomila, artemísia e sálvia.</li>
                            <li>Acender vela branca e usar defumação de arruda ou palo santo.</li>
                            <li>Meditar com a frase: <em className="italic">“Meu ventre é um templo sagrado. Eu liberto, eu curo, eu renasço.”</em></li>
                        </ul>
                    </div>
                </div>
                <div className="bg-gray-100 border-t-2 border-gray-300 p-4 rounded-b-lg mt-8 text-center">
                    <h4 className="font-semibold text-gray-700 flex items-center justify-center gap-2"><Shield className="h-5 w-5" /> Aviso de Consciência</h4>
                    <p className="text-gray-600 text-xs mt-2 max-w-2xl mx-auto">
                        Este remédio é um sacramento popular ancestral. Não substitui acompanhamento ginecológico ou terapêutico. Deve ser usado com discernimento, respeito e fé, honrando a linhagem de mulheres curandeiras e parteiras do passado.
                    </p>
                </div>
            </div>
        </section>
      </main>
    </>
  );
}
