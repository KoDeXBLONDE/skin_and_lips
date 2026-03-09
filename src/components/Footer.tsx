
"use client";

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 select-none opacity-[0.03] pointer-events-none">
        <h2 className="text-[15vw] font-headline tracking-tighter leading-none whitespace-nowrap">SKIN & LiPS</h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="font-headline text-xs tracking-widest text-primary mb-6">EXPLORER</h3>
            <ul className="space-y-4">
              <li><Link href="/shop" className="text-sm text-foreground/60 hover:text-primary transition-colors">La Boutique</Link></li>
              <li><Link href="/about" className="text-sm text-foreground/60 hover:text-primary transition-colors">L'Art de SKIN & LiPS</Link></li>
              <li><Link href="/contact" className="text-sm text-foreground/60 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xs tracking-widest text-primary mb-6">COMPTE</h3>
            <ul className="space-y-4">
              <li><Link href="/account" className="text-sm text-foreground/60 hover:text-primary transition-colors">Mon Profil</Link></li>
              <li><Link href="/account" className="text-sm text-foreground/60 hover:text-primary transition-colors">Mes Commandes</Link></li>
              <li><Link href="/account" className="text-sm text-foreground/60 hover:text-primary transition-colors">Favoris</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xs tracking-widest text-primary mb-6">LÉGAL</h3>
            <ul className="space-y-4">
              <li><Link href="/legal/terms" className="text-sm text-foreground/60 hover:text-primary transition-colors">Conditions Générales</Link></li>
              <li><Link href="/legal/privacy" className="text-sm text-foreground/60 hover:text-primary transition-colors">Confidentialité</Link></li>
              <li><Link href="/shipping" className="text-sm text-foreground/60 hover:text-primary transition-colors">Livraison</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xs tracking-widest text-primary mb-6">NEWSLETTER</h3>
            <p className="text-sm text-foreground/60 mb-6">Rejoignez le cercle SKIN & LiPS pour des offres exclusives.</p>
            <div className="flex border-b border-primary/30 pb-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-transparent text-sm w-full outline-none placeholder:text-foreground/30"
              />
              <button className="text-xs font-headline text-primary hover:opacity-70 transition-opacity">OK</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5">
          <p className="text-[10px] aura-heading text-foreground/40 mb-4 md:mb-0">© 2024 SKIN & LiPS COSMETICS. TOUS DROITS RÉSERVÉS.</p>
          <div className="flex space-x-6">
            <span className="text-[10px] aura-heading text-foreground/40">INSTAGRAM</span>
            <span className="text-[10px] aura-heading text-foreground/40">TIKTOK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
