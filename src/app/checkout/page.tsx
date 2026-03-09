"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCart } from '@/components/CartProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const [isMounted, setIsMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    city: ''
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleWhatsAppOrder = () => {
    const phone = "2250102030405"; 
    const itemsList = cart.map(item => `- ${item.name} (x${item.quantity}) : ${item.price * item.quantity} FCFA`).join('\n');
    const message = `Bonjour SKIN & LiPS,\n\nJe souhaite passer une commande :\n\n${itemsList}\n\nTotal : ${cartTotal} FCFA\nVille/Commune : ${formData.city}\nNom : ${formData.name}\n\nMerci !`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32">
        <h1 className="text-4xl md:text-6xl font-headline uppercase mb-16 text-center">Finaliser</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Formulaire */}
          <div className="space-y-12">
            <div className="glass-card p-10 rounded-sm border-white/10">
              <h2 className="font-headline text-lg mb-8 uppercase flex items-center">
                <span className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center text-xs mr-4">1</span>
                Informations de livraison
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[10px] skin-lips-heading text-foreground/40">NOM COMPLET</Label>
                  <Input 
                    id="name" 
                    placeholder="Votre nom" 
                    className="bg-transparent border-white/10 h-12 focus:border-primary"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-[10px] skin-lips-heading text-foreground/40">VILLE / COMMUNE</Label>
                  <Input 
                    id="city" 
                    placeholder="Ex: Abidjan, Cocody" 
                    className="bg-transparent border-white/10 h-12 focus:border-primary"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-10 rounded-sm border-white/10 opacity-50">
              <h2 className="font-headline text-lg mb-4 uppercase flex items-center">
                <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs mr-4">2</span>
                Paiement
              </h2>
              <p className="text-xs skin-lips-serif italic text-foreground/60">
                La commande sera validée et payée directement lors de l'échange via WhatsApp ou à la livraison.
              </p>
            </div>
          </div>

          {/* Résumé */}
          <div className="space-y-8">
            <div className="bg-[#050505] p-10 rounded-sm border border-white/5">
              <h2 className="font-headline text-lg mb-8 uppercase">Votre Commande</h2>
              <div className="space-y-6 mb-10">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="relative w-12 h-16 rounded-sm overflow-hidden mr-4">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="text-xs font-headline uppercase">{item.name}</p>
                        <p className="text-[10px] text-foreground/40">Qté: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-xs font-headline">
                      {isMounted ? (item.price * item.quantity).toLocaleString() : (item.price * item.quantity)} FCFA
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10 mb-8">
                <div className="flex justify-between text-xs">
                  <span className="text-foreground/60">SOUS-TOTAL</span>
                  <span>{isMounted ? cartTotal.toLocaleString() : cartTotal} FCFA</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-foreground/60">FRAIS DE LIVRAISON</span>
                  <span className="text-primary italic">À CONFIRMER</span>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-white/10">
                  <span className="font-headline text-sm">TOTAL ESTIMÉ</span>
                  <span className="text-2xl font-headline text-primary">{isMounted ? cartTotal.toLocaleString() : cartTotal} FCFA</span>
                </div>
              </div>

              <Button 
                onClick={handleWhatsAppOrder}
                disabled={!formData.city || !formData.name}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-headline text-xs h-16 rounded-sm disabled:opacity-30"
              >
                <MessageCircle className="w-5 h-5 mr-3" /> COMMANDER VIA WHATSAPP
              </Button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] skin-lips-heading text-foreground/40">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>COMMANDE SÉCURISÉE & RITUEL GARANTI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}