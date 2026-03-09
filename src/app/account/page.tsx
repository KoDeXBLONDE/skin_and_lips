"use client";

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, ShoppingBag, Heart, LogOut, Package, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'profile' | 'orders' | 'wishlist';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');

  const tabs = [
    { id: 'profile', name: 'PROFIL', icon: User },
    { id: 'orders', name: 'COMMANDES', icon: ShoppingBag },
    { id: 'wishlist', name: 'WISHLIST', icon: Heart },
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-32">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar */}
          <aside className="lg:w-64 space-y-2">
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-headline gold-gradient mb-2 uppercase">Mon Compte</h1>
              <p className="text-[10px] skin-lips-heading text-foreground/40">MEMBRE PRIVILÈGE SKIN & LiPS</p>
            </div>
            
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={cn(
                  "w-full flex items-center px-6 py-4 rounded-sm transition-all duration-300 group",
                  activeTab === tab.id ? "bg-primary text-black" : "bg-transparent text-foreground/60 hover:bg-white/5"
                )}
              >
                <tab.icon className={cn("w-4 h-4 mr-4", activeTab === tab.id ? "text-black" : "text-primary")} />
                <span className="text-[10px] skin-lips-heading">{tab.name}</span>
              </button>
            ))}
            
            <button className="w-full flex items-center px-6 py-4 rounded-sm transition-all duration-300 text-destructive hover:bg-destructive/10 mt-8">
              <LogOut className="w-4 h-4 mr-4" />
              <span className="text-[10px] skin-lips-heading">DÉCONNEXION</span>
            </button>
          </aside>

          {/* Content */}
          <section className="flex-1 glass-card p-10 rounded-sm border-white/5 animate-fade-in">
            {activeTab === 'profile' && (
              <div className="max-w-xl">
                <h2 className="text-2xl font-headline uppercase mb-10">Détails du Profil</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  <div className="space-y-2">
                    <Label className="text-[10px] skin-lips-heading text-foreground/40">PRÉNOM</Label>
                    <Input defaultValue="Elena" className="bg-transparent border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] skin-lips-heading text-foreground/40">NOM</Label>
                    <Input defaultValue="Vieri" className="bg-transparent border-white/10" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-[10px] skin-lips-heading text-foreground/40">EMAIL</Label>
                    <Input defaultValue="elena.v@luxury.com" className="bg-transparent border-white/10" />
                  </div>
                </div>
                <Button className="bg-primary text-black font-headline text-[10px] px-10 h-12">SAUVEGARDER</Button>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-headline uppercase mb-10">Historique</h2>
                <div className="space-y-6">
                  {[
                    { id: '#SL-8492', date: '12 Janvier 2024', total: '24,000 FCFA', status: 'Livrée' },
                    { id: '#SL-7210', date: '05 Décembre 2023', total: '8,000 FCFA', status: 'Livrée' },
                  ].map((order) => (
                    <div key={order.id} className="flex flex-col sm:flex-row items-center justify-between p-6 border border-white/5 rounded-sm hover:border-primary/20 transition-colors">
                      <div className="flex items-center mb-4 sm:mb-0">
                        <Package className="w-8 h-8 text-primary/40 mr-6" />
                        <div>
                          <p className="font-headline text-xs">{order.id}</p>
                          <p className="text-[10px] text-foreground/40 uppercase">{order.date}</p>
                        </div>
                      </div>
                      <div className="text-center sm:text-right">
                        <p className="font-headline text-sm mb-2">{order.total}</p>
                        <span className="inline-flex items-center text-[10px] skin-lips-heading text-primary bg-primary/10 px-3 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3 mr-2" /> {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="text-center py-20">
                <Heart className="w-12 h-12 text-foreground/10 mx-auto mb-6" />
                <p className="skin-lips-serif italic text-foreground/40">Votre liste de souhaits est vide.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
