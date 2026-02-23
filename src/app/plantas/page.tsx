
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from '@/components/header';
import { Nav } from '@/components/nav';
import { herbs, Herb } from '@/lib/herbs';
import { Leaf, Droplets, Wind, BrainCircuit, Shield, HandHeart, Bone, HeartPulse, ShieldCheck, Footprints, Droplet, Sprout, Milestone, Dna, TestTube2, Gem, Thermometer, Moon, Search, LoaderCircle } from 'lucide-react';
import { ClientOnly } from '@/components/client-only';
import { Input } from '@/components/ui/input';
import { searchHerbsOrTeas } from '@/ai/flows/search-flow';
import { useDebounce } from '@/hooks/use-debounce';
import { AdBanner } from '@/components/ad-banner';

function MouthIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline w-4 h-4 mr-1">
      <path d="M7 12c0-2.2 1.8-4 4-4h2c2.2 0 4 1.8 4 4v2c0 1.1-.9 2-2 2h-4a2 2 0 0 1-2-2v-2z" />
      <path d="M17 16s-2-3-5-3-5 3-5 3" />
    </svg>
  );
}

function EyeIcon() {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-2xl mr-2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10 7Z"/><circle cx="12" cy="12" r="3"/></svg>
  );
}

function JuremaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-5 w-5 -rotate-45">
      <path d="M12 2v8" /><path d="M12 14v8" /><path d="M16 6l-8 8" /><path d="M8 6l8 8" /><path d="M3 12h3" /><path d="M18 12h3" /><path d="M6 16L4 14" /><path d="M18 16l2-2" /><path d="M6 8l-2 2" /><path d="M18 8l2 2" />
    </svg>
  );
}


