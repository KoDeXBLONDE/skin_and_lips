
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-6 pt-40 pb-32 max-w-3xl">
        <h1 className="text-4xl font-headline mb-12 uppercase">Confidentialité</h1>
        <div className="space-y-8 text-foreground/70 leading-relaxed">
          <p>
            Chez SKIN & LiPS, nous accordons une importance primordiale à la protection de vos données personnelles. Cette politique de confidentialité détaille la manière dont nous collectons et utilisons vos informations.
          </p>
          <h2 className="text-xl font-headline text-primary uppercase">Collecte des données</h2>
          <p>
            Nous collectons uniquement les informations nécessaires au traitement de vos commandes et à l'amélioration de votre expérience utilisateur. Cela inclut votre nom, adresse email, et ville de livraison.
          </p>
          <h2 className="text-xl font-headline text-primary uppercase">Utilisation des informations</h2>
          <p>
            Vos données ne sont jamais vendues à des tiers. Elles sont utilisées exclusivement pour vous fournir nos services et communiquer avec vous concernant votre commande via WhatsApp ou email.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
