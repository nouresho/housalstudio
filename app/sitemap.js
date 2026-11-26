import { OFFRES } from '@/lib/offres';

const SITE = 'https://housalstudio.vercel.app';

// Plan du site pour Google : pages principales + une page de devis par pack
export default function sitemap() {
  const pages = [
    { url: `${SITE}/`, priority: 1 },
    { url: `${SITE}/plans`, priority: 0.9 },
    { url: `${SITE}/portfolio`, priority: 0.8 },
    { url: `${SITE}/contact`, priority: 0.7 },
  ];
  const devis = OFFRES.flatMap((o) => o.packs.map((p) => ({ url: `${SITE}/devis/${p.slug}`, priority: 0.6 })));
  return [...pages, ...devis].map((p) => ({ ...p, changeFrequency: 'monthly' }));
}