function PlantCard({ herb }: { herb: Herb }) {
    const cardColors: { [key: string]: string } = {
        'goiaba': 'bg-gradient-to-br from-pink-50 to-rose-100 border-pink-200',
        'mamao': 'bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200',
        'alecrim': 'bg-gradient-to-br from-blue-50 to-sky-100 border-blue-200',
        'manjericao': 'bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200',
        'hortela': 'bg-gradient-to-br from-cyan-50 to-sky-100 border-cyan-200',
        'pinha': 'bg-gradient-to-br from-gray-50 to-slate-100 border-gray-200',
        'babosa': 'bg-gradient-to-br from-green-100 to-emerald-200 border-green-300',
        'cavalinha': 'bg-gradient-to-br from-stone-100 to-slate-200 border-stone-300',
        'cannabis': 'bg-gradient-to-br from-teal-50 to-green-100 border-teal-200',
        'amora': 'bg-gradient-to-br from-fuchsia-50 to-pink-100 border-fuchsia-200',
        'camomila': 'bg-gradient-to-br from-yellow-50 to-amber-100 border-yellow-200',
        'aranto': 'bg-gradient-to-br from-slate-100 to-gray-200 border-slate-300',
        'cravo-da-india': 'bg-gradient-to-br from-red-50 to-rose-100 border-red-200',
        'arruda': 'bg-gradient-to-br from-green-100 to-green-200 border-green-300',
        'doce': 'bg-gradient-to-br from-lime-50 to-green-100 border-lime-200',
        'melissa': 'bg-gradient-to-br from-emerald-50 to-teal-100 border-emerald-200',
        'boldo': 'bg-gradient-to-br from-green-100 to-lime-200 border-green-300',
        'guine': 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700',
        'guaco': 'bg-gradient-to-br from-emerald-50 to-teal-100 border-emerald-200',
        'siciliano': 'bg-gradient-to-br from-yellow-50 to-amber-100 border-yellow-200',
        'jabuticabeira': 'bg-gradient-to-br from-purple-100 to-purple-200 border-purple-300',
        'pitanga': 'bg-gradient-to-br from-red-50 to-orange-100 border-red-200',
        'maria': 'bg-gradient-to-br from-green-100 to-lime-100 border-green-200',
        'rosas': 'bg-gradient-to-br from-rose-50 to-pink-100 border-rose-200',
        'artemisia': 'bg-gradient-to-br from-indigo-100 to-purple-200 border-indigo-300',
        'hibisco': 'bg-gradient-to-br from-rose-100 to-red-200 border-rose-300',
        'canela': 'bg-gradient-to-br from-amber-100 to-orange-200 border-amber-300',
        'copaiba': 'bg-gradient-to-br from-amber-100 to-yellow-200 border-amber-300',
        'anis-estrelado': 'bg-gradient-to-br from-indigo-50 to-violet-100 border-indigo-200',
        'mangueira': 'bg-gradient-to-br from-yellow-50 to-orange-100 border-yellow-200',
        'louro': 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-300',
        'oregano': 'bg-gradient-to-br from-amber-100 to-orange-200 border-amber-300',
        'gengibre': 'bg-gradient-to-br from-orange-100 to-amber-200 border-orange-300',
        'peixinho': 'bg-gradient-to-br from-gray-100 to-slate-200 border-gray-300',
        'pretinha': 'bg-gradient-to-br from-slate-800 to-gray-900 border-slate-700',
    };
    const titleColors: { [key: string]: string } = {
        'goiaba': 'text-pink-800', 'mamao': 'text-orange-800', 'alecrim': 'text-blue-800',
        'manjericao': 'text-purple-800', 'hortela': 'text-cyan-800', 'pinha': 'text-gray-800',
        'babosa': 'text-green-800', 'cavalinha': 'text-stone-800', 'cannabis': 'text-teal-800',
        'amora': 'text-fuchsia-800', 'camomila': 'text-yellow-800', 'aranto': 'text-slate-800',
        'cravo-da-india': 'text-red-800', 'arruda': 'text-green-900', 'doce': 'text-lime-800',
        'melissa': 'text-emerald-800', 'boldo': 'text-green-900', 'guine': 'text-green-100',
        'guaco': 'text-emerald-800', 'siciliano': 'text-yellow-800',
        'jabuticabeira': 'text-purple-900',
        'pitanga': 'text-red-800',
        'maria': 'text-green-900',
        'rosas': 'text-rose-800',
        'artemisia': 'text-indigo-900',
        'hibisco': 'text-rose-800',
        'canela': 'text-amber-900',
        'copaiba': 'text-amber-900',
        'anis-estrelado': 'text-indigo-800',
        'mangueira': 'text-yellow-800',
        'louro': 'text-green-900',
        'oregano': 'text-amber-900',
        'gengibre': 'text-orange-900',
        'peixinho': 'text-gray-700',
        'pretinha': 'text-gray-200',
    };
    const subtitleColors: { [key: string]: string } = {
        'goiaba': 'text-pink-600', 'mamao': 'text-orange-600', 'alecrim': 'text-blue-600',
        'manjericao': 'text-purple-600', 'hortela': 'text-cyan-600', 'pinha': 'text-gray-600',
        'babosa': 'text-green-600', 'cavalinha': 'text-stone-600', 'cannabis': 'text-teal-600',
        'amora': 'text-fuchsia-600', 'camomila': 'text-yellow-600', 'aranto': 'text-slate-600',
        'cravo-da-india': 'text-red-600', 'arruda': 'text-green-700', 'doce': 'text-lime-600',
        'melissa': 'text-emerald-600', 'boldo': 'text-green-700', 'guine': 'text-green-300',
        'guaco': 'text-emerald-600', 'siciliano': 'text-yellow-600',
        'jabuticabeira': 'text-purple-700',
        'pitanga': 'text-red-600',
        'maria': 'text-green-700',
        'rosas': 'text-rose-600',
        'artemisia': 'text-indigo-700',
        'hibisco': 'text-rose-600',
        'canela': 'text-amber-700',
        'copaiba': 'text-amber-700',
        'anis-estrelado': 'text-indigo-600',
        'mangueira': 'text-yellow-600',
        'louro': 'text-green-700',
        'oregano': 'text-amber-700',
        'gengibre': 'text-orange-700',
        'peixinho': 'text-gray-500',
        'pretinha': 'text-gray-400',
    };

    const colorKey = herb.slug.split('-').pop() || 'goiaba';

    const cardTextColor = colorKey === 'guine' || colorKey === 'pretinha' ? 'text-gray-300' : 'text-gray-700';

    return (
        <div id={herb.slug} className={`plant-card p-8 rounded-2xl border-2 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${cardColors[colorKey]}`} style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.03'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}>
            <div className="text-center mb-6">
                <div className="text-6xl mb-4">{herb.icon}</div>
                <h3 className={`text-3xl font-serif font-bold mb-2 ${titleColors[colorKey]}`}>{herb.name}</h3>
                <p className={`text-lg italic ${subtitleColors[colorKey]}`}>({herb.scientificName})</p>
                <p className={`${cardTextColor} mt-3`}>{herb.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white/90 p-5 rounded-xl shadow-sm">
                    <h4 className={`text-lg font-semibold mb-3 flex items-center ${titleColors[colorKey]}`}>
                       <Sprout className="w-6 h-6 mr-2" /> Princípios Ativos
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                        {herb.activePrinciples.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <span className={`w-2 h-2 rounded-full mr-2 mt-2`} style={{backgroundColor: herb.color}}></span>
                                <div><strong>{item.name}:</strong> {item.description}</div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white/90 p-5 rounded-xl shadow-sm">
                    <h4 className={`text-lg font-semibold mb-3 flex items-center ${titleColors[colorKey]}`}>
                        <Droplets className="w-6 h-6 mr-2" /> Usos Terapêuticos
                    </h4>
                    <div className="space-y-3 text-sm text-gray-700">
                        {herb.therapeuticUses.gynecological && <div><strong className={titleColors[colorKey]}><HandHeart className="inline w-4 h-4 mr-1"/>Ginecológico:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.gynecological.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.skin && <div><strong className={titleColors[colorKey]}><ShieldCheck className="inline w-4 h-4 mr-1"/>Pele:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.skin.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.hair && <div><strong className={titleColors[colorKey]}><Leaf className="inline w-4 h-4 mr-1"/>Cabelos:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.hair.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.nervousSystem && <div><strong className={titleColors[colorKey]}><BrainCircuit className="inline w-4 h-4 mr-1"/>Sistema Nervoso:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.nervousSystem.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.emotionalSystem && <div><strong className={titleColors[colorKey]}><HandHeart className="inline w-4 h-4 mr-1"/>Sistema Emocional:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.emotionalSystem.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.digestiveSystem && <div><strong className={titleColors[colorKey]}><Droplet className="inline w-4 h-4 mr-1"/>Sistema Digestivo:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.digestiveSystem.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.respiratory && <div><strong className={titleColors[colorKey]}><Wind className="inline w-4 h-4 mr-1"/>Respiratório:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.respiratory.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.visionAndDreams && <div><strong className={titleColors[colorKey]}><Moon className="inline w-4 h-4 mr-1"/>Visão e Sonhos:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.visionAndDreams.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.urinarySystem && <div><strong className={titleColors[colorKey]}><Droplet className="inline w-4 h-4 mr-1"/>Sistema Urinário:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.urinarySystem.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.bonesAndNails && <div><strong className={titleColors[colorKey]}><Bone className="inline w-4 h-4 mr-1"/>Ossos, Unhas e Cabelos:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.bonesAndNails.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.circulatorySystem && <div><strong className={titleColors[colorKey]}><HeartPulse className="inline w-4 h-4 mr-1"/>Sistema Circulatório:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.circulatorySystem.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.musculoskeletal && <div><strong className={titleColors[colorKey]}><HeartPulse className="inline w-4 h-4 mr-1"/>Músculo-esquelético:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.musculoskeletal.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.cellularAction && <div><strong className={titleColors[colorKey]}><TestTube2 className="inline w-4 h-4 mr-1"/>Ação Celular:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.cellularAction.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.oralHealth && <div><strong className={titleColors[colorKey]}><MouthIcon />Saúde Bucal:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.oralHealth.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.thermoregulator && <div><strong className={titleColors[colorKey]}><Thermometer className="inline w-4 h-4 mr-1"/>Termorregulador:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.thermoregulator.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.antimicrobial && <div><strong className={titleColors[colorKey]}><Shield className="inline w-4 h-4 mr-1"/>Antimicrobiano:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.antimicrobial.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.relaxing && <div><strong className={titleColors[colorKey]}><HandHeart className="inline w-4 h-4 mr-1"/>Relaxante:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.relaxing.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.general && <div><strong className={titleColors[colorKey]}><Shield className="inline w-4 h-4 mr-1"/>Geral:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.general.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.therapeuticUses.cardiovascular && <div><strong className={titleColors[colorKey]}><HeartPulse className="inline w-4 h-4 mr-1"/>Cardiovascular:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.therapeuticUses.cardiovascular.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}

                    </div>
                </div>
                <div className="bg-white/90 p-5 rounded-xl shadow-sm">
                     <h4 className={`text-lg font-semibold mb-3 flex items-center ${titleColors[colorKey]}`}>
                        <EyeIcon /> Uso Espiritual
                    </h4>
                    <div className="space-y-2 text-sm text-gray-700">
                        {herb.spiritualUses.energeticCleansing && <div><strong className={titleColors[colorKey]}><Wind className="inline w-4 h-4 mr-1"/>Limpeza Energética:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.energeticCleansing.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.psychicProtection && <div><strong className={titleColors[colorKey]}><Shield className="inline w-4 h-4 mr-1"/>Proteção Psíquica:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.psychicProtection.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.emotionalHealing && <div><strong className={titleColors[colorKey]}><HandHeart className="inline w-4 h-4 mr-1"/>Cura Emocional:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.emotionalHealing.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.clarityAndProtection && <div><strong className={titleColors[colorKey]}><Milestone className="inline w-4 h-4 mr-1"/>Clareza e Proteção:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.clarityAndProtection.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.solarPlant && <div><strong className={titleColors[colorKey]}><HandHeart className="inline w-4 h-4 mr-1"/>Planta Solar:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.solarPlant.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.associatedTo && <div><strong className={titleColors[colorKey]}><Footprints className="inline w-4 h-4 mr-1"/>Associada a:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.associatedTo.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.archetypes && <div><strong className={titleColors[colorKey]}><JuremaIcon />Arquétipos:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.archetypes.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.innerWatersCleansing && <div><strong className={titleColors[colorKey]}><Wind className="inline w-4 h-4 mr-1"/>Limpeza das Águas Internas:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.innerWatersCleansing.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.meditation && <div><strong className={titleColors[colorKey]}><Dna className="inline w-4 h-4 mr-1"/>Meditação e Consciência:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.meditation.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.cellularPurification && <div><strong className={titleColors[colorKey]}><Wind className="inline w-4 h-4 mr-1"/>Purificação Celular:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.cellularPurification.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.personalPower && <div><strong className={titleColors[colorKey]}><Gem className="inline w-4 h-4 mr-1"/>Poder Pessoal:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.personalPower.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                        {herb.spiritualUses.purificationAndProtection && <div><strong className={titleColors[colorKey]}><Shield className="inline w-4 h-4 mr-1"/>Purificação e Proteção:</strong><ul className="mt-1 ml-3 space-y-1 list-disc list-inside">{herb.spiritualUses.purificationAndProtection.map((i,idx) => <li key={idx}>{i}</li>)}</ul></div>}
                    </div>
                </div>
            </div>

            {herb.extraInfo && (
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-4">
                    <div className="flex items-start">
                        <div className="text-2xl mr-3">💡</div>
                        <div>
                            <h5 className="font-semibold text-blue-800 mb-1">{herb.extraInfo.title}</h5>
                            <p className="text-blue-700 text-sm">{herb.extraInfo.description}</p>
                        </div>
                    </div>
                </div>
            )}

            {herb.ritual && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg mb-4">
                    <div className="flex items-start">
                        <div className="text-2xl mr-3">🌞</div>
                        <div>
                            <h5 className="font-semibold text-yellow-800 mb-1">{herb.ritual.title}</h5>
                            <p className="text-yellow-700 text-sm">{herb.ritual.description}</p>
                        </div>
                    </div>
                </div>
            )}
            
            {herb.pregnancyWarning && (
                <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg mt-4">
                    <div className="flex items-start">
                        <div className="text-2xl mr-3">⚠️</div>
                        <div>
                            <h5 className="font-semibold text-amber-800 mb-1">Cuidado na Gravidez</h5>
                            <p className="text-amber-700 text-sm">{herb.pregnancyWarning}</p>
                        </div>
                    </div>
                </div>
            )}

            {herb.specialWarning && (
                 <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                    <div className="flex items-start">
                        <div className="text-2xl mr-3">⚠️</div>
                        <div>
                            <h5 className="font-semibold text-red-800 mb-1">Atenção Especial</h5>
                            <p className="text-red-700 text-sm">{herb.specialWarning}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const herbDataForAI = herbs.map(herb => ({
    key: herb.slug,
    name: herb.name,
    description: herb.subtitle,
    uses: Object.values(herb.therapeuticUses).flat().join('; ') + ' ' + Object.values(herb.spiritualUses).flat().join('; ')
}));


export default function PlantasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredHerbs, setFilteredHerbs] = useState(herbs.sort((a, b) => a.id - b.id));
  const [isSearching, setIsSearching] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true);
    try {
        const result = await searchHerbsOrTeas({ query, data: herbDataForAI });
        const relevantHerbs = herbs.filter(herb => result.relevantKeys.includes(herb.slug));
        setFilteredHerbs(relevantHerbs.sort((a, b) => a.id - b.id));
    } catch (error) {
        console.error("Error during AI search:", error);
        // Fallback to simple text search
        const lowercasedFilter = query.toLowerCase();
        const filteredData = herbs.filter((herb) => {
            const therapeuticUses = Object.values(herb.therapeuticUses).flat().join(' ').toLowerCase();
            const spiritualUses = Object.values(herb.spiritualUses).flat().join(' ').toLowerCase();
            return (
                herb.name.toLowerCase().includes(lowercasedFilter) ||
                herb.subtitle.toLowerCase().includes(lowercasedFilter) ||
                herb.scientificName.toLowerCase().includes(lowercasedFilter) ||
                therapeuticUses.includes(lowercasedFilter) ||
                spiritualUses.includes(lowercasedFilter)
            );
        });
        setFilteredHerbs(filteredData.sort((a, b) => a.id - b.id));
    } finally {
        setIsSearching(false);
    }
  }, []);

  useEffect(() => {
    handleSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, handleSearch]);

  return (
    <>
      <ClientOnly>
        <Header />
        <Nav activePath="/plantas"/>
      </ClientOnly>
      <main className="max-w-6xl mx-auto px-6 py-8">
         <section id="plants" className="section-content active">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
                    🌳 Plantas Medicinais Sagradas
                </h2>
                <div className="mb-8 max-w-lg mx-auto">
                    <div className="relative">
                        {isSearching ? (
                            <LoaderCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 animate-spin" />
                        ) : (
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        )}
                        <Input
                            type="text"
                            placeholder="Busque por nome, uso ou problema (ex: ansiedade, pele...)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-full shadow-sm focus-visible:ring-orange-500"
                        />
                    </div>
                </div>
                
                <div className="space-y-8">
                    {filteredHerbs.length > 0 ? (
                        filteredHerbs.map((herb, index) => (
                           <React.Fragment key={herb.id}>
                                <PlantCard herb={herb} />
                                {(index + 1) % 5 === 0 && <AdBanner />}
                            </React.Fragment>
                        ))
                    ) : (
                        !isSearching && <p className="text-center text-gray-500 py-8">Nenhuma planta encontrada para sua busca.</p>
                    )}
                </div>
            </div>
        </section>
      </main>
    </>
  );
}

    

    
