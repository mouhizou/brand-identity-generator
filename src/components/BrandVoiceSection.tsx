import React, { useState } from 'react';
import { 
  Sparkles, 
  Target, 
  Compass, 
  Shield, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Quote, 
  Copy, 
  Check,
  BookOpen
} from 'lucide-react';
import { BrandBible } from '../types';

interface BrandVoiceSectionProps {
  brand: BrandBible;
}

export const BrandVoiceSection: React.FC<BrandVoiceSectionProps> = ({ brand }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const { voice } = brand;

  return (
    <section id="voice-section" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2D30] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Brand Voice & Verbal Identity</h2>
            <span className="border border-[#2D2D30] bg-[#1A1A1E] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#D4AF37]">
              {voice.archetype.primary}
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] font-mono mt-1">
            Strategic messaging framework, archetype traits, tone matrix, and positioning pillars.
          </p>
        </div>
      </div>

      {/* Brand Archetype Spotlight */}
      <div className="border border-[#2D2D30] bg-[#111114] p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 tech-grid-pattern pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 border border-[#3A3A3D] bg-[#1A1A1E] px-2.5 py-1 text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
            <Compass className="h-3.5 w-3.5" />
            <span>CORE ARCHETYPE STRATEGY</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">
            {voice.archetype.primary}
          </h3>

          <p className="text-xs sm:text-sm text-[#8E8E93] leading-relaxed">
            {voice.archetype.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {voice.archetype.traits.map((trait, idx) => (
              <span
                key={idx}
                className="border border-[#2D2D30] bg-[#1A1A1E] px-2.5 py-1 text-[10px] font-mono uppercase text-[#E5E5E7]"
              >
                ✦ {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision Twin Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Polished Mission */}
        <div className="border border-[#2D2D30] bg-[#1A1A1E] p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#2D2D30] pb-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              01 / POLISHED MISSION
            </div>
            <button
              onClick={() => handleCopy(voice.missionPolished, 'mission')}
              className="text-[10px] font-mono uppercase text-[#6E6E73] hover:text-white flex items-center gap-1"
            >
              {copiedKey === 'mission' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copiedKey === 'mission' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p 
            className="text-base sm:text-lg font-medium text-white leading-relaxed italic"
            style={{ fontFamily: brand.typography.headerFont.name }}
          >
            "{voice.missionPolished}"
          </p>
        </div>

        {/* Vision Statement */}
        <div className="border border-[#2D2D30] bg-[#1A1A1E] p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#2D2D30] pb-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              02 / VISION STATEMENT
            </div>
            <button
              onClick={() => handleCopy(voice.visionStatement, 'vision')}
              className="text-[10px] font-mono uppercase text-[#6E6E73] hover:text-white flex items-center gap-1"
            >
              {copiedKey === 'vision' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copiedKey === 'vision' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p 
            className="text-base sm:text-lg font-medium text-white leading-relaxed italic"
            style={{ fontFamily: brand.typography.headerFont.name }}
          >
            "{voice.visionStatement}"
          </p>
        </div>
      </div>

      {/* Core Values Pillars */}
      <div className="border border-[#2D2D30] bg-[#111114] p-5 space-y-4">
        <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white flex items-center gap-2">
          <Shield className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>CORE BRAND VALUES & TENETS</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {voice.coreValues.map((val, idx) => (
            <div key={idx} className="border border-[#2D2D30] bg-[#1A1A1E] p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#D4AF37] font-bold">
                  0{idx + 1} /
                </span>
                <h5 className="text-xs font-bold uppercase tracking-wider text-white">{val.title}</h5>
              </div>
              <p className="text-xs text-[#8E8E93] leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tone of Voice Matrix */}
      <div className="border border-[#2D2D30] bg-[#111114] p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#2D2D30] pb-3">
          <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white flex items-center gap-2">
            <Volume2 className="h-3.5 w-3.5 text-[#8E8E93]" />
            <span>TONE OF VOICE DIRECTIVES</span>
          </h4>
          <span className="text-[10px] font-mono text-[#6E6E73] uppercase">DO'S & DON'TS</span>
        </div>

        <div className="space-y-4 divide-y divide-[#2D2D30]">
          {voice.tonePillars.map((pillar, idx) => (
            <div key={idx} className="pt-4 first:pt-0 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                  TRAIT: {pillar.trait}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {/* DO */}
                <div className="border border-emerald-900/50 bg-emerald-950/20 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold font-mono text-emerald-400 text-[10px] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>WE ARE (DO):</span>
                  </div>
                  <p className="text-emerald-200/90 leading-relaxed text-[11px]">{pillar.do}</p>
                </div>

                {/* DO NOT */}
                <div className="border border-rose-900/50 bg-rose-950/20 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold font-mono text-rose-400 text-[10px] uppercase">
                    <XCircle className="h-3.5 w-3.5" />
                    <span>WE ARE NOT (DO NOT):</span>
                  </div>
                  <p className="text-rose-200/90 leading-relaxed text-[11px]">{pillar.doNot}</p>
                </div>
              </div>

              {/* Example sentence */}
              <div className="bg-[#1A1A1E] border border-[#2D2D30] px-3 py-2 text-xs text-[#8E8E93] italic flex items-center gap-2">
                <Quote className="h-3.5 w-3.5 text-[#6E6E73] shrink-0" />
                <span>"{pillar.exampleSentence}"</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Taglines */}
      <div className="border border-[#2D2D30] bg-[#111114] p-5 space-y-4">
        <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">TAGLINES & CAMPAIGN SLOGANS</h4>

        <div className="border border-[#2D2D30] bg-[#1A1A1E] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              PRIMARY SIGNATURE TAGLINE
            </span>
            <div 
              className="text-xl sm:text-2xl font-bold text-white mt-1 italic"
              style={{ fontFamily: brand.typography.headerFont.name }}
            >
              "{voice.taglines.primary}"
            </div>
          </div>
          <button
            onClick={() => handleCopy(voice.taglines.primary, 'tagline-primary')}
            className="border border-[#3A3A3D] bg-white px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-black font-bold hover:bg-[#E5E5E7]"
          >
            {copiedKey === 'tagline-primary' ? <Check className="h-3 w-3 text-emerald-600 inline" /> : <Copy className="h-3 w-3 inline mr-1" />}
            <span>{copiedKey === 'tagline-primary' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Alternative Slogans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {voice.taglines.alternatives.map((alt, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between border border-[#2D2D30] bg-[#1A1A1E] p-3 text-xs"
            >
              <span className="text-[#8E8E93] italic">"{alt}"</span>
              <button
                onClick={() => handleCopy(alt, `alt-${idx}`)}
                className="text-[#6E6E73] hover:text-white p-1"
                title="Copy"
              >
                {copiedKey === `alt-${idx}` ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
