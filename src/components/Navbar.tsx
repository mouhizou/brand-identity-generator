import React from 'react';
import { 
  Sparkles, 
  FolderOpen, 
  MessageSquare, 
  Download, 
  Plus, 
  Layers, 
  ChevronDown,
  Activity
} from 'lucide-react';
import { BrandBible, ImageResolution } from '../types';

interface NavbarProps {
  currentBrand: BrandBible;
  savedBrands: BrandBible[];
  onSelectBrand: (brand: BrandBible) => void;
  onOpenNewGenerator: () => void;
  onOpenSavedDrawer: () => void;
  onOpenChat: () => void;
  onOpenExport: () => void;
  onResolutionChange: (res: ImageResolution) => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  isGeneratingAnyMark: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentBrand,
  savedBrands,
  onSelectBrand,
  onOpenNewGenerator,
  onOpenSavedDrawer,
  onOpenChat,
  onOpenExport,
  onResolutionChange,
  activeSection,
  onNavigateSection,
  isGeneratingAnyMark,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const navItems = [
    { id: 'overview', label: '01 / OVERVIEW' },
    { id: 'marks', label: '02 / BRAND MARKS' },
    { id: 'palette', label: '03 / COLOR PALETTE' },
    { id: 'typography', label: '04 / TYPOGRAPHY' },
    { id: 'voice', label: '05 / VERBAL IDENTITY' },
    { id: 'mockups', label: '06 / IN ACTION' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2D2D30] bg-[#111114] text-[#E5E5E7] backdrop-blur-md">
      {/* Top Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand identity dropdown / Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#1A1A1E] border border-[#2D2D30] text-white">
            <Layers className="h-4 w-4 text-[#D4AF37]" />
          </div>

          <div className="relative">
            <button
              id="brand-dropdown-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 rounded-sm px-2 py-1 text-left hover:bg-[#1A1A1E] border border-transparent hover:border-[#2D2D30] transition-colors"
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E6E73]">
                    BRAND IDENTITY OS
                  </span>
                  <span className="text-[9px] font-mono text-[#6E6E73]">/ v{currentBrand.version}</span>
                </div>
                <span className="text-sm sm:text-base font-bold tracking-tight text-white uppercase line-clamp-1 max-w-[180px] sm:max-w-[240px]">
                  {currentBrand.companyName}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-[#6E6E73]" />
            </button>

            {isDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-20" 
                  onClick={() => setIsDropdownOpen(false)} 
                />
                <div className="absolute left-0 top-full mt-1.5 w-72 rounded-sm border border-[#2D2D30] bg-[#111114] p-2 shadow-2xl z-30 animate-in fade-in zoom-in-95">
                  <div className="px-2 py-1 text-[10px] font-mono text-[#6E6E73] uppercase tracking-[0.2em]">
                    SWITCH IDENTITY ({savedBrands.length})
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-1 mt-1">
                    {savedBrands.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          onSelectBrand(b);
                          setIsDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                          b.id === currentBrand.id
                            ? 'bg-[#1A1A1E] text-white border border-[#2D2D30] font-bold'
                            : 'text-[#8E8E93] hover:text-white hover:bg-[#1A1A1E]'
                        }`}
                      >
                        <span className="truncate uppercase font-medium">{b.companyName}</span>
                        <span className="text-[10px] font-mono text-[#6E6E73]">
                          {b.industry?.split('/')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-[#2D2D30] pt-1.5">
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onOpenSavedDrawer();
                      }}
                      className="flex w-full items-center gap-2 rounded-sm px-2.5 py-1.5 text-[11px] font-mono text-[#8E8E93] hover:text-white hover:bg-[#1A1A1E]"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#6E6E73]" />
                      MANAGE SAVED IDENTITIES
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action buttons & Image Resolution Control */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Resolution Affordance (1K / 2K / 4K) */}
          <div className="hidden md:flex items-center gap-1 border border-[#2D2D30] bg-[#0A0A0B] p-1 text-xs">
            <span className="px-2 text-[10px] font-mono uppercase tracking-widest text-[#6E6E73]">RES:</span>
            {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
              <button
                key={res}
                id={`btn-res-${res}`}
                onClick={() => onResolutionChange(res)}
                className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase transition-all ${
                  currentBrand.imageResolution === res
                    ? 'bg-[#E5E5E7] text-[#0A0A0B]'
                    : 'text-[#6E6E73] hover:text-white hover:bg-[#1A1A1E]'
                }`}
                title={`Generate brand marks in ${res} resolution`}
              >
                {res}
              </button>
            ))}
          </div>

          {/* AI Brand Consultant Chatbot trigger */}
          <button
            id="open-brand-chat-btn"
            onClick={onOpenChat}
            className="flex items-center gap-1.5 border border-[#3A3A3D] bg-transparent px-3 py-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-[#E5E5E7] hover:bg-[#2D2D30] transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">AI Strategist</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* Export Brand Bible */}
          <button
            id="open-export-modal-btn"
            onClick={onOpenExport}
            className="flex items-center gap-1.5 border border-[#3A3A3D] bg-white px-3 py-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export PDF</span>
          </button>

          {/* Generate New Identity */}
          <button
            id="new-brand-generator-btn"
            onClick={onOpenNewGenerator}
            className="flex items-center gap-1.5 border border-[#D4AF37] bg-[#D4AF37] px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-black font-extrabold hover:bg-[#c49f2e] transition-colors shadow-md cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>+ New Brand System</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-[#2D2D30]">
        <nav className="flex space-x-6 overflow-x-auto py-1.5 no-scrollbar" aria-label="Brand Bible Sections">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => onNavigateSection(item.id)}
              className={`whitespace-nowrap py-1 text-[11px] font-mono tracking-wider transition-colors relative uppercase ${
                activeSection === item.id
                  ? 'text-white font-bold'
                  : 'text-[#6E6E73] hover:text-[#8E8E93]'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
