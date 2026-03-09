"use client";

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32">
        <header className="mb-24 text-center">
          <h1 className="text-5xl md:text-8xl font-headline gold-gradient uppercase mb-6 leading-none">L'Art de SKIN & LiPS</h1>
          <p className="skin-lips-serif italic text-foreground/60 max-w-2xl mx-auto text-lg">
            "Redéfinir le luxe par la pureté de l'or et l'excellence botanique."
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="relative aspect-square">
            <Image 
              src="https://images.unsplash.com/photo-1570554846114-c81f6297316a?auto=format&fit=crop&q=80&w=800" 
              alt="Laboratoire SKIN & LiPS" 
              fill 
              className="object-cover rounded-sm"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-headline uppercase tracking-tight">NOTRE PHILOSOPHIE</h2>
            <div className="space-y-6 text-foreground/60 leading-relaxed">
              <p>
                Née de la volonté de fusionner l'alchimie ancienne et la cosmétologie moderne, SKIN & LiPS est bien plus qu'une marque de beauté. C'est une invitation à un voyage sensoriel où chaque application est un rituel sacré.
              </p>
              <p>
                Nous croyons que la peau mérite les ingrédients les plus nobles de la Terre. C'est pourquoi nous avons fait de l'or 24 carats le cœur battant de nos créations. Plus qu'un symbole de richesse, l'or possède des vertus antioxydantes et illuminatrices exceptionnelles.
              </p>
              <p>
                Chaque goutte de nos huiles est élaborée avec une précision d'orfèvre, respectant un processus de fabrication lent qui préserve l'intégrité de chaque actif botanique.
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="glass-card p-12 rounded-sm border-white/5">
            <div className="w-1px h-12 bg-primary mx-auto mb-8" />
            <h3 className="font-headline text-lg mb-6">PURETÉ</h3>
            <p className="text-sm text-foreground/40 skin-lips-serif">
              Des extraits naturels rigoureusement sélectionnés pour leur efficacité et leur douceur.
            </p>
          </div>
          <div className="glass-card p-12 rounded-sm border-white/5">
            <div className="w-1px h-12 bg-primary mx-auto mb-8" />
            <h3 className="font-headline text-lg mb-6">PERFORMANCE</h3>
            <p className="text-sm text-foreground/40 skin-lips-serif">
              Une action ciblée et des résultats visibles dès les premières applications.
            </p>
          </div>
          <div className="glass-card p-12 rounded-sm border-white/5">
            <div className="w-1px h-12 bg-primary mx-auto mb-8" />
            <h3 className="font-headline text-lg mb-6">PRESTIGE</h3>
            <p className="text-sm text-foreground/40 skin-lips-serif">
              Une expérience sensorielle inégalée, de la texture au packaging d'exception.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
