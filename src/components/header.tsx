"use client";

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Leaf, Home as HomeIcon, Heart } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white shadow-lg border-b-4 border-green-600" role="banner">
        <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="text-center">
                <Link href="/" className="group">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">🌿</div>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-3 group-hover:text-green-600 transition-colors">
                        O Princípio das Folhas que Curam
                    </h1>
                </Link>
                <p className="text-xl text-green-600 font-medium mb-2">
                    Guia Prático da Vovó - Mulher Medicina
                </p>
                <p className="text-lg text-purple-600 italic">
                    Com as bênçãos de Jurema Flecheira 🏹
                </p>
                <div className="mt-6 flex justify-center flex-wrap gap-4 text-sm text-green-700">
                    <span className="bg-green-100 px-3 py-1 rounded-full flex items-center gap-2"><Leaf size={14}/> Sabedoria Ancestral</span>
                    <span className="bg-green-100 px-3 py-1 rounded-full flex items-center gap-2"><HomeIcon size={14}/> Medicina Caseira</span>
                    <span className="bg-green-100 px-3 py-1 rounded-full flex items-center gap-2"><Heart size={14}/> Cura Natural</span>
                </div>
            </div>
        </div>
    </header>
  );
}
