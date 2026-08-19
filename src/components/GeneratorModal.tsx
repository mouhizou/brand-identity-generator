import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Layers, 
  Wand2, 
  Check, 
  Compass, 
  SlidersHorizontal,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { ImageResolution } from '../types';

interface GeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (data: {
    mission: string;
    companyName: string;
    industry: string;
    stylePreference: string;
    imageResolution: ImageResolution;
  }) => Promise<void>;
  isGenerating: boolean;
}

const PRESET_INSPIRATIONS = [
  {
    companyName: 'Aetheria Botanical',
    industry: 'Sustainable Luxury & Skincare',
    mission: 'Pioneering organic cellular rejuvenation through cold-pressed Nordic flora and zero-waste glass architecture.',
    style: 'Organic Nordic minimalism, deep forest greens, warm raw gold accents, editorial high-contrast serif.',
  },
  {
    companyName: 'Veloce Quantum',
    industry: 'Autonomous EV & Mobility Systems',
    mission: 'Engineering hyper-efficient sub-atomic solid-state drivetrains for autonomous zero-emission planetary transit.',
    style: 'Precision aerodynamic aerospace aesthetics, deep space graphite, vibrant electric cyan, ultra-clean neo-grotesk.',
  },
  {
    companyName: 'Kinfolk & Hearth',
    industry: 'Artisanal Bakery & Slow Food',
    mission: 'Reclaiming ancestral heirloom grains and 72-hour sourdough fermentation to rebuild local community nourishment.',
    style: 'Warm tactile earth tones, terracotta, toasted rye neutrals, heritage typography with modern humanist body.',
  },
];

