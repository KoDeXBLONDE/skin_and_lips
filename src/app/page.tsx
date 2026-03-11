
"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ThreeHero } from '@/components/ThreeHero';
import { ProductCard } from '@/components/ProductCard';
import { products } from './lib/products';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';

export default function Home() {
  const [showSticky, setShowSticky] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setShowSticky(scrollPercent > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredProducts = products.slice(0, 3);
  const heroProduct = products[0];

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* 1. Section Hero avec Vidéo locale immersive */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0a0a0a]" />
        </div>
        
        <ThreeHero />
        
        <div className="relative z-20 text-center container mx-auto px-6 pt-20">
          <div className="overflow-hidden mb-4">
            <h2 className="text-5xl md:text-9xl font-headline tracking-tighter skin-lips-heading animate-fade-in">
              SKIN <span className="skin-lips-serif gold-gradient italic font-serif">& LiPS</span>
            </h2>
          </div>
          <p className="text-sm md:text-lg text-foreground/70 max-w-lg mx-auto mb-10 skin-lips-serif font-light animate-fade-in [animation-delay:200ms]">
            L'excellence d'un soin infusé à l'or pur pour une peau et des lèvres sublimées.
          </p>
          <Link href="/shop" className="animate-fade-in [animation-delay:400ms]">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/80 px-10 py-6 font-headline tracking-widest text-xs gold-glow">
              DÉCOUVRIR LA COLLECTION
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-[1px] h-20 bg-gradient-to-b from-primary/80 to-transparent" />
          <span className="text-[10px] skin-lips-heading text-primary mt-4 tracking-widest uppercase">Découvrir</span>
        </div>
      </section>

      {/* Grille de Collection */}
      <section className="py-16 bg-[#0a0a0a] relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <span className="text-xs skin-lips-heading text-primary mb-2 block">LA COLLECTION</span>
              <h2 className="text-4xl md:text-6xl font-headline gold-gradient uppercase">LES ESSENTIELS</h2>
            </div>
            <Link href="/shop" className="group flex items-center text-xs skin-lips-heading mt-6 md:mt-0 hover:text-primary transition-colors">
              TOUT VOIR <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Section Campagne */}
      <section className="relative w-full aspect-[3/2] md:aspect-[21/9] overflow-hidden group">
        <Image
          src="/a-levre.png"
          alt="Campagne SKIN & LiPS"
          fill
          priority
          unoptimized
          className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-12 max-w-2xl mx-4">
            <h2 className="text-3xl md:text-6xl font-headline mb-6 uppercase tracking-tighter gold-gradient">
              L'Éclat Éternel
            </h2>
            <p className="text-sm md:text-xl skin-lips-serif italic mb-10 text-foreground/90 leading-relaxed font-medium drop-shadow-md">
              "Comme un baiser de soleil sur la peau, SKIN & LiPS transforme votre rituel quotidien en un instant de pure magie."
            </p>
            <Link href="/about">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black font-headline text-[10px] px-10 h-14 tracking-widest transition-colors duration-500">
                NOTRE PHILOSOPHIE
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Innovation - Galerie Multi-Images */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto w-full">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/5 shadow-2xl">
                <Image
                  src="/pe10.png"
                  alt="Innovation SKIN & LiPS 1"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-sm border border-white/5 shadow-2xl translate-x-4">
                <Image
                  src="/transparent.png"
                  alt="Innovation SKIN & LiPS 2"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="relative aspect-square overflow-hidden rounded-sm border border-white/5 shadow-2xl -translate-x-4">
                <Image
                  src="/a-levre.png"
                  alt="Innovation SKIN & LiPS 3"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/5 shadow-2xl">
                <Image
                  src="/img.png"
                  alt="Innovation SKIN & LiPS 4"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <span className="text-xs skin-lips-heading text-primary uppercase">L'Innovation</span>
            <h2 className="text-4xl md:text-6xl font-headline uppercase leading-tight">L'ART DU <br/><span className="gold-gradient">MAQUILLAGE-SOIN</span></h2>
            <p className="text-foreground/60 leading-relaxed max-w-lg text-lg">
              Chaque création est élaborée avec une précision d'orfèvre. Nous marions la puissance régénératrice de l'or 24 carats aux pigments les plus purs pour un résultat qui sublime autant qu'il souligne.
            </p>
            <div className="grid grid-cols-2 gap-10 pt-4">
              <div>
                <h4 className="font-headline text-xs mb-3 text-primary">PURETÉ</h4>
                <p className="text-[10px] text-foreground/40 uppercase tracking-widest leading-loose">Ingrédients 100% naturels sélectionnés with soin.</p>
              </div>
              <div>
                <h4 className="font-headline text-xs mb-3 text-primary">ÉCLAT</h4>
                <p className="text-[10px] text-foreground/40 uppercase tracking-widest leading-loose">Or 24 carats certifié pour une brillance éternelle.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre collante en bas */}
      <div className={`fixed bottom-0 left-0 w-full z-[100] transition-all duration-700 transform ${showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        <div className="container mx-auto px-4 pb-4">
          <div className="bg-black/80 backdrop-blur-2xl border border-white/10 p-4 flex items-center justify-between rounded-sm glass-card gold-glow">
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 rounded-sm overflow-hidden hidden sm:block">
                <Image src={heroProduct.image} alt={heroProduct.name} fill unoptimized className="object-cover" />
              </div>
              <div>
                <h4 className="text-[10px] skin-lips-heading text-primary">PRODUIT VEDETTE</h4>
                <p className="text-xs font-headline uppercase">{heroProduct.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xs font-headline mr-4 hidden md:block">
                {isMounted ? heroProduct.price.toLocaleString() : heroProduct.price} FCFA
              </span>
              <Button 
                onClick={() => addToCart(heroProduct)}
                className="bg-primary text-primary-foreground text-[10px] skin-lips-heading px-6 h-10 hover:bg-primary/80"
              >
                ACHAT RAPIDE
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
