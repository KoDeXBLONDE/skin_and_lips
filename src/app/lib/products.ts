
export interface Product {
  id: string;
  name: string;
  desc: string;
  fullDesc: string;
  price: number;
  color: string;
  category: 'Lips' | 'Body' | 'Packs';
  image: string;
  benefits: string[];
  ingredients: string;
  usage: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Gloss Transparent Or 24K',
    desc: 'L\'éclat pur de l\'or sur vos lèvres.',
    fullDesc: 'Un gloss révolutionnaire infusé de véritables paillettes d\'or 24 carats. Sa formule non collante hydrate intensément tout en offrant un fini miroir luxueux.',
    price: 4000,
    color: 'bg-[#FFD700]',
    category: 'Lips',
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=800',
    benefits: ['Hydratation longue durée', 'Fini ultra-brillant', 'Pépites d\'or véritables'],
    ingredients: 'Huile de ricin bio, Vitamine E, Or 24K pur, Arôme naturel de vanille.',
    usage: 'Appliquer directement sur les lèvres ou par-dessus votre rouge à lèvres préféré pour un éclat supplémentaire.'
  },
  {
    id: '2',
    name: 'Huile de Corps Éclatante',
    desc: 'Nourrit intensément et illumine la peau.',
    fullDesc: 'Une huile sèche soyeuse qui pénètre instantanément pour nourrir la peau en profondeur. Les micro-particules d\'or laissent un voile scintillant élégant.',
    price: 8000,
    color: 'bg-[#B8860B]',
    category: 'Body',
    image: 'https://images.unsplash.com/photo-1590439472343-693475d41432?auto=format&fit=crop&q=80&w=800',
    benefits: ['Absorption rapide', 'Parfum divin', 'Éclat doré immédiat'],
    ingredients: 'Huile d\'argan, Huile de jojoba, Squalane végétal, Particules minérales d\'or.',
    usage: 'Masser sur une peau propre et sèche, idéalement après la douche, pour une peau satinée.'
  },
  {
    id: '3',
    name: 'Pack Essentiel SKIN & LiPS',
    desc: 'Le duo parfait pour commencer votre rituel.',
    fullDesc: 'Ce coffret contient notre Gloss Transparent iconique et une version voyage de l\'Huile de Corps. Le cadeau idéal pour découvrir l\'univers SKIN & LiPS.',
    price: 10000,
    color: 'bg-[#1a1a1a]',
    category: 'Packs',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800',
    benefits: ['Format idéal pour le voyage', 'Coffret luxe inclus', 'Économie de 20%'],
    ingredients: 'Contient les ingrédients du Gloss 24K et de l\'Huile Corps Éclatante.',
    usage: 'Utiliser quotidiennement pour maintenir une peau et des lèvres parfaitement nourries.'
  },
  {
    id: '4',
    name: 'Pack Élégance Nocturne',
    desc: 'Rituel complet de soin et de brillance.',
    fullDesc: 'Une sélection premium incluant le Gloss Or, l\'Huile de Corps grand format et une bougie parfumée exclusive SKIN & LiPS.',
    price: 20000,
    color: 'bg-[#2a2a2a]',
    category: 'Packs',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800',
    benefits: ['Expérience sensorielle complète', 'Édition limitée', 'Bougie parfumée artisanale'],
    ingredients: 'Ingrédients premium certifiés bio et or pur.',
    usage: 'Le rituel parfait pour vos soirées de gala ou vos moments de détente luxueuse.'
  },
  {
    id: '5',
    name: 'Pack Signature SKIN & LiPS',
    desc: 'L\'intégralité de la collection dans un écrin.',
    fullDesc: 'Le nec plus ultra du luxe cosmétique. Tous les produits SKIN & LiPS présentés dans un coffret en velours noir et détails dorés.',
    price: 35000,
    color: 'bg-[#000000]',
    category: 'Packs',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfad450216?auto=format&fit=crop&q=80&w=800',
    benefits: ['Collection complète', 'Coffret collector numéroté', 'Accès prioritaire aux nouveautés'],
    ingredients: 'Toutes nos formules exclusives réunies.',
    usage: 'Découvrez l\'art du soin SKIN & LiPS dans sa forme la plus pure.'
  }
];
