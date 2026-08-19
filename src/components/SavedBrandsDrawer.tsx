import React from 'react';
import { 
  X, 
  FolderOpen, 
  Trash2, 
  Sparkles, 
  Plus, 
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { BrandBible } from '../types';
import { SAMPLE_BRANDS } from '../utils/sampleBrands';

interface SavedBrandsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedBrands: BrandBible[];
  currentBrandId: string;
  onSelectBrand: (brand: BrandBible) => void;
  onDeleteBrand: (brandId: string) => void;
  onLoadPreset: (preset: BrandBible) => void;
  onOpenNewGenerator: () => void;
}

export const SavedBrandsDrawer: React.FC<SavedBrandsDrawerProps> = ({
  isOpen,
  onClose,
  savedBrands,
  currentBrandId,
  onSelectBrand,
  onDeleteBrand,
  onLoadPreset,
  onOpenNewGenerator,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="fixed inset-0 bg-[#0A0A0B]/80 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#111114] border-l border-[#2D2D30] text-[#E5E5E7] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-6 border-b border-[#2D2D30] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center bg-[#1A1A1E] border border-[#2D2D30] text-[#D4AF37]">
                <FolderOpen className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white">
                  BRAND IDENTITY LIBRARY
                </h3>
                <p className="text-[10px] font-mono text-[#6E6E73]">{savedBrands.length} saved identity profiles</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-[#6E6E73] hover:text-white font-mono text-xs"
            >
              [ESC]
            </button>
          </div>

          {/* List of Saved Brands */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#6E6E73]">
                LOCAL IDENTITIES
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenNewGenerator();
                }}
                className="text-[10px] font-mono uppercase text-[#D4AF37] hover:underline flex items-center gap-1"
              >
                <Plus className="h-3 w-3" />
                <span>New Identity</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {savedBrands.map((brand) => {
                const isCurrent = brand.id === currentBrandId;
                const dominantColor = brand.palette?.find((c) => c.role === 'Dominant')?.hex || '#1E382B';
                const accentColor = brand.palette?.find((c) => c.role === 'Accent')?.hex || '#D4AF37';

                return (
                  <div
                    key={brand.id}
                    className={`border p-4 transition-all ${
                      isCurrent
                        ? 'border-[#D4AF37] bg-[#1A1A1E] text-white shadow-md'
                        : 'border-[#2D2D30] bg-[#111114] hover:border-[#3A3A3D]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div 
                        onClick={() => {
                          onSelectBrand(brand);
                          onClose();
                        }}
                        className="cursor-pointer flex-1 space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <div 
                            className="h-2.5 w-2.5 shrink-0" 
                            style={{ backgroundColor: isCurrent ? accentColor : dominantColor }} 
                          />
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white truncate">
                            {brand.companyName}
                          </h4>
                        </div>
                        <p className="text-[11px] text-[#8E8E93] truncate">
                          {brand.industry}
                        </p>
                        <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-[#6E6E73]">
                          <span>{brand.voice?.archetype?.primary?.split(' ')[0]}</span>
                          <span>•</span>
                          <span>{new Date(brand.createdAt).toISOString().split('T')[0]}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {savedBrands.length > 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteBrand(brand.id);
                            }}
                            className="p-1 text-[#6E6E73] hover:text-rose-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Mini Swatches */}
                    <div className="mt-3 flex items-center border border-[#2D2D30] h-2 w-full overflow-hidden">
                      {brand.palette?.map((c) => (
                        <div key={c.id} style={{ backgroundColor: c.hex }} className="h-full flex-1" />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Presets Divider & Showcase */}
            <div className="pt-6 border-t border-[#2D2D30] space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#6E6E73]">
                CURATED ARCHETYPE PRESETS
              </span>

              <div className="space-y-2">
                {SAMPLE_BRANDS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      onLoadPreset(preset);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between border border-[#2D2D30] bg-[#1A1A1E] p-3 text-left hover:border-[#D4AF37] transition-colors group"
                  >
                    <div>
                      <div className="text-xs font-mono font-bold uppercase text-white group-hover:text-[#D4AF37]">{preset.companyName}</div>
                      <div className="text-[10px] font-mono text-[#6E6E73]">{preset.aestheticTheme.split(',')[0]}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6E6E73] group-hover:text-[#D4AF37]" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#2D2D30] bg-[#0A0A0B]">
            <button
              onClick={() => {
                onClose();
                onOpenNewGenerator();
              }}
              className="w-full border border-[#3A3A3D] bg-white py-2 text-[10px] font-mono uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7] transition-colors"
            >
              + CREATE NEW BRAND BIBLE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
