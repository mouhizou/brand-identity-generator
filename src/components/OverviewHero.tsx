import React from 'react';
import { 
  Sparkles, 
  Palette, 
  Type as TypeIcon, 
  Compass, 
  ShieldCheck, 
  Layers, 
  Sliders, 
  Download,
  MessageSquare,
  Activity
} from 'lucide-react';
import { BrandBible } from '../types';

interface OverviewHeroProps {
  brand: BrandBible;
  onNavigateSection: (sectionId: string) => void;
  onOpenChat: () => void;
  onOpenExport: () => void;
  onOpenNewGenerator: () => void;
}

export const OverviewHero: React.FC<OverviewHeroProps> = ({
  brand,
  onNavigateSection,
  onOpenChat,
  onOpenExport,
  onOpenNewGenerator,
}) => {
  const dominantColor = brand.palette?.find((c) => c.role === 'Dominant')?.hex || '#1E382B';
  const secondaryColor = brand.palette?.find((c) => c.role === 'Secondary')?.hex || '#B86A4C';
  const accentColor = brand.palette?.find((c) => c.role === 'Accent')?.hex || '#D4AF37';

  return (
    <div id="overview-section" className="border border-[#2D2D30] bg-[#111114] text-[#E5E5E7] p-6 sm:p-8 relative overflow-hidden">
      {/* Subtle radial tech grid watermark */}
      <div className="absolute inset-0 opacity-15 tech-grid-pattern pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Top Header / Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2D2D30] pb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-[#6E6E73] uppercase tracking-widest">
                SYSTEM ACTIVE
              </span>
            </div>
            <span className="text-[#3A3A3D]">•</span>
            <span className="text-[10px] font-mono text-[#6E6E73] uppercase">
              INDUSTRY: <strong className="text-white">{brand.industry}</strong>
            </span>
            <span className="text-[#3A3A3D]">•</span>
            <span className="text-[10px] font-mono text-[#6E6E73] uppercase">
              RESOLUTION: <strong className="text-white">{brand.imageResolution}</strong> (GEMINI-3-PRO)
            </span>
          </div>

          <div className="text-[10px] font-mono text-[#6E6E73]">
            GENERATED: {new Date(brand.createdAt).toISOString().split('T')[0]} • VERSION: {brand.version}
          </div>
        </div>

        {/* Main Brand Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div>
              <div className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-[0.2em] mb-1">
                IDENTITY PROFILE
              </div>
              <h1 
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight"
                style={{ fontFamily: brand.typography.headerFont.name }}
              >
                {brand.companyName}
              </h1>
            </div>

            <div className="p-3.5 bg-[#1A1A1E] border border-[#2D2D30] border-l-2 border-l-[#D4AF37]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] mb-0.5">
                PRIMARY TAGLINE & MISSION
              </div>
              <p 
                className="text-base sm:text-lg font-medium text-white italic"
                style={{ fontFamily: brand.typography.headerFont.name }}
              >
                "{brand.voice.taglines.primary}"
              </p>
              <p className="text-xs text-[#8E8E93] leading-relaxed mt-2">
                {brand.voice.missionPolished}
              </p>
            </div>

            {/* Quick Action Matrix */}
            <div className="flex items-center gap-3 pt-1 flex-wrap">
              <button
                onClick={onOpenNewGenerator}
                className="flex items-center gap-2 border border-[#D4AF37] bg-[#D4AF37] px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest text-black font-extrabold hover:bg-[#c49f2e] transition-colors shadow-lg cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>+ Create New Brand</span>
              </button>

              <button
                onClick={() => onNavigateSection('marks')}
                className="flex items-center gap-2 border border-[#3A3A3D] bg-white px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7] transition-colors"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Inspect Marks</span>
              </button>

              <button
                onClick={() => onNavigateSection('palette')}
                className="flex items-center gap-2 border border-[#3A3A3D] bg-transparent px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest text-[#E5E5E7] hover:bg-[#2D2D30] transition-colors"
              >
                <Palette className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Color Palette</span>
              </button>

              <button
                onClick={onOpenChat}
                className="flex items-center gap-2 border border-[#3A3A3D] bg-transparent px-4 py-2 text-[10px] sm:text-xs uppercase tracking-widest text-[#E5E5E7] hover:bg-[#2D2D30] transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#8E8E93]" />
                <span>Consult Strategist</span>
              </button>
            </div>
          </div>

          {/* Right High-Density Vitals Grid */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-[0.2em]">
              BRAND VITALS & TOKENS
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="border border-[#2D2D30] p-3 bg-[#1A1A1E]">
                <div className="text-[10px] text-[#6E6E73] mb-1 uppercase tracking-wider font-mono">ARCHETYPE</div>
                <div className="text-xs text-white uppercase font-bold tracking-wider truncate">
                  {brand.voice.archetype.primary.split(' ')[0]}
                </div>
              </div>

              <div className="border border-[#2D2D30] p-3 bg-[#1A1A1E]">
                <div className="text-[10px] text-[#6E6E73] mb-1 uppercase tracking-wider font-mono">TYPOGRAPHY</div>
                <div className="text-xs text-white uppercase font-bold tracking-wider truncate">
                  {brand.typography.headerFont.name}
                </div>
              </div>
            </div>

            {/* Mini Color Strip */}
            <div className="border border-[#2D2D30] p-3 bg-[#1A1A1E] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6E73] uppercase">
                <span>CORE 5-COLOR TOKENS</span>
                <span>60-30-10</span>
              </div>
              <div className="h-5 w-full flex border border-[#2D2D30] overflow-hidden">
                {brand.palette.map((c) => (
                  <div 
                    key={c.id} 
                    style={{ backgroundColor: c.hex }} 
                    className="h-full flex-1" 
                    title={`${c.name} (${c.hex})`} 
                  />
                ))}
              </div>
            </div>

            <div className="border border-[#2D2D30] p-3 bg-[#1A1A1E]">
              <div className="text-[10px] text-[#6E6E73] mb-1 uppercase tracking-wider font-mono">AESTHETIC THEME</div>
              <div className="text-xs text-[#8E8E93] leading-relaxed line-clamp-2">
                {brand.aestheticTheme}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
