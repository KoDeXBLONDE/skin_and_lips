"use client";

import React, { useState, useEffect, use } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { products } from '@/app/lib/products';
import { useCart } from '@/components/CartProvider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { generateProductVisual } from '@/ai/flows/generate-visual-flow';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isMounted, setIsMounted] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!product) return notFound();

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleGenerateVisual = async () => {
    setIsGenerating(true);
    try {
      const imageUrl = await generateProductVisual({
        productName: product.name,
        category: product.category === 'Lips' ? 'Soin des Lèvres' : product.category === 'Body' ? 'Soin du Corps' : 'Coffret Prestige'
      });
      setGeneratedImage(imageUrl);
      toast({
        title: "Visuel généré",
        description: "Votre visuel d'exception a été créé par l'IA.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Information de service",
        description: error.message || "La génération d'image est temporairement indisponible.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-20">
        <Link href="/shop" className="inline-flex items-center text-[10px] skin-lips-heading text-foreground/40 hover:text-primary transition-colors mb-12">
          <ChevronLeft className="w-4 h-4 mr-2" /> RETOUR À LA BOUTIQUE
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Galerie */}
          <div className="space-y-6">
            <div className={cn(
              "relative aspect-[3/4] w-full overflow-hidden rounded-sm group bg-[#111111] border border-white/5"
            )}>
              <Image
                src={generatedImage || product.image}
                alt={product.name}
                fill
                className="object-cover transition-all duration-700"
                priority
                quality={100}
              />
              {isGenerating && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                  <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                  <p className="text-[10px] skin-lips-heading text-primary animate-pulse">CRÉATION DU VISUEL D'EXCEPTION...</p>
                </div>
              )}
            </div>
            
            <div className="flex justify-center">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleGenerateVisual}
                disabled={isGenerating}
                className="border-primary/30 text-primary hover:bg-primary/10 text-[9px] skin-lips-heading h-10 px-6 gold-glow"
              >
                <Sparkles className="w-3 h-3 mr-2" /> 
                {generatedImage ? "RE-GÉNÉRER LE VISUEL IA" : "GÉNÉRER UN VISUEL D'EXCEPTION"}
              </Button>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-sm cursor-pointer border border-white/5 hover:border-primary transition-all bg-[#111111]">
                  <Image src={product.image} alt={`${product.name} detail ${i}`} fill className="object-cover opacity-60 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Informations */}
          <div className="flex flex-col">
            <span className="text-xs skin-lips-heading text-primary mb-4">
              {product.category === 'Lips' ? 'POUR LES LÈVRES' : product.category === 'Body' ? 'POUR LE CORPS' : 'PACK EXCLUSIF'}
            </span>
            <h1 className="text-4xl md:text-6xl font-headline uppercase mb-4 leading-tight">{product.name}</h1>
            <p className="text-2xl font-headline gold-gradient mb-8">
              {isMounted ? product.price.toLocaleString() : product.price} FCFA
            </p>
            
            <p className="text-foreground/60 leading-relaxed mb-10 pb-10 border-b border-white/5">
              {product.fullDesc}
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              <div className="flex items-center border border-white/10 h-14 px-4 rounded-sm">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2 hover:text-primary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-headline">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-2 hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="w-full sm:w-auto h-14 px-12 bg-primary text-primary-foreground font-headline text-xs gold-glow hover:bg-primary/80"
              >
                <ShoppingBag className="w-4 h-4 mr-3" /> AJOUTER AU PANIER
              </Button>
            </div>

            <Tabs defaultValue="desc" className="w-full">
              <TabsList className="bg-transparent border-b border-white/10 w-full justify-start rounded-none h-auto p-0 mb-8">
                <TabsTrigger value="desc" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 border-transparent px-0 mr-8 pb-4 text-[10px] skin-lips-heading">DESCRIPTION</TabsTrigger>
                <TabsTrigger value="ing" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 border-transparent px-0 mr-8 pb-4 text-[10px] skin-lips-heading">INGRÉDIENTS</TabsTrigger>
                <TabsTrigger value="usage" className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 border-transparent px-0 pb-4 text-[10px] skin-lips-heading">UTILISATION</TabsTrigger>
              </TabsList>
              <div className="min-h-[200px] animate-fade-in">
                <TabsContent value="desc">
                  <ul className="space-y-4">
                    {product.benefits.map((b, i) => (
                      <li key={i} className="flex items-start text-sm text-foreground/70">
                        <ArrowRight className="w-4 h-4 mr-3 text-primary shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                <TabsContent value="ing">
                  <p className="text-sm text-foreground/60 leading-relaxed italic skin-lips-serif">
                    {product.ingredients}
                  </p>
                </TabsContent>
                <TabsContent value="usage">
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {product.usage}
                  </p>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Suggestion */}
      <section className="py-32 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-headline uppercase mb-16 text-center">Complétez votre rituel</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
