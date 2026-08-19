import React, { useState } from 'react';
import { 
  Laptop, 
  CreditCard, 
  Smartphone, 
  Share2, 
  RotateCw,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { BrandBible } from '../types';

interface MockupsSectionProps {
  brand: BrandBible;
}

export const MockupsSection: React.FC<MockupsSectionProps> = ({ brand }) => {
  const [activeMockupTab, setActiveMockupTab] = useState<'website' | 'business-card' | 'app' | 'social'>('website');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const dominantColor = brand.palette.find((c) => c.role === 'Dominant')?.hex || '#1E382B';
  const secondaryColor = brand.palette.find((c) => c.role === 'Secondary')?.hex || '#B86A4C';
  const accentColor = brand.palette.find((c) => c.role === 'Accent')?.hex || '#D4AF37';
  const darkNeutral = brand.palette.find((c) => c.role === 'Dark Neutral')?.hex || '#181C1A';
  const lightNeutral = brand.palette.find((c) => c.role === 'Light Neutral')?.hex || '#FAF7F2';

  const primaryLogo = brand.marks.find((m) => m.id === 'primary-logo');
  const submark = brand.marks.find((m) => m.id === 'submark');
  const appIcon = brand.marks.find((m) => m.id === 'app-icon');

  const headerFont = brand.typography.headerFont.name || 'Playfair Display';
  const bodyFont = brand.typography.bodyFont.name || 'Plus Jakarta Sans';

  return (
    <section id="mockups-section" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2D30] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Brand In Action (Live Preview)</h2>
            <span className="border border-[#2D2D30] bg-[#1A1A1E] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#D4AF37]">
              DYNAMIC SIMULATION
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] font-mono mt-1">
            Real-time visual application of logos, 5-color tokens, typography, and messaging.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center border border-[#2D2D30] bg-[#111114] p-0.5">
          <button
            onClick={() => setActiveMockupTab('website')}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
              activeMockupTab === 'website' ? 'bg-[#E5E5E7] text-[#0A0A0B] font-bold' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            <Laptop className="h-3 w-3" />
            <span>Website</span>
          </button>
          <button
            onClick={() => setActiveMockupTab('business-card')}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
              activeMockupTab === 'business-card' ? 'bg-[#E5E5E7] text-[#0A0A0B] font-bold' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            <CreditCard className="h-3 w-3" />
            <span>Card</span>
          </button>
          <button
            onClick={() => setActiveMockupTab('app')}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
              activeMockupTab === 'app' ? 'bg-[#E5E5E7] text-[#0A0A0B] font-bold' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            <Smartphone className="h-3 w-3" />
            <span>Mobile</span>
          </button>
          <button
            onClick={() => setActiveMockupTab('social')}
            className={`flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
              activeMockupTab === 'social' ? 'bg-[#E5E5E7] text-[#0A0A0B] font-bold' : 'text-[#6E6E73] hover:text-white'
            }`}
          >
            <Share2 className="h-3 w-3" />
            <span>Social</span>
          </button>
        </div>
      </div>

      {/* Stage Display Area */}
      <div className="border border-[#2D2D30] bg-[#111114] p-4 sm:p-8 flex items-center justify-center min-h-[460px] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 tech-grid-pattern pointer-events-none" />

        {/* Mockup 1: Website Hero Banner */}
        {activeMockupTab === 'website' && (
          <div className="w-full max-w-4xl border border-[#2D2D30] bg-white text-black shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 relative z-10">
            {/* Browser Header Bar */}
            <div className="flex items-center justify-between border-b border-[#2D2D30] bg-[#0A0A0B] px-4 py-2 text-white">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-rose-500" />
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="border border-[#2D2D30] bg-[#1A1A1E] px-4 py-0.5 text-[10px] font-mono text-[#8E8E93]">
                https://www.{brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com
              </div>
              <div className="w-10" />
            </div>

            {/* In-browser Hero Section */}
            <div 
              className="p-6 sm:p-12 transition-colors relative"
              style={{ backgroundColor: lightNeutral }}
            >
              {/* Inner Website Nav */}
              <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-8">
                <div className="flex items-center gap-2">
                  {submark?.imageUrl ? (
                    <img src={submark.imageUrl} alt="logo" className="h-7 w-7 object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <div 
                      className="h-7 w-7 flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: dominantColor }}
                    >
                      {brand.companyName.charAt(0)}
                    </div>
                  )}
                  <span 
                    className="text-lg font-bold tracking-tight uppercase"
                    style={{ fontFamily: headerFont, color: dominantColor }}
                  >
                    {brand.companyName}
                  </span>
                </div>

                <div className="hidden sm:flex items-center gap-6 text-xs font-mono uppercase" style={{ fontFamily: bodyFont, color: darkNeutral }}>
                  <span>Philosophy</span>
                  <span>Collection</span>
                  <span>Formulation</span>
                  <span>Journal</span>
                </div>

                <button 
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black border border-black/20 hover:opacity-90"
                  style={{ backgroundColor: accentColor, fontFamily: bodyFont }}
                >
                  Explore Now
                </button>
              </div>

              {/* Hero Content */}
              <div className="max-w-2xl space-y-4">
                <div 
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest font-bold"
                  style={{ backgroundColor: `${secondaryColor}20`, color: secondaryColor }}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{brand.voice.taglines.primary}</span>
                </div>

                <h1 
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight uppercase"
                  style={{ fontFamily: headerFont, color: dominantColor }}
                >
                  {brand.voice.missionPolished}
                </h1>

                <p 
                  className="text-xs sm:text-sm leading-relaxed opacity-85 max-w-lg"
                  style={{ fontFamily: bodyFont, color: darkNeutral }}
                >
                  {brand.voice.elevatorPitch}
                </p>

                <div className="flex items-center gap-3 pt-4 flex-wrap">
                  <button 
                    className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-black shadow-md"
                    style={{ backgroundColor: accentColor, fontFamily: bodyFont }}
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider border border-black/20"
                    style={{ fontFamily: bodyFont, color: darkNeutral }}
                  >
                    Read Narrative
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mockup 2: Luxury Business Card */}
        {activeMockupTab === 'business-card' && (
          <div className="space-y-4 text-center relative z-10">
            <div className="flex justify-center mb-2">
              <button
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                className="flex items-center gap-1.5 border border-[#3A3A3D] bg-[#1A1A1E] px-3 py-1 text-[10px] font-mono uppercase text-[#E5E5E7] hover:bg-[#2D2D30]"
              >
                <RotateCw className="h-3 w-3 text-[#D4AF37]" />
                <span>Flip Business Card ({isCardFlipped ? 'Back' : 'Front'})</span>
              </button>
            </div>

            <div 
              onClick={() => setIsCardFlipped(!isCardFlipped)}
              className="cursor-pointer transition-transform duration-300 hover:scale-102"
            >
              {!isCardFlipped ? (
                /* Card Front */
                <div 
                  className="w-80 sm:w-96 aspect-16/9 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden border border-[#2D2D30] text-left"
                  style={{ backgroundColor: dominantColor }}
                >
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-[10px] font-mono font-bold tracking-widest uppercase"
                      style={{ color: accentColor }}
                    >
                      EST. 2026
                    </span>
                    <div 
                      className="h-2 w-2"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>

                  <div className="space-y-1">
                    {primaryLogo?.imageUrl ? (
                      <img src={primaryLogo.imageUrl} alt="logo" className="h-12 w-auto object-contain brightness-0 invert" referrerPolicy="no-referrer" />
                    ) : (
                      <div 
                        className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase italic"
                        style={{ fontFamily: headerFont }}
                      >
                        {brand.companyName}
                      </div>
                    )}
                    <div 
                      className="text-[10px] font-mono tracking-wider text-slate-300 uppercase"
                      style={{ fontFamily: bodyFont }}
                    >
                      {brand.voice.taglines.primary}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                    <span>{brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com</span>
                    <span>CONFIDENTIAL & AUTHENTIC</span>
                  </div>

                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>
              ) : (
                /* Card Back */
                <div 
                  className="w-80 sm:w-96 aspect-16/9 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden border border-[#2D2D30] text-left"
                  style={{ backgroundColor: lightNeutral }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div 
                        className="text-sm font-bold uppercase"
                        style={{ fontFamily: headerFont, color: dominantColor }}
                      >
                        Elena Vance
                      </div>
                      <div 
                        className="text-[9px] font-mono uppercase tracking-wider text-slate-500"
                        style={{ fontFamily: bodyFont }}
                      >
                        Founder & Chief Executive
                      </div>
                    </div>
                    {submark?.imageUrl ? (
                      <img src={submark.imageUrl} alt="submark" className="h-8 w-8 object-contain" referrerPolicy="no-referrer" />
                    ) : (
                      <div 
                        className="h-8 w-8 flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: dominantColor }}
                      >
                        {brand.companyName.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 text-[11px] font-mono" style={{ color: darkNeutral }}>
                    <p>contact@{brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com</p>
                    <p>+1 (800) 420-9821</p>
                    <p>London • Stockholm • New York</p>
                  </div>

                  <div className="text-[9px] font-mono text-slate-400 border-t border-black/10 pt-2">
                    {brand.voice.taglines.primary}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mockup 3: Mobile App */}
        {activeMockupTab === 'app' && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 animate-in fade-in relative z-10">
            <div className="text-center space-y-2">
              <div 
                className="h-28 w-28 border border-[#2D2D30] p-4 flex flex-col items-center justify-center shadow-2xl"
                style={{ backgroundColor: dominantColor }}
              >
                {appIcon?.imageUrl ? (
                  <img src={appIcon.imageUrl} alt="app icon" className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                ) : (
                  <div 
                    className="h-14 w-14 flex items-center justify-center text-black font-black text-2xl uppercase"
                    style={{ backgroundColor: accentColor }}
                  >
                    {brand.companyName.charAt(0)}
                  </div>
                )}
              </div>
              <div className="text-xs font-mono font-bold uppercase text-white">{brand.companyName}</div>
              <div className="text-[9px] font-mono text-[#6E6E73]">LAUNCHER ICON</div>
            </div>

            {/* Mobile Viewframe */}
            <div className="w-64 border-2 border-[#2D2D30] bg-[#0A0A0B] p-2 text-white shadow-2xl">
              <div className="h-3 w-16 bg-[#1A1A1E] mx-auto mb-3" />
              
              <div 
                className="p-4 space-y-3"
                style={{ backgroundColor: lightNeutral }}
              >
                <div className="flex items-center justify-between">
                  <span 
                    className="text-xs font-bold uppercase"
                    style={{ fontFamily: headerFont, color: dominantColor }}
                  >
                    {brand.companyName}
                  </span>
                  <div className="h-1.5 w-1.5" style={{ backgroundColor: accentColor }} />
                </div>

                <div className="p-2.5 space-y-1" style={{ backgroundColor: dominantColor }}>
                  <div className="text-[8px] font-mono uppercase tracking-wider text-[#D4AF37]">
                    IDENTITY VERIFIED
                  </div>
                  <div className="text-xs font-bold text-white uppercase italic" style={{ fontFamily: headerFont }}>
                    {brand.voice.taglines.primary}
                  </div>
                </div>

                <div className="space-y-1 text-[9px] font-mono" style={{ color: darkNeutral }}>
                  <div className="flex items-center justify-between p-1.5 bg-black/5">
                    <span>STATUS</span>
                    <span className="font-bold text-emerald-700">ACTIVE</span>
                  </div>
                  <div className="flex items-center justify-between p-1.5 bg-black/5">
                    <span>ARCHETYPE</span>
                    <span className="font-semibold">{brand.voice.archetype.primary.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mockup 4: Social Media Post */}
        {activeMockupTab === 'social' && (
          <div 
            className="w-80 sm:w-96 aspect-square p-8 flex flex-col justify-between shadow-2xl border border-[#2D2D30] relative overflow-hidden animate-in fade-in z-10"
            style={{ backgroundColor: dominantColor }}
          >
            <div className="flex items-center justify-between">
              <span 
                className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300"
                style={{ fontFamily: bodyFont }}
              >
                {brand.companyName}
              </span>
              <div 
                className="px-2 py-0.5 text-[9px] font-mono font-bold text-black uppercase"
                style={{ backgroundColor: accentColor }}
              >
                MANIFESTO
              </div>
            </div>

            <div className="space-y-3 my-auto">
              <div 
                className="text-2xl sm:text-3xl font-bold leading-snug text-white uppercase italic"
                style={{ fontFamily: headerFont }}
              >
                "{brand.voice.taglines.primary}"
              </div>
              <p 
                className="text-xs text-slate-300 leading-relaxed opacity-90"
                style={{ fontFamily: bodyFont }}
              >
                {brand.voice.missionPolished}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-3">
              <span>#{brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}</span>
              <span>www.{brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
