import React, { useState } from 'react';
import { 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  Download, 
  Maximize2, 
  Check, 
  Copy, 
  FileText, 
  ExternalLink,
  Layers,
  Code
} from 'lucide-react';
import { BrandBible, BrandMark, ImageResolution } from '../types';

interface BrandMarksSectionProps {
  brand: BrandBible;
  onUpdateMarkImage: (markId: string, imageUrl: string) => void;
  onGenerateMarkImage: (mark: BrandMark, resolution: ImageResolution, customPrompt?: string) => Promise<void>;
  onGenerateAllMarks: (resolution: ImageResolution) => Promise<void>;
  isGeneratingMarkId: string | null;
  isGeneratingAll: boolean;
}

export const BrandMarksSection: React.FC<BrandMarksSectionProps> = ({
  brand,
  onUpdateMarkImage,
  onGenerateMarkImage,
  onGenerateAllMarks,
  isGeneratingMarkId,
  isGeneratingAll,
}) => {
  const [selectedMark, setSelectedMark] = useState<BrandMark | null>(null);
  const [editingPromptMarkId, setEditingPromptMarkId] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [selectedResolution, setSelectedResolution] = useState<ImageResolution>(brand.imageResolution || '2K');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const handleOpenPromptEditor = (mark: BrandMark) => {
    setEditingPromptMarkId(mark.id);
    setCustomPrompt(mark.promptUsed);
  };

  const handleExecutePromptRegen = (mark: BrandMark) => {
    onGenerateMarkImage(mark, selectedResolution, customPrompt);
    setEditingPromptMarkId(null);
  };

  return (
    <section id="marks-section" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D2D30] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">Brand Marks & Visual Assets</h2>
            <span className="bg-[#1A1A1E] border border-[#2D2D30] px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-[#D4AF37]">
              {selectedResolution} / GEMINI-3-PRO
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] font-mono mt-1">
            Primary logo, secondary marks, submark seals, and launcher icons.
          </p>
        </div>

        {/* Global Action Bar */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Resolution Selector Pill */}
          <div className="flex items-center border border-[#2D2D30] bg-[#111114] p-0.5">
            <span className="px-2 text-[10px] font-mono uppercase tracking-widest text-[#6E6E73]">RES:</span>
            {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
              <button
                key={res}
                onClick={() => setSelectedResolution(res)}
                className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase transition-all ${
                  selectedResolution === res
                    ? 'bg-[#E5E5E7] text-[#0A0A0B]'
                    : 'text-[#6E6E73] hover:text-white hover:bg-[#1A1A1E]'
                }`}
              >
                {res}
              </button>
            ))}
          </div>

          {/* Batch Generate All Marks */}
          <button
            id="batch-generate-marks-btn"
            disabled={isGeneratingAll || !!isGeneratingMarkId}
            onClick={() => onGenerateAllMarks(selectedResolution)}
            className="flex items-center gap-1.5 border border-[#3A3A3D] bg-white px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isGeneratingAll ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAll ? 'Rendering 4K...' : 'Render All Marks'}</span>
          </button>
        </div>
      </div>

      {/* Marks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {brand.marks.map((mark) => {
          const isGenerating = isGeneratingMarkId === mark.id || isGeneratingAll;
          const isPrimary = mark.id === 'primary-logo';

          return (
            <div
              key={mark.id}
              id={`mark-card-${mark.id}`}
              className={`flex flex-col justify-between border bg-[#111114] overflow-hidden transition-all ${
                isPrimary ? 'border-[#3A3A3D]' : 'border-[#2D2D30]'
              }`}
            >
              <div>
                {/* Visual Preview Container with Dot Grid */}
                <div className="relative aspect-square w-full bg-[#1A1A1E] border-b border-[#2D2D30] flex items-center justify-center p-4 overflow-hidden group">
                  {/* Subtle Tech Dot Grid */}
                  <div className="absolute inset-0 opacity-10 tech-grid-pattern pointer-events-none" />

                  {isGenerating ? (
                    <div className="flex flex-col items-center justify-center space-y-2 z-10 text-center p-4">
                      <Sparkles className="h-6 w-6 text-[#D4AF37] animate-spin" />
                      <div className="text-[10px] font-mono uppercase tracking-widest text-white">Rendering {selectedResolution}...</div>
                      <div className="text-[9px] font-mono text-[#6E6E73]">gemini-3-pro-image-preview</div>
                    </div>
                  ) : mark.imageUrl ? (
                    <img
                      src={mark.imageUrl}
                      alt={mark.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center space-y-2 p-4">
                      <div className="text-3xl sm:text-4xl font-serif italic text-white/90">
                        {brand.companyName.charAt(0)}
                      </div>
                      <span className="text-[10px] font-mono text-[#6E6E73] uppercase tracking-wider">
                        {mark.title}
                      </span>
                    </div>
                  )}

                  {/* Top Badge Overlay */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                    <span className="bg-[#0A0A0B]/80 border border-[#2D2D30] px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                      {mark.type}
                    </span>
                  </div>

                  {/* Hover Floating Actions */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {mark.imageUrl && (
                      <button
                        onClick={() => setSelectedMark(mark)}
                        className="bg-[#0A0A0B]/80 border border-[#2D2D30] p-1.5 text-white hover:bg-[#2D2D30] transition-colors"
                        title="View Full Resolution"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Mark Details */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white">{mark.title}</h3>
                    <p className="text-[11px] leading-relaxed text-[#8E8E93] mt-1 line-clamp-2">
                      {mark.description}
                    </p>
                  </div>

                  {/* Usage Rules */}
                  <div className="space-y-1 border-t border-[#2D2D30] pt-2 text-[10px] text-[#8E8E93]">
                    <div className="text-[9px] font-mono uppercase tracking-widest text-[#6E6E73]">USAGE DIRECTIVES:</div>
                    {mark.usageRules?.slice(0, 2).map((rule, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-[#D4AF37] font-mono">•</span>
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="p-3 border-t border-[#2D2D30] bg-[#111114] flex items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenPromptEditor(mark)}
                  className="flex items-center gap-1 border border-[#2D2D30] px-2.5 py-1 text-[10px] font-mono uppercase text-[#8E8E93] hover:text-white hover:bg-[#1A1A1E] transition-colors"
                  title="View / Edit AI Prompt"
                >
                  <Code className="h-3 w-3" />
                  <span>Prompt</span>
                </button>

                <button
                  disabled={isGenerating}
                  onClick={() => onGenerateMarkImage(mark, selectedResolution)}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-[#3A3A3D] bg-[#1A1A1E] py-1 text-[10px] font-mono uppercase tracking-wider text-white font-bold hover:bg-[#2D2D30] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`h-3 w-3 ${isGenerating ? 'animate-spin text-[#D4AF37]' : ''}`} />
                  <span>{mark.imageUrl ? 'Regen' : 'Render'} ({selectedResolution})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Prompt Modal */}
      {editingPromptMarkId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0A0A0B]/80 backdrop-blur-xs" onClick={() => setEditingPromptMarkId(null)} />
          <div className="relative w-full max-w-lg border border-[#2D2D30] bg-[#111114] p-6 shadow-2xl z-10 animate-in fade-in zoom-in-95 text-[#E5E5E7]">
            <div className="flex items-center justify-between border-b border-[#2D2D30] pb-3">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">AI PROMPT STUDIO</h3>
                <p className="text-[11px] text-[#6E6E73] font-mono mt-0.5">Model: gemini-3-pro-image-preview</p>
              </div>
              <button
                onClick={() => setEditingPromptMarkId(null)}
                className="text-[#6E6E73] hover:text-white text-xs font-mono"
              >
                [ESC]
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1.5">
                  GENERATION PROMPT
                </label>
                <textarea
                  rows={4}
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="w-full border border-[#2D2D30] bg-[#1A1A1E] p-3 text-xs font-mono text-[#E5E5E7] focus:border-[#D4AF37] focus:outline-hidden"
                  placeholder="Enter detailed vector logo prompt..."
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#6E6E73]">RESOLUTION:</span>
                  {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
                    <button
                      key={res}
                      onClick={() => setSelectedResolution(res)}
                      className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${
                        selectedResolution === res
                          ? 'bg-[#E5E5E7] text-[#0A0A0B]'
                          : 'border border-[#2D2D30] text-[#6E6E73] hover:text-white'
                      }`}
                    >
                      {res}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingPromptMarkId(null)}
                    className="border border-[#2D2D30] px-3 py-1.5 text-[10px] font-mono uppercase text-[#8E8E93] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const m = brand.marks.find((mk) => mk.id === editingPromptMarkId);
                      if (m) handleExecutePromptRegen(m);
                    }}
                    className="border border-[#3A3A3D] bg-white px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider text-black font-bold hover:bg-[#E5E5E7]"
                  >
                    Render Image
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Resolution Modal */}
      {selectedMark && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0A0A0B]/90 backdrop-blur-md" onClick={() => setSelectedMark(null)} />
          <div className="relative max-w-2xl w-full border border-[#2D2D30] bg-[#111114] p-6 z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-[#2D2D30] pb-3">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">{selectedMark.title}</h3>
                <span className="text-[10px] font-mono text-[#D4AF37]">{brand.companyName} • {selectedResolution}</span>
              </div>
              <button
                onClick={() => setSelectedMark(null)}
                className="text-[#6E6E73] hover:text-white text-xs font-mono"
              >
                [CLOSE]
              </button>
            </div>

            <div className="aspect-square w-full max-h-[60vh] bg-[#1A1A1E] border border-[#2D2D30] flex items-center justify-center p-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 tech-grid-pattern" />
              <img
                src={selectedMark.imageUrl}
                alt={selectedMark.title}
                className="max-h-full max-w-full object-contain relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleCopyPrompt(selectedMark.promptUsed, selectedMark.id)}
                className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#8E8E93] hover:text-white"
              >
                {copiedPromptId === selectedMark.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copiedPromptId === selectedMark.id ? 'Prompt Copied' : 'Copy Prompt'}</span>
              </button>

              <a
                href={selectedMark.imageUrl}
                download={`${brand.companyName}-${selectedMark.id}.png`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 border border-[#3A3A3D] bg-white px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider text-black font-bold hover:bg-[#E5E5E7]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PNG</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