export const GeneratorModal: React.FC<GeneratorModalProps> = ({
  isOpen,
  onClose,
  onGenerate,
  isGenerating,
}) => {
  const [mission, setMission] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [stylePreference, setStylePreference] = useState('');
  const [imageResolution, setImageResolution] = useState<ImageResolution>('2K');

  if (!isOpen) return null;

  const handleApplyPreset = (preset: typeof PRESET_INSPIRATIONS[0]) => {
    setCompanyName(preset.companyName);
    setIndustry(preset.industry);
    setMission(preset.mission);
    setStylePreference(preset.style);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mission.trim()) return;
    onGenerate({
      mission: mission.trim(),
      companyName: companyName.trim() || 'Untitled Brand',
      industry: industry.trim() || 'General Enterprise',
      stylePreference: stylePreference.trim() || 'Modern, high-contrast, timeless',
      imageResolution,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#0A0A0B]/80 backdrop-blur-xs transition-opacity" 
        onClick={!isGenerating ? onClose : undefined} 
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl border border-[#2D2D30] bg-[#111114] p-6 sm:p-8 shadow-2xl z-10 animate-in fade-in zoom-in-95 my-8 text-[#E5E5E7]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#2D2D30]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center bg-[#1A1A1E] border border-[#2D2D30] text-[#D4AF37]">
              <Wand2 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold font-mono uppercase tracking-wider text-white">
                GENERATE BRAND IDENTITY SYSTEM
              </h2>
              <p className="text-xs text-[#8E8E93] font-mono mt-0.5">
                Describe your mission to synthesize a comprehensive Brand Bible.
              </p>
            </div>
          </div>
          {!isGenerating && (
            <button
              onClick={onClose}
              className="text-[#6E6E73] hover:text-white p-1 font-mono text-xs"
            >
              [ESC]
            </button>
          )}
        </div>

        {/* Preset Inspirations Pill Bar */}
        <div className="mt-4 p-3 bg-[#1A1A1E] border border-[#2D2D30]">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#6E6E73] mb-2 tracking-wider">
            <span>PRESET ARCHETYPE INSPIRATIONS</span>
            <span>CLICK TO AUTOFILL</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {PRESET_INSPIRATIONS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isGenerating}
                onClick={() => handleApplyPreset(p)}
                className="flex items-center justify-between border border-[#2D2D30] bg-[#111114] p-2 text-left hover:border-[#D4AF37] hover:bg-[#1A1A1E] transition-all group"
              >
                <div>
                  <div className="text-[11px] font-bold text-white group-hover:text-[#D4AF37] transition-colors">{p.companyName}</div>
                  <div className="text-[9px] font-mono text-[#6E6E73] truncate max-w-[140px]">{p.industry.split('&')[0]}</div>
                </div>
                <ChevronRight className="h-3 w-3 text-[#6E6E73] group-hover:text-[#D4AF37]" />
              </button>
            ))}
          </div>
        </div>

        {/* Generator Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                COMPANY / BRAND NAME
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Lumina Bio, Veloce..."
                disabled={isGenerating}
                className="w-full border border-[#2D2D30] bg-[#1A1A1E] px-3 py-2 text-xs font-mono text-white placeholder:text-[#6E6E73] focus:border-[#D4AF37] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                INDUSTRY & SECTOR
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Biotechnology, Luxury Goods, FinTech..."
                disabled={isGenerating}
                className="w-full border border-[#2D2D30] bg-[#1A1A1E] px-3 py-2 text-xs font-mono text-white placeholder:text-[#6E6E73] focus:border-[#D4AF37] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73]">
                COMPANY MISSION & FOUNDING PHILOSOPHY <span className="text-[#D4AF37]">*</span>
              </label>
              <span className="text-[10px] font-mono text-[#6E6E73]">Core Brand DNA</span>
            </div>
            <textarea
              required
              rows={3}
              value={mission}
              onChange={(e) => setMission(e.target.value)}
              placeholder="Describe the company purpose, who you serve, your unique value proposition, and the transformation you bring..."
              disabled={isGenerating}
              className="w-full border border-[#2D2D30] bg-[#1A1A1E] p-3 text-xs text-[#E5E5E7] placeholder:text-[#6E6E73] focus:border-[#D4AF37] focus:outline-hidden leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
              AESTHETIC & STYLE PREFERENCES (OPTIONAL)
            </label>
            <input
              type="text"
              value={stylePreference}
              onChange={(e) => setStylePreference(e.target.value)}
              placeholder="e.g. Swiss modernist, brutalist high-contrast, warm organic, neo-luxury..."
              disabled={isGenerating}
              className="w-full border border-[#2D2D30] bg-[#1A1A1E] px-3 py-2 text-xs font-mono text-white placeholder:text-[#6E6E73] focus:border-[#D4AF37] focus:outline-hidden"
            />
          </div>

          {/* Image Resolution Selection Affordance */}
          <div className="p-3 border border-[#2D2D30] bg-[#1A1A1E] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase font-bold text-white tracking-wider">
                MARK RENDERING QUALITY (gemini-3-pro-image-preview)
              </div>
              <div className="text-[10px] text-[#8E8E93] font-mono">
                Select default image generation canvas resolution
              </div>
            </div>

            <div className="flex items-center border border-[#2D2D30] bg-[#0A0A0B] p-0.5">
              {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
                <button
                  key={res}
                  type="button"
                  onClick={() => setImageResolution(res)}
                  className={`px-3 py-1 text-[10px] font-mono font-bold uppercase transition-all ${
                    imageResolution === res
                      ? 'bg-white text-black'
                      : 'text-[#6E6E73] hover:text-white'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#2D2D30]">
            <button
              type="button"
              disabled={isGenerating}
              onClick={onClose}
              className="border border-[#2D2D30] px-4 py-2 text-[10px] font-mono uppercase tracking-wider text-[#8E8E93] hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!mission.trim() || isGenerating}
              className="flex items-center gap-2 border border-[#3A3A3D] bg-white px-6 py-2 text-[10px] font-mono uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  <span>Synthesizing Brand Bible...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Generate Brand System</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
