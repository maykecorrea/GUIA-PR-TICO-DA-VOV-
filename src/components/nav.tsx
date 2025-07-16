"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Nav() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Introdução', href: '#introducao' },
    { name: 'Plantas Medicinais', href: '/#plantas' },
    { name: 'Receitas de Sabonetes', href: '/#plantas' },
    { name: 'Chás Medicinais', href: '#' },
    { name: 'Dicas & Cuidados', href: '#' },
  ];

  // A simple way to determine active link for anchor tags on the same page.
  // This is a basic implementation. For more complex routing, a more robust solution would be needed.
  const isActive = (href: string) => {
    if (href.startsWith('/#') && pathname === '/') {
        // This is a rough check for home page anchor links.
        // It's hard to tell which section is active without scroll listeners.
        // We'll highlight the first one by default on the home page.
        return href === '#introducao';
    }
    return pathname === href;
  };

  return (
    <nav className="bg-primary shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-center items-center py-3">
        <ul className="flex items-center space-x-6">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${isActive(item.href) ? 'bg-primary-foreground/20 text-white' : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-white'}`}>
                  {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}