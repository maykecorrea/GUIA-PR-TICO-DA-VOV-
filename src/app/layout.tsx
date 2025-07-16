import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import { cn } from '@/lib/utils';

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600']
});

const fontSerif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '600', '700']
});

export const metadata: Metadata = {
  title: 'O Princípio das Folhas que Curam',
  description: 'Guia Prático da Vovó - Mulher Medicina',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={cn("font-sans antialiased", fontSans.variable, fontSerif.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}