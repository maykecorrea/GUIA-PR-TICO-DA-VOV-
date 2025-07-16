"use client"
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Nav({ activePath }: { activePath?: string }) {
  const navItems = [
    { name: 'Introdução', href: '/' },
    { name: 'Plantas Medicinais', href: '/plantas' },
    { name: 'Receitas de Sabonetes', href: '/receitas' },
    { name: 'Chás Medicinais', href: '/chas' },
    { name: 'Dicas & Cuidados', href: '/dicas' },
  ];

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center items-center space-x-1 md:space-x-6 py-2 md:py-4 overflow-x-auto">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <button 
                className={cn(
                  "nav-btn px-3 md:px-4 py-2 rounded-lg text-sm md:text-base hover:bg-green-600 transition-colors whitespace-nowrap",
                  activePath === item.href ? "bg-green-600 text-white" : ""
                )}
              >
                {item.name}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
