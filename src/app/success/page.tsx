"use client";

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="relative mb-10">
          <CheckCircle className="w-24 h-24 text-primary animate-pulse" />
          <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-primary/40" />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-headline uppercase text-center mb-6">Merci pour votre confiance</h1>
        <p className="text-lg text-foreground/60 skin-lips-serif italic text-center max-w-xl mb-12">
          "Votre commande est en cours de préparation. Une conseillère SKIN & LiPS vous contactera très prochainement pour finaliser les détails de votre rituel."
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <Link href="/shop">
            <Button className="bg-primary text-black font-headline text-[10px] px-10 h-14">RETOURNER À LA BOUTIQUE</Button>
          </Link>
          <Link href="/account">
            <Button variant="outline" className="border-white/10 text-foreground font-headline text-[10px] px-10 h-14">VOIR MA COMMANDE</Button>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}