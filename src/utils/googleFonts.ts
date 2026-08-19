import { FontPairing, FontSpec } from '../types';

const loadedFonts = new Set<string>();

export function loadGoogleFont(fontFamily: string, weights: number[] = [400, 600, 700]): void {
  if (!fontFamily) return;
  const cleanName = fontFamily.trim();
  const fontKey = `${cleanName}:${weights.join(',')}`;

  if (loadedFonts.has(fontKey)) return;

  const formattedName = cleanName.replace(/\s+/g, '+');
  const weightsParam = weights.length ? `:wght@${weights.join(';')}` : '';
  const url = `https://fonts.googleapis.com/css2?family=${formattedName}${weightsParam}&display=swap`;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
  loadedFonts.add(fontKey);
}

export function loadPairingFonts(pairing: FontPairing): void {
  if (pairing.headerFont?.name) {
    loadGoogleFont(pairing.headerFont.name, pairing.headerFont.weights || [400, 600, 700, 800]);
  }
  if (pairing.bodyFont?.name) {
    loadGoogleFont(pairing.bodyFont.name, pairing.bodyFont.weights || [300, 400, 500, 600, 700]);
  }
  if (pairing.accentFont?.name) {
    loadGoogleFont(pairing.accentFont.name, pairing.accentFont.weights || [400, 600]);
  }
}

export const POPULAR_FONT_PAIRINGS: Array<{
  name: string;
  category: string;
  header: FontSpec;
  body: FontSpec;
  rationale: string;
}> = [
  {
    name: 'Modern Editorial & Clean Tech',
    category: 'Editorial Luxury',
    header: {
      name: 'Playfair Display',
      category: 'serif',
      weights: [400, 600, 700, 900],
      googleFontUrlParam: 'Playfair+Display',
      fallback: 'Georgia, serif',
      styleDescription: 'High contrast editorial serif with refined elegance.',
    },
    body: {
      name: 'Plus Jakarta Sans',
      category: 'sans-serif',
      weights: [400, 500, 600, 700],
      googleFontUrlParam: 'Plus+Jakarta+Sans',
      fallback: 'system-ui, sans-serif',
      styleDescription: 'Geometric, highly legible grotesque sans with crisp legibility.',
    },
    rationale: 'Pairs high-fashion serif elegance in headlines with hyper-clear modern digital UI body text.',
  },
  {
    name: 'Neo-Brutalist & High-Speed Minimal',
    category: 'Modern SaaS / Fintech',
    header: {
      name: 'Space Grotesk',
      category: 'sans-serif',
      weights: [500, 600, 700],
      googleFontUrlParam: 'Space+Grotesk',
      fallback: 'Helvetica, Arial, sans-serif',
      styleDescription: 'Monospace-adjacent geometric sans with futuristic precision.',
    },
    body: {
      name: 'Inter',
      category: 'sans-serif',
      weights: [400, 500, 600],
      googleFontUrlParam: 'Inter',
      fallback: 'system-ui, sans-serif',
      styleDescription: 'Neutral, ultra-screen-optimized sans-serif designed for micro-clarity.',
    },
    rationale: 'Engineered for developer tools, AI platforms, and visionary infrastructure products.',
  },
  {
    name: 'Organic Botanical & Warm Humanist',
    category: 'Wellness & Artisan',
    header: {
      name: 'Cormorant Garamond',
      category: 'serif',
      weights: [500, 600, 700],
      googleFontUrlParam: 'Cormorant+Garamond',
      fallback: 'Times New Roman, serif',
      styleDescription: 'Lyrical, flowing traditional humanist serif with graceful curves.',
    },
    body: {
      name: 'Newsreader',
      category: 'serif',
      weights: [400, 500, 600],
      googleFontUrlParam: 'Newsreader',
      fallback: 'Georgia, serif',
      styleDescription: 'Warm, highly continuous reading serif for longform storytelling.',
    },
    rationale: 'Earthy, intentional, artisanal balance ideal for holistic health and conscious luxury.',
  },
  {
    name: 'Futuristic Visionary & Industrial Power',
    category: 'Venture & Aerospace',
    header: {
      name: 'Syne',
      category: 'display',
      weights: [600, 700, 800],
      googleFontUrlParam: 'Syne',
      fallback: 'sans-serif',
      styleDescription: 'Sculptural, avant-garde display typeface with immense visual authority.',
    },
    body: {
      name: 'DM Sans',
      category: 'sans-serif',
      weights: [400, 500, 700],
      googleFontUrlParam: 'DM+Sans',
      fallback: 'system-ui, sans-serif',
      styleDescription: 'Geometric, approachable sans-serif with spacious proportions.',
    },
    rationale: 'Commanding visual hook in headers with effortless, breathable interfaces in body copy.',
  },
];
