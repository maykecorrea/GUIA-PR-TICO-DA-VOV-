"use client";

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Heart, Home as HomeIcon, Sprout } from 'lucide-react';

function CrossIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-4 w-4">
      <path d="M12 2v20" />
      <path d="M2 12h20" />
      <path d="m5 5 2 2" />
      <path d="m17 5-2 2" />
      <path d="m5 19 2-2" />
      <path d="m17 19-2-2" />
    </svg>
  )
}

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


export function Header() {
  return (
    <header className="py-12 text-center" role="banner">
      <Link href="/" className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
        <div className="flex flex-col items-center gap-2 transition-transform duration-300 group-hover:scale-105">
          <div>
            <h1 className="font-headline text-5xl md:text-6xl text-primary tracking-wide">
              O Princípio das Folhas que Curam
            </h1>
            <p className="font-body text-xl md:text-2xl text-accent mt-2">
              Guia Prático da Vovó - Mulher Medicina
            </p>
          </div>
        </div>
      </Link>
      <div className="mt-6 text-lg text-purple-600 font-medium flex items-center justify-center gap-2">
         Com as bênçãos de Jurema Flecheira <JuremaIcon />
      </div>
      <div className="mt-6 flex justify-center items-center gap-4">
        <Badge variant="secondary" className="px-4 py-2 text-base font-medium rounded-full shadow-sm border border-primary/20 bg-green-100/50 text-primary">
          <Sprout className="mr-2 h-4 w-4" />
          Sabedoria Ancestral
        </Badge>
        <Badge variant="secondary" className="px-4 py-2 text-base font-medium rounded-full shadow-sm border border-primary/20 bg-green-100/50 text-primary">
          <HomeIcon className="mr-2 h-4 w-4" />
          Medicina Caseira
        </Badge>
        <Badge variant="secondary" className="px-4 py-2 text-base font-medium rounded-full shadow-sm border border-primary/20 bg-green-100/50 text-primary">
          <Heart className="mr-2 h-4 w-4" />
          Cura Natural
        </Badge>
      </div>
    </header>
  );
}
