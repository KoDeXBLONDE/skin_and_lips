
import type {Metadata} from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'SKIN & LiPS | Huiles Précieuses Infusées à l\'Or',
  description: 'Découvrez SKIN & LiPS, l\'excellence des soins pour les lèvres et le corps à l\'or pur.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Syncopate:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-x-hidden">
        <CartProvider>
          <div className="film-grain" />
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
