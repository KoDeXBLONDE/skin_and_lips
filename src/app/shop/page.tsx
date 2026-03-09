"use client";

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { products, Product } from '../lib/products';
import { Button } from '@/components/ui/button';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Category = 'All' | 'Lips' | 'Body' | 'Packs';
type SortOrder = 'price-asc' | 'price-desc' | 'default';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const filteredProducts = products
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .sort((a, b) => {
      if (sortOrder === 'price-asc') return a.price - b.price;
      if (sortOrder === 'price-desc') return b.price - a.price;
      return 0;
    });

  const categories: Category[] = ['All', 'Lips', 'Body', 'Packs'];

  return (
    <main className="min-h-screen pt-32">
      <Header />
      
      <div className="container mx-auto px-6 pb-32">
        <header className="mb-20 text-center">
          <h1 className="text-5xl md:text-7xl font-headline gold-gradient uppercase mb-6">La Boutique</h1>
          <p className="skin-lips-serif text-foreground/60 max-w-xl mx-auto">
            Explorez notre sélection de soins d'exception infusés à l'or pur. Chaque produit est une pièce unique de notre collection.
          </p>
        </header>

        {/* Filtres */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 pb-8 border-b border-white/5">
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] skin-lips-heading px-6 py-2 rounded-full border transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-primary border-primary text-black' 
                    : 'bg-transparent border-white/10 text-foreground/60 hover:border-primary/50'
                }`}
              >
                {cat === 'All' ? 'TOUS' : cat === 'Lips' ? 'LÈVRES' : cat === 'Body' ? 'CORPS' : 'PACKS LUXE'}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-[10px] skin-lips-heading text-foreground/40 flex items-center">
              <SlidersHorizontal className="w-3 h-3 mr-2" /> TRIER PAR :
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-[10px] skin-lips-heading h-8 px-4 border border-white/10 hover:border-primary/50">
                  {sortOrder === 'default' ? 'RECOMMANDÉS' : sortOrder === 'price-asc' ? 'PRIX CROISSANT' : 'PRIX DÉCROISSANT'}
                  <ChevronDown className="w-3 h-3 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-black border-white/10">
                <DropdownMenuItem onClick={() => setSortOrder('default')} className="text-xs skin-lips-heading focus:bg-primary/20">RECOMMANDÉS</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('price-asc')} className="text-xs skin-lips-heading focus:bg-primary/20">PRIX CROISSANT</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('price-desc')} className="text-xs skin-lips-heading focus:bg-primary/20">PRIX DÉCROISSANT</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Grille */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="skin-lips-serif italic text-foreground/40">Aucun produit trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}