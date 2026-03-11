'use server';
/**
 * @fileOverview Flux de génération d'images publicitaires pour les produits SKIN & LiPS.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VisualInputSchema = z.object({
  productName: z.string().describe('Le nom du produit cosmétique.'),
  category: z.string().describe('La catégorie du produit (Lèvres, Corps, Pack).'),
});

export type VisualInput = z.infer<typeof VisualInputSchema>;

export async function generateProductVisual(input: VisualInput): Promise<string> {
  try {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `A high-end, professional commercial product photography of ${input.productName}, a luxury ${input.category} product by SKIN & LiPS. The product is elegant, minimalist, and contains visible 24K gold flakes. The scene is set on a polished black marble surface with soft golden ambient lighting and gentle bokeh reflections. Ultra-realistic, 8k resolution, cinematic lighting, sophisticated aesthetic.`,
    });

    if (!media?.url) {
      throw new Error('La génération d\'image a échoué.');
    }

    return media.url;
  } catch (error: any) {
    console.error('Erreur Imagen:', error);
    // On propage une erreur explicite pour l'UI
    if (error.message?.includes('paid plans') || error.message?.includes('400')) {
      throw new Error("La génération d'image par IA nécessite un compte Google Cloud avec facturation activée.");
    }
    throw new Error("Service de génération d'image indisponible pour le moment.");
  }
}
