"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/app/lib/products';
import { useCart } from './CartProvider';
import { Button } from './ui/button';
import { ShoppingCart } from 'lucide-react';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="group relative animate-fade-in opacity-0">
      <Link href={`/product/${product.id}`} className="block overflow-hidden rounded-sm aspect-[4/5] relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
        
        {/* Bouton d'ajout rapide */}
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