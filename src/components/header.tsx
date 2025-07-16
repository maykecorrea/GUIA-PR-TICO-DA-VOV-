"use client";

import { Logo } from '@/components/icons';
import Link from 'next/link';

export function Header() {
  return (
    <header className="py-12 text-center" role="banner">
      <Link href="/" className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
        <div className="flex flex-col items-center gap-4 transition-transform duration-300 group-hover:scale-105">
          <Logo className="h-20 w-20 text-primary" />
          <div>
            <h1 className="font-headline text-4xl md:text-5xl text-primary tracking-wide">
              Guia Prático da Vovó
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground mt-1">
              Mulher Medicina
            </p>
          </div>
        </div>
      </Link>
    </header>
  );
}
