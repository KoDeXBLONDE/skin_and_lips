"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCart } from '@/components/CartProvider';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32">
        <h1 className="text-4xl md:text-6xl font-headline uppercase mb-16 text-center">Votre Panier</h1>

        {cartCount > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Liste */}
            <div className="lg:col-span-2 space-y-8">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 border-b border-white/5 group">
                  <div className="flex items-center mb-6 sm:mb-0">
                    <div className="relative w-24 h-32 rounded-sm overflow-hidden border border-white/5">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="ml-6">
                      <h3 className="font-headline text-sm uppercase mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                      <p className="text-xs text-foreground/40 skin-lips-serif mb-2">{item.desc}</p>
                      <span className="text-sm font-headline text-primary">
                        {isMounted ? (item.price * item.quantity).toLocaleString() : (item.price * item.quantity)} FCFA
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto">
                    <div className="flex items-center border border-white/10 h-10 px-2 rounded-sm bg-white/5">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-primary"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-headline">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-primary"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="ml-6 text-foreground/40 hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Résumé */}
            <div className="lg:col-span-1">
              <div className="glass-card p-8 rounded-sm sticky top-32 border-primary/20">
                <h2 className="font-headline text-lg uppercase mb-8 border-b border-white/10 pb-4">Résumé</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Sous-total ({cartCount} articles)</span>
                    <span className="font-headline">{isMounted ? cartTotal.toLocaleString() : cartTotal} FCFA</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Livraison</span>
                    <span className="text-primary text-[10px] skin-lips-heading">CALCULÉ À L'ÉTAPE SUIVANTE</span>
                  </div>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-white/10 mb-8">
                  <span className="font-headline text-sm">TOTAL</span>
                  <span className="text-2xl font-headline text-primary">{isMounted ? cartTotal.toLocaleString() : cartTotal} FCFA</span>
                </div>
                <Link href="/checkout">
                  <Button className="w-full bg-primary text-primary-foreground font-headline text-xs h-14 gold-glow">
                    PROCÉDER AU PAIEMENT <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/shop" className="block text-center mt-6 text-[10px] skin-lips-heading text-foreground/40 hover:text-foreground transition-colors">
                  CONTINUER MES ACHATS
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center">
            <ShoppingBag className="w-16 h-16 text-foreground/10 mx-auto mb-6" />
            <p className="skin-lips-serif italic text-foreground/40 mb-10">Votre panier est actuellement vide.</p>
            <Link href="/shop">
              <Button className="bg-primary text-primary-foreground font-headline text-xs px-10 h-14">DÉCOUVRIR NOS PRODUITS</Button>
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}