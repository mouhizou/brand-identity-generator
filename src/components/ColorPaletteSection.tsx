import React, { useState } from 'react';
import { 
  Palette, 
  Copy, 
  Check, 
  SlidersHorizontal, 
  Code, 
  ShieldCheck, 
  Info,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { BrandBible, ColorToken } from '../types';
import { 
  calculateContrastRatio, 
  getWcagRating, 
  getAccessibleTextColor,
  generateCssVariables,
  generateTailwindConfig,
  hexToRgb,
  rgbToString
} from '../utils/colorUtils';

interface ColorPaletteSectionProps {
  brand: BrandBible;
  onUpdatePalette: (newPalette: ColorToken[]) => void;
}

export const ColorPaletteSection: React.FC<ColorPaletteSectionProps> = ({
  brand,
  onUpdatePalette,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [editingColorId, setEditingColorId] = useState<string | null>(null);
  const [editHex, setEditHex] = useState('');
  const [editName, setEditName] = useState('');
  const [editUsage, setEditUsage] = useState('');
  const [showCodeSnippet, setShowCodeSnippet] = useState<'css' | 'tailwind' | 'figma' | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenEdit = (color: ColorToken) => {
    setEditingColorId(color.id);
    setEditHex(color.hex);
    setEditName(color.name);
    setEditUsage(color.usageNote);
  };

  const handleSaveEdit = () => {
    if (!editingColorId) return;
    const cleanHex = editHex.startsWith('#') ? editHex : `#${editHex}`;
    const rgbObj = hexToRgb(cleanHex) || { r: 0, g: 0, b: 0 };
    const rgbStr = rgbToString(rgbObj);

    const updated = brand.palette.map((c) => {
      if (c.id === editingColorId) {
        const contrastW = calculateContrastRatio(cleanHex, '#FFFFFF');
        const contrastD = calculateContrastRatio(cleanHex, '#181C1A');
        return {
          ...c,
          name: editName.trim() || c.name,
          hex: cleanHex,
          rgb: rgbStr,
          usageNote: editUsage.trim() || c.usageNote,
          contrastOnWhite: contrastW,
          contrastOnDark: contrastD,
          isAccessibleOnLight: contrastW >= 4.5,
          isAccessibleOnDark: contrastD >= 4.5,
        };
      }
      return c;
    });

    onUpdatePalette(updated);
    setEditingColorId(null);
  };

  const figmaTokens = JSON.stringify(
    {
      brand_palette: brand.palette.reduce((acc, c) => {
        acc[c.role.toLowerCase().replace(/\s+/g, '_')] = {
          value: c.hex,
          type: 'color',
          description: `${c.name} - ${c.usageNote}`,
        };
        return acc;
      }, {} as any),
    },
    null,
    2
  );

  return (
    <section id="palette-section" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2D30] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Core Color Palette</h2>
            <span className="border border-[#2D2D30] bg-[#1A1A1E] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#D4AF37]">
              60-30-10 SPATIAL RULE
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] font-mono mt-1">
            5-token architectural color system with WCAG AAA/AA contrast telemetry.
          </p>
        </div>

        {/* Code Exports */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setShowCodeSnippet(showCodeSnippet === 'css' ? null : 'css')}
            className={`border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${
              showCodeSnippet === 'css'
                ? 'bg-white text-black border-white font-bold'
                : 'bg-transparent border-[#3A3A3D] text-[#E5E5E7] hover:bg-[#1A1A1E]'
            }`}
          >
            CSS Tokens
          </button>
          <button
            onClick={() => setShowCodeSnippet(showCodeSnippet === 'tailwind' ? null : 'tailwind')}
            className={`border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${
              showCodeSnippet === 'tailwind'
                ? 'bg-white text-black border-white font-bold'
                : 'bg-transparent border-[#3A3A3D] text-[#E5E5E7] hover:bg-[#1A1A1E]'
            }`}
          >
            Tailwind Config
          </button>
          <button
            onClick={() => setShowCodeSnippet(showCodeSnippet === 'figma' ? null : 'figma')}
            className={`border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${
              showCodeSnippet === 'figma'
                ? 'bg-white text-black border-white font-bold'
                : 'bg-transparent border-[#3A3A3D] text-[#E5E5E7] hover:bg-[#1A1A1E]'
            }`}
          >
            Figma JSON
          </button>
        </div>
      </div>

      {/* Code Snippet Drawer */}
      {showCodeSnippet && (
        <div className="border border-[#2D2D30] bg-[#111114] p-4 text-[#E5E5E7] shadow-xl animate-in fade-in space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#2D2D30]">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              {showCodeSnippet === 'css' && 'CSS CUSTOM PROPERTIES (:ROOT)'}
              {showCodeSnippet === 'tailwind' && 'TAILWIND.CONFIG.JS EXTENSION'}
              {showCodeSnippet === 'figma' && 'FIGMA DESIGN TOKENS SPECIFICATION'}
            </span>
            <button
              onClick={() => {
                const text =
                  showCodeSnippet === 'css'
                    ? generateCssVariables(brand.palette)
                    : showCodeSnippet === 'tailwind'
                    ? generateTailwindConfig(brand.palette)
                    : figmaTokens;
                handleCopy(text, 'snippet');
              }}
              className="flex items-center gap-1 text-[10px] font-mono uppercase text-white bg-[#1A1A1E] border border-[#2D2D30] px-2.5 py-1"
            >
              {copiedKey === 'snippet' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copiedKey === 'snippet' ? 'Copied' : 'Copy All'}</span>
            </button>
          </div>
          <pre className="text-xs font-mono text-[#E5E5E7] overflow-x-auto p-3 bg-[#0A0A0B] border border-[#2D2D30]">
            {showCodeSnippet === 'css' && generateCssVariables(brand.palette)}
            {showCodeSnippet === 'tailwind' && generateTailwindConfig(brand.palette)}
            {showCodeSnippet === 'figma' && figmaTokens}
          </pre>
        </div>
      )}

      {/* Distribution Spatial Bar */}
      <div className="border border-[#2D2D30] bg-[#111114] p-4 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#6E6E73] uppercase tracking-wider">
          <span>SPATIAL DISTRIBUTION HIERARCHY</span>
          <span>60% Dominant • 30% Secondary • 10% Accent</span>
        </div>
        <div className="h-5 w-full flex border border-[#2D2D30] overflow-hidden">
          {brand.palette.map((c) => {
            const widthPct = c.role === 'Dominant' ? '50%' : c.role === 'Secondary' ? '28%' : c.role === 'Accent' ? '12%' : '5%';
            return (
              <div
                key={c.id}
                style={{ width: widthPct, backgroundColor: c.hex }}
                className="h-full relative group transition-all"
                title={`${c.name} (${c.role}): ${c.hex}`}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 text-white text-[9px] font-mono font-bold">
                  {c.hex}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5-Color Detailed Tokens List (High Density Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {brand.palette.map((color) => {
          const contrastWhite = calculateContrastRatio(color.hex, '#FFFFFF');
          const contrastDark = calculateContrastRatio(color.hex, '#181C1A');
          const ratingOnWhite = getWcagRating(contrastWhite);
          const ratingOnDark = getWcagRating(contrastDark);
          const textColor = getAccessibleTextColor(color.hex);

          return (
            <div
              key={color.id}
              id={`color-token-${color.id}`}
              className="flex flex-col justify-between border border-[#2D2D30] bg-[#111114] overflow-hidden group"
            >
              <div>
                {/* Color Swatch */}
                <div
                  className="h-28 w-full p-3 flex flex-col justify-between border-b border-[#2D2D30] relative"
                  style={{ backgroundColor: color.hex, color: textColor }}
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-black/30 backdrop-blur-xs px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider">
                      {color.role}
                    </span>
                    <button
                      onClick={() => handleOpenEdit(color)}
                      className="bg-black/30 backdrop-blur-xs p-1 opacity-0 group-hover:opacity-100 hover:bg-black/60 transition-all"
                      title="Edit Color"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider">{color.name}</div>
                    <div className="text-[11px] font-mono opacity-90">{color.hex}</div>
                  </div>
                </div>

                {/* Color Details & Telemetry */}
                <div className="p-3.5 space-y-3">
                  {/* Hex & RGB copy chips */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between bg-[#1A1A1E] border border-[#2D2D30] px-2 py-1 text-[10px] font-mono">
                      <span className="text-[#6E6E73]">HEX:</span>
                      <button
                        onClick={() => handleCopy(color.hex, `hex-${color.id}`)}
                        className="flex items-center gap-1 font-bold text-white hover:text-[#D4AF37]"
                      >
                        <span>{color.hex}</span>
                        {copiedKey === `hex-${color.id}` ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3 text-[#6E6E73]" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between bg-[#1A1A1E] border border-[#2D2D30] px-2 py-1 text-[10px] font-mono">
                      <span className="text-[#6E6E73]">RGB:</span>
                      <button
                        onClick={() => handleCopy(color.rgb, `rgb-${color.id}`)}
                        className="flex items-center gap-1 text-[#8E8E93] hover:text-white truncate max-w-[110px]"
                      >
                        <span className="truncate">{color.rgb}</span>
                        {copiedKey === `rgb-${color.id}` ? (
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                        ) : (
                          <Copy className="h-3 w-3 text-[#6E6E73] shrink-0" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Usage Rule */}
                  <div className="text-[11px] text-[#8E8E93] leading-relaxed border-t border-[#2D2D30] pt-2 min-h-[64px]">
                    <div className="text-[9px] font-mono uppercase tracking-wider text-[#6E6E73] mb-0.5">DIRECTIVE:</div>
                    <p className="line-clamp-3">{color.usageNote}</p>
                  </div>

                  {/* WCAG Contrast Ratings */}
                  <div className="bg-[#1A1A1E] border border-[#2D2D30] p-2 text-[10px] font-mono space-y-1">
                    <div className="flex items-center justify-between text-[#8E8E93]">
                      <span>vs. White:</span>
                      <span className="flex items-center gap-1 text-white font-bold">
                        <span>{contrastWhite}:1</span>
                        <span className={`px-1 text-[8px] font-bold ${
                          ratingOnWhite.aa ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-rose-950 text-rose-400 border border-rose-800'
                        }`}>
                          {ratingOnWhite.badge}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#8E8E93]">
                      <span>vs. Dark:</span>
                      <span className="flex items-center gap-1 text-white font-bold">
                        <span>{contrastDark}:1</span>
                        <span className={`px-1 text-[8px] font-bold ${
                          ratingOnDark.aa ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-rose-950 text-rose-400 border border-rose-800'
                        }`}>
                          {ratingOnDark.badge}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Adjust Trigger */}
              <div className="p-2.5 border-t border-[#2D2D30] bg-[#111114]">
                <button
                  onClick={() => handleOpenEdit(color)}
                  className="w-full border border-[#2D2D30] bg-[#1A1A1E] py-1 text-[10px] font-mono uppercase text-[#8E8E93] hover:text-white hover:border-[#3A3A3D] transition-colors"
                >
                  Edit Token
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Color Modal */}
      {editingColorId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0A0A0B]/80 backdrop-blur-xs" onClick={() => setEditingColorId(null)} />
          <div className="relative w-full max-w-md border border-[#2D2D30] bg-[#111114] p-6 shadow-2xl z-10 animate-in fade-in zoom-in-95 text-[#E5E5E7]">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">ADJUST COLOR TOKEN</h3>
            <p className="text-[11px] font-mono text-[#6E6E73] mt-0.5">
              Live updates propagate across typography, mockups, and export files.
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                  TOKEN NAME
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border border-[#2D2D30] bg-[#1A1A1E] px-3 py-2 text-xs font-mono text-white focus:border-[#D4AF37] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                    HEX VALUE
                  </label>
                  <input
                    type="text"
                    value={editHex}
                    onChange={(e) => setEditHex(e.target.value)}
                    className="w-full border border-[#2D2D30] bg-[#1A1A1E] px-3 py-2 text-xs font-mono text-white focus:border-[#D4AF37] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                    COLOR PICKER
                  </label>
                  <input
                    type="color"
                    value={editHex.startsWith('#') ? editHex : `#${editHex}`}
                    onChange={(e) => setEditHex(e.target.value)}
                    className="h-9 w-full border border-[#2D2D30] bg-[#1A1A1E] p-1 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
                  USAGE DIRECTIVE
                </label>
                <textarea
                  rows={3}
                  value={editUsage}
                  onChange={(e) => setEditUsage(e.target.value)}
                  className="w-full border border-[#2D2D30] bg-[#1A1A1E] p-2.5 text-xs text-[#E5E5E7] focus:border-[#D4AF37] focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingColorId(null)}
                  className="border border-[#2D2D30] px-4 py-1.5 text-[10px] font-mono uppercase text-[#8E8E93] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="border border-[#3A3A3D] bg-white px-5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-black font-bold hover:bg-[#E5E5E7]"
                >
                  Save Token
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
