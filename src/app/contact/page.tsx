"use client";

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32">
        <h1 className="text-5xl md:text-7xl font-headline gold-gradient uppercase mb-20 text-center">Contact</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-headline uppercase mb-8">Nous Joindre</h2>
              <p className="text-foreground/60 leading-relaxed skin-lips-serif italic mb-10 max-w-md">
                "Une question sur nos rituels, un conseil beauté ou un suivi de commande ? Notre conciergerie est à votre entière disposition."
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center mr-6">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-[10px] skin-lips-heading text-primary">EMAIL</h4>
                  <p className="text-sm font-headline">conciergerie@skinandlips.com</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center mr-6">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-[10px] skin-lips-heading text-primary">TÉLÉPHONE</h4>
                  <p className="text-sm font-headline">+225 07 07 07 07 07</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center mr-6">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-[10px] skin-lips-heading text-primary">SIÈGE SOCIAL</h4>
                  <p className="text-sm font-headline">Abidjan, Côte d'Ivoire</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="glass-card p-10 rounded-sm border-white/5">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] skin-lips-heading text-foreground/40">NOM</Label>
                    <Input required placeholder="Votre nom" className="bg-transparent border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] skin-lips-heading text-foreground/40">EMAIL</Label>
                    <Input required type="email" placeholder="votre@email.com" className="bg-transparent border-white/10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] skin-lips-heading text-foreground/40">SUJET</Label>
                  <Input required placeholder="Comment pouvons-nous vous aider ?" className="bg-transparent border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] skin-lips-heading text-foreground/40">MESSAGE</Label>
                  <Textarea required placeholder="Détaillez votre demande..." className="bg-transparent border-white/10 min-h-[150px]" />
                </div>
                <Button className="w-full bg-primary text-black font-headline text-xs h-14 gold-glow">
                  ENVOYER LE MESSAGE
                </Button>
              </form>
            ) : (
              <div className="text-center py-20 animate-fade-in">
                <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-headline uppercase mb-4">Message Envoyé</h3>
                <p className="text-foreground/60 skin-lips-serif italic">
                  Nous avons bien reçu votre demande. Notre équipe vous répondra dans les plus brefs délais.
                </p>
                <Button 
                  onClick={() => setSubmitted(false)}
                  variant="outline" 
                  className="mt-10 border-primary/30 text-primary font-headline text-[10px]"
                >
                  NOUVEAU MESSAGE
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}