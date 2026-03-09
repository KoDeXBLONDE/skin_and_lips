
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-6 pt-40 pb-32 max-w-3xl">
        <h1 className="text-4xl font-headline mb-12 uppercase">Conditions Générales</h1>
        <div className="space-y-8 text-foreground/70 leading-relaxed">
          <p>
            L'utilisation du site SKIN & LiPS Cosmetics implique l'acceptation pleine et entière des présentes conditions générales de vente.
          </p>
          <h2 className="text-xl font-headline text-primary uppercase">Prix et Paiement</h2>
          <p>
            Tous nos prix sont indiqués en FCFA. Le paiement s'effectue soit par virement bancaire, soit à la livraison, après confirmation de la commande via notre canal WhatsApp officiel.
          </p>
          <h2 className="text-xl font-headline text-primary uppercase">Livraison</h2>
          <p>
            Nous livrons actuellement en Côte d'Ivoire. Les délais de livraison varient selon votre localisation (généralement entre 24h et 72h ouvrés).
          </p>
          <h2 className="text-xl font-headline text-primary uppercase">Retours</h2>
          <p>
            Pour des raisons d'hygiène évidentes liées à la nature de nos produits, les cosmétiques ouverts ne peuvent être ni repris ni échangés, sauf en cas de défaut de fabrication avéré.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
