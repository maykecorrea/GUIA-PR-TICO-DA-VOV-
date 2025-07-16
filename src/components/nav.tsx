"use client"
import Link from 'next/link';

export function Nav() {
  const navItems = [
    { name: 'Introdução', href: '#introducao' },
    { name: 'Plantas Medicinais', href: '/#plantas' },
    { name: 'Receitas de Sabonetes', href: '/#plantas' },
    { name: 'Chás Medicinais', href: '#' },
    { name: 'Dicas & Cuidados', href: '#' },
  ];

  return (
    <nav className="bg-primary shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-center items-center py-3">
        <ul className="flex items-center space-x-6">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-white">
                  {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
