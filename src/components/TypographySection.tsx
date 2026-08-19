import React, { useState, useEffect } from 'react';
import { 
  Type as TypeIcon, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  SlidersHorizontal,
  RefreshCw
} from 'lucide-react';
import { BrandBible, FontPairing } from '../types';
import { loadPairingFonts, POPULAR_FONT_PAIRINGS } from '../utils/googleFonts';

interface TypographySectionProps {
  brand: BrandBible;
  onUpdateTypography: (pairing: FontPairing) => void;
}

export const TypographySection: React.FC<TypographySectionProps> = ({
  brand,
  onUpdateTypography,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [testText, setTestText] = useState('Designing timeless brand systems with mathematical typographic precision.');
  const [showEmbedSnippet, setShowEmbedSnippet] = useState(false);

  useEffect(() => {
    loadPairingFonts(brand.typography);
  }, [brand.typography]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const headerFontName = brand.typography.headerFont.name || 'Playfair Display';
  const bodyFontName = brand.typography.bodyFont.name || 'Plus Jakarta Sans';
  const accentFontName = brand.typography.accentFont?.name;

  const googleFontsLink = `<!-- Google Fonts Embed -->\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=${headerFontName.replace(/\s+/g, '+')}:wght@400;600;700;800&family=${bodyFontName.replace(/\s+/g, '+')}:wght@400;500;600;700&display=swap" rel="stylesheet">`;

  const cssFontFamilyRule = `/* CSS Font Families */\n--font-header: '${headerFontName}', ${brand.typography.headerFont.fallback || 'serif'};\n--font-body: '${bodyFontName}', ${brand.typography.bodyFont.fallback || 'sans-serif'};${accentFontName ? `\n--font-accent: '${accentFontName}', sans-serif;` : ''}`;

  return (
    <section id="typography-section" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2D30] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Typography Strategy & Pairing</h2>
            <span className="border border-[#2D2D30] bg-[#1A1A1E] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#D4AF37]">
              {headerFontName} + {bodyFontName}
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] font-mono mt-1">
            Dynamic web typography paired for structural contrast, rhythm, and screen legibility.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowEmbedSnippet(!showEmbedSnippet)}
            className="flex items-center gap-1.5 border border-[#3A3A3D] bg-transparent px-3 py-1.5 text-[10px] font-mono uppercase text-[#E5E5E7] hover:bg-[#1A1A1E] transition-colors"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{showEmbedSnippet ? 'Hide Embed Code' : 'Google Fonts Embed'}</span>
          </button>
        </div>
      </div>

      {/* Embed Code Drawer */}
      {showEmbedSnippet && (
        <div className="border border-[#2D2D30] bg-[#111114] p-4 text-[#E5E5E7] shadow-xl animate-in fade-in space-y-3">
          <div className="flex items-center justify-between border-b border-[#2D2D30] pb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">HTML & CSS EMBED SNIPPET</span>
            <button
              onClick={() => handleCopy(`${googleFontsLink}\n\n${cssFontFamilyRule}`, 'embed-all')}
              className="flex items-center gap-1 text-[10px] font-mono uppercase text-white bg-[#1A1A1E] border border-[#2D2D30] px-2.5 py-1"
            >
              {copiedKey === 'embed-all' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copiedKey === 'embed-all' ? 'Copied' : 'Copy All'}</span>
            </button>
          </div>
          <pre className="text-xs font-mono text-[#E5E5E7] overflow-x-auto p-3 bg-[#0A0A0B] border border-[#2D2D30]">
            {googleFontsLink}
          </pre>
          <pre className="text-xs font-mono text-[#D4AF37] overflow-x-auto p-3 bg-[#0A0A0B] border border-[#2D2D30]">
            {cssFontFamilyRule}
          </pre>
        </div>
      )}

      {/* Font Specimen Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Header Font Card */}
        <div className="border border-[#2D2D30] bg-[#1A1A1E] p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest block mb-1">
                01 / HEADLINE PAIRING
              </span>
              <h3 
                className="text-2xl sm:text-3xl font-bold text-white italic"
                style={{ fontFamily: headerFontName }}
              >
                {headerFontName}
              </h3>
              <p className="text-xs text-[#8E8E93] font-mono mt-1">
                Category: <span className="text-white capitalize">{brand.typography.headerFont.category}</span>
              </p>
            </div>
            <a
              href={`https://fonts.google.com/specimen/${headerFontName.replace(/\s+/g, '+')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#2D2D30] p-1.5 text-[#8E8E93] hover:text-white hover:bg-[#111114] transition-colors"
              title="Google Fonts"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs text-[#8E8E93] leading-relaxed">
            {brand.typography.headerFont.styleDescription}
          </p>

          {/* Big Specimen */}
          <div className="border border-[#2D2D30] bg-[#111114] p-4 space-y-2">
            <div 
              className="text-2xl sm:text-3xl font-bold text-white leading-tight"
              style={{ fontFamily: headerFontName }}
            >
              Aa Bb Cc Gg 0123
            </div>
            <div 
              className="text-base text-[#E5E5E7] italic"
              style={{ fontFamily: headerFontName }}
            >
              {brand.typography.headerFont.sampleText || brand.companyName}
            </div>
          </div>

          {/* Weights Available */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1">
            <span className="text-[10px] font-mono text-[#6E6E73] uppercase">WEIGHTS:</span>
            {brand.typography.headerFont.weights?.map((w) => (
              <span key={w} className="border border-[#2D2D30] bg-[#111114] px-2 py-0.5 font-mono text-[10px] text-[#E5E5E7]">
                {w}
              </span>
            ))}
          </div>
        </div>

        {/* Body Font Card */}
        <div className="border border-[#2D2D30] bg-[#1A1A1E] p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest block mb-1">
                02 / BODY PAIRING
              </span>
              <h3 
                className="text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: bodyFontName }}
              >
                {bodyFontName}
              </h3>
              <p className="text-xs text-[#8E8E93] font-mono mt-1">
                Category: <span className="text-white capitalize">{brand.typography.bodyFont.category}</span>
              </p>
            </div>
            <a
              href={`https://fonts.google.com/specimen/${bodyFontName.replace(/\s+/g, '+')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#2D2D30] p-1.5 text-[#8E8E93] hover:text-white hover:bg-[#111114] transition-colors"
              title="Google Fonts"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs text-[#8E8E93] leading-relaxed">
            {brand.typography.bodyFont.styleDescription}
          </p>

          {/* Big Specimen */}
          <div className="border border-[#2D2D30] bg-[#111114] p-4 space-y-2">
            <div 
              className="text-xl font-medium text-white underline underline-offset-4"
              style={{ fontFamily: bodyFontName }}
            >
              The quick brown fox jumps over the lazy dog.
            </div>
            <p 
              className="text-xs text-[#8E8E93] leading-relaxed mt-2"
              style={{ fontFamily: bodyFontName }}
            >
              {brand.typography.bodyFont.sampleText || brand.voice.missionPolished}
            </p>
          </div>

          {/* Weights Available */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1">
            <span className="text-[10px] font-mono text-[#6E6E73] uppercase">WEIGHTS:</span>
            {brand.typography.bodyFont.weights?.map((w) => (
              <span key={w} className="border border-[#2D2D30] bg-[#111114] px-2 py-0.5 font-mono text-[10px] text-[#E5E5E7]">
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pairing Rationale Banner */}
      <div className="border border-[#2D2D30] bg-[#111114] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold">
              PAIRING RATIONALE & AESTHETIC MOOD
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] leading-relaxed max-w-3xl">
            {brand.typography.pairingRationale}
          </p>
        </div>

        {/* Swap with alternative pairings */}
        <div className="flex items-center gap-2 shrink-0">
          <select
            onChange={(e) => {
              const selected = POPULAR_FONT_PAIRINGS.find((p) => p.name === e.target.value);
              if (selected) {
                onUpdateTypography({
                  headerFont: selected.header,
                  bodyFont: selected.body,
                  pairingRationale: selected.rationale,
                  aestheticMood: selected.category,
                  typeScale: brand.typography.typeScale,
                });
              }
            }}
            className="border border-[#2D2D30] bg-[#1A1A1E] px-3 py-1.5 text-[10px] font-mono uppercase text-white focus:border-[#D4AF37] focus:outline-hidden"
          >
            <option value="">⚡ SWAP PRESET PAIRING...</option>
            {POPULAR_FONT_PAIRINGS.map((p) => (
              <option key={p.name} value={p.name}>
                {p.category} ({p.header.name} + {p.body.name})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Interactive Type Scale Hierarchy */}
      <div className="border border-[#2D2D30] bg-[#111114] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2D2D30] pb-3">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">TYPE SCALE HIERARCHY</h3>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-[#6E6E73]">TEST TEXT:</span>
            <input
              type="text"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="border border-[#2D2D30] bg-[#1A1A1E] px-2.5 py-1 text-xs text-white w-48 sm:w-64 focus:border-[#D4AF37] focus:outline-hidden font-mono"
              placeholder="Type custom text..."
            />
          </div>
        </div>

        {/* Scale Items */}
        <div className="space-y-4 divide-y divide-[#2D2D30] pt-2">
          {/* Display */}
          <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="w-40 shrink-0 text-[10px] font-mono uppercase text-[#6E6E73]">
              <div>DISPLAY</div>
              <div className="text-[9px] text-[#6E6E73]">{brand.typography.typeScale?.display?.size || '60px'}</div>
            </div>
            <div 
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight flex-1 italic"
              style={{ fontFamily: headerFontName }}
            >
              {testText}
            </div>
          </div>

          {/* H1 */}
          <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="w-40 shrink-0 text-[10px] font-mono uppercase text-[#6E6E73]">
              <div>HEADING 1</div>
              <div className="text-[9px] text-[#6E6E73]">{brand.typography.typeScale?.h1?.size || '40px'}</div>
            </div>
            <div 
              className="text-2xl sm:text-3xl font-bold text-white leading-snug flex-1"
              style={{ fontFamily: headerFontName }}
            >
              {testText}
            </div>
          </div>

          {/* H2 */}
          <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="w-40 shrink-0 text-[10px] font-mono uppercase text-[#6E6E73]">
              <div>HEADING 2</div>
              <div className="text-[9px] text-[#6E6E73]">{brand.typography.typeScale?.h2?.size || '28px'}</div>
            </div>
            <div 
              className="text-xl sm:text-2xl font-semibold text-[#E5E5E7] flex-1"
              style={{ fontFamily: headerFontName }}
            >
              {testText}
            </div>
          </div>

          {/* Body Large */}
          <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="w-40 shrink-0 text-[10px] font-mono uppercase text-[#6E6E73]">
              <div>BODY LARGE</div>
              <div className="text-[9px] text-[#6E6E73]">{brand.typography.typeScale?.bodyLarge?.size || '18px'}</div>
            </div>
            <div 
              className="text-base text-[#8E8E93] leading-relaxed flex-1"
              style={{ fontFamily: bodyFontName }}
            >
              {testText}
            </div>
          </div>

          {/* Body Regular */}
          <div className="pt-3 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="w-40 shrink-0 text-[10px] font-mono uppercase text-[#6E6E73]">
              <div>BODY REGULAR</div>
              <div className="text-[9px] text-[#6E6E73]">{brand.typography.typeScale?.bodyRegular?.size || '16px'}</div>
            </div>
            <div 
              className="text-xs sm:text-sm text-[#8E8E93] leading-relaxed flex-1"
              style={{ fontFamily: bodyFontName }}
            >
              {testText}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
