
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/app/lib/products';
import { useCart } from './CartProvider';
import { Button } from './ui/button';
import { ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="group relative animate-fade-in opacity-0">
      {/* 3. Conteneur Image avec fond coloré et mode de fusion */}
      <Link href={`/product/${product.id}`} className={cn(
        "block overflow-hidden rounded-sm aspect-[3/4] relative group-hover:shadow-[0_0_40px_rgba(230,179,37,0.15)] transition-all duration-700",
        product.color // Utilisation de la couleur du produit en fond
      )}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover opacity-80 mix-blend-lighten transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Overlay noir progressif au survol */}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-700" />
        
        {/* Bouton d'ajout rapide (visible au survol) */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
          <Button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 font-headline text-xs h-12 rounded-none"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            AJOUTER AU PANIER
          </Button>
        </div>
      </Link>

      <div className="mt-6 text-center">
        <h3 className="text-xs skin-lips-heading text-foreground mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="skin-lips-serif text-sm text-foreground/60 mb-3">{product.desc}</p>
        <span className="font-headline text-sm tracking-widest text-primary">
          {isMounted ? product.price.toLocaleString() : product.price} FCFA
        </span>
      </div>
    </div>
  );
}
