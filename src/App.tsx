import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  AlertCircle, 
  Layers, 
  MessageSquare, 
  Download, 
  Plus, 
  ArrowUp,
  FolderOpen
} from 'lucide-react';
import { BrandBible, BrandMark, ColorToken, FontPairing, ImageResolution } from './types';
import { SAMPLE_BRANDS } from './utils/sampleBrands';
import { loadPairingFonts } from './utils/googleFonts';
import { Navbar } from './components/Navbar';
import { OverviewHero } from './components/OverviewHero';
import { BrandMarksSection } from './components/BrandMarksSection';
import { ColorPaletteSection } from './components/ColorPaletteSection';
import { TypographySection } from './components/TypographySection';
import { BrandVoiceSection } from './components/BrandVoiceSection';
import { MockupsSection } from './components/MockupsSection';
import { GeneratorModal } from './components/GeneratorModal';
import { BrandChatbot } from './components/BrandChatbot';
import { ExportModal } from './components/ExportModal';
import { SavedBrandsDrawer } from './components/SavedBrandsDrawer';

const STORAGE_KEY = 'brand_bible_generator_saved_v1';

export default function App() {
  const [savedBrands, setSavedBrands] = useState<BrandBible[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load saved brands:', e);
    }
    return SAMPLE_BRANDS;
  });

  const [currentBrand, setCurrentBrand] = useState<BrandBible>(() => {
    return savedBrands[0] || SAMPLE_BRANDS[0];
  });

  // UI state
  const [isGeneratorModalOpen, setIsGeneratorModalOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  // Generation loading states
  const [isGeneratingBrand, setIsGeneratingBrand] = useState(false);
  const [isGeneratingMarkId, setIsGeneratingMarkId] = useState<string | null>(null);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'info' | 'success' | 'error' } | null>(null);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBrands));
    } catch (e) {
      console.error('Failed to persist brands:', e);
    }
  }, [savedBrands]);

  // Load Google Fonts dynamically for active brand
  useEffect(() => {
    if (currentBrand?.typography) {
      loadPairingFonts(currentBrand.typography);
    }
  }, [currentBrand?.typography]);

  const showToast = (text: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.6 },
        colors: currentBrand.palette.map((c) => c.hex),
      });
    } catch (e) {
      // safe fallback
    }
  };

  // Generate new brand identity
  const handleGenerateBrand = async (formData: {
    mission: string;
    companyName: string;
    industry: string;
    stylePreference: string;
    imageResolution: ImageResolution;
  }) => {
    setIsGeneratingBrand(true);
    try {
      const res = await fetch('/api/generate-brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.brand) {
        throw new Error(data.error || 'Brand generation failed.');
      }

      const newBrand: BrandBible = data.brand;
      setSavedBrands((prev) => [newBrand, ...prev.filter((b) => b.id !== newBrand.id)]);
      setCurrentBrand(newBrand);
      setIsGeneratorModalOpen(false);
      triggerConfetti();
      showToast(`Brand Bible for "${newBrand.companyName}" successfully generated!`, 'success');
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Generation error:', err);
      showToast(err.message || 'Error generating brand identity.', 'error');
    } finally {
      setIsGeneratingBrand(false);
    }
  };

  // Generate single mark image with gemini-3-pro-image-preview
  const handleGenerateMarkImage = async (
    mark: BrandMark,
    resolution: ImageResolution,
    customPrompt?: string
  ) => {
    setIsGeneratingMarkId(mark.id);
    try {
      const promptToUse = customPrompt || mark.promptUsed;
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToUse,
          aspectRatio: mark.aspectRatio || '1:1',
          imageSize: resolution || currentBrand.imageResolution || '2K',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.imageUrl) {
        throw new Error(data.error || 'Failed to render image mark.');
      }

      const updatedMarks = currentBrand.marks.map((m) => {
        if (m.id === mark.id) {
          return {
            ...m,
            imageUrl: data.imageUrl,
            promptUsed: promptToUse,
          };
        }
        return m;
      });

      const updatedBrand = { ...currentBrand, marks: updatedMarks };
      setCurrentBrand(updatedBrand);
      setSavedBrands((prev) => prev.map((b) => (b.id === updatedBrand.id ? updatedBrand : b)));
      showToast(`${mark.title} rendered in ${resolution} resolution!`, 'success');
    } catch (err: any) {
      console.error('Mark render error:', err);
      showToast(err.message || 'Image generation failed.', 'error');
    } finally {
      setIsGeneratingMarkId(null);
    }
  };

  // Batch generate all 4 mark images
  const handleGenerateAllMarks = async (resolution: ImageResolution) => {
    setIsGeneratingAll(true);
    showToast(`Generating all 4 brand marks in ${resolution} with gemini-3-pro-image-preview...`, 'info');

    try {
      const marksToGen = [...currentBrand.marks];
      const updatedMarks: BrandMark[] = [];

      for (const mark of marksToGen) {
        try {
          const res = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt: mark.promptUsed,
              aspectRatio: mark.aspectRatio || '1:1',
              imageSize: resolution,
            }),
          });
          const data = await res.json();
          if (data.success && data.imageUrl) {
            updatedMarks.push({ ...mark, imageUrl: data.imageUrl });
          } else {
            updatedMarks.push(mark);
          }
        } catch (e) {
          updatedMarks.push(mark);
        }
      }

      const updatedBrand = { ...currentBrand, marks: updatedMarks };
      setCurrentBrand(updatedBrand);
      setSavedBrands((prev) => prev.map((b) => (b.id === updatedBrand.id ? updatedBrand : b)));
      triggerConfetti();
      showToast('All 4 brand marks generated successfully!', 'success');
    } catch (err: any) {
      console.error('Batch generation error:', err);
      showToast('Batch generation encountered an error.', 'error');
    } finally {
      setIsGeneratingAll(false);
    }
  };

  // Update 5-color palette tokens
  const handleUpdatePalette = (newPalette: ColorToken[]) => {
    const updatedBrand = { ...currentBrand, palette: newPalette };
    setCurrentBrand(updatedBrand);
    setSavedBrands((prev) => prev.map((b) => (b.id === updatedBrand.id ? updatedBrand : b)));
    showToast('Color palette updated.', 'success');
  };

  // Update typography pairing
  const handleUpdateTypography = (newTypography: FontPairing) => {
    const updatedBrand = { ...currentBrand, typography: newTypography };
    setCurrentBrand(updatedBrand);
    setSavedBrands((prev) => prev.map((b) => (b.id === updatedBrand.id ? updatedBrand : b)));
    showToast('Typography pairing updated.', 'success');
  };

  // Update resolution setting
  const handleResolutionChange = (res: ImageResolution) => {
    const updatedBrand = { ...currentBrand, imageResolution: res };
    setCurrentBrand(updatedBrand);
    setSavedBrands((prev) => prev.map((b) => (b.id === updatedBrand.id ? updatedBrand : b)));
    showToast(`Mark image quality set to ${res}`, 'info');
  };

  // Select another saved brand
  const handleSelectBrand = (brand: BrandBible) => {
    setCurrentBrand(brand);
    showToast(`Switched to "${brand.companyName}"`, 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete saved brand
  const handleDeleteBrand = (brandId: string) => {
    if (savedBrands.length <= 1) {
      showToast('You must keep at least one brand.', 'error');
      return;
    }
    const remaining = savedBrands.filter((b) => b.id !== brandId);
    setSavedBrands(remaining);
    if (currentBrand.id === brandId) {
      setCurrentBrand(remaining[0]);
    }
    showToast('Brand deleted.', 'info');
  };

  // Load sample preset
  const handleLoadPreset = (preset: BrandBible) => {
    const clone = {
      ...preset,
      id: 'brand-' + Date.now(),
      createdAt: Date.now(),
    };
    setSavedBrands((prev) => [clone, ...prev]);
    setCurrentBrand(clone);
    showToast(`Loaded preset "${clone.companyName}"`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to specific section
  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const elem = document.getElementById(`${sectionId}-section`);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E5E5E7] font-sans antialiased selection:bg-[#D4AF37] selection:text-black flex flex-col justify-between">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 animate-in fade-in slide-in-from-top-3">
          <div className={`flex items-center gap-2.5 px-4 py-2 text-xs font-mono uppercase tracking-wider border shadow-2xl ${
            toastMessage.type === 'success' 
              ? 'bg-[#111114] text-white border-[#D4AF37]' 
              : toastMessage.type === 'error'
              ? 'bg-[#111114] text-rose-400 border-rose-800'
              : 'bg-[#111114] text-[#E5E5E7] border-[#2D2D30]'
          }`}>
            <Sparkles className={`h-3.5 w-3.5 ${toastMessage.type === 'success' ? 'text-[#D4AF37]' : 'text-[#6E6E73]'}`} />
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      <div>
        {/* Top Navbar */}
        <Navbar
          currentBrand={currentBrand}
          savedBrands={savedBrands}
          onSelectBrand={handleSelectBrand}
          onOpenNewGenerator={() => setIsGeneratorModalOpen(true)}
          onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenExport={() => setIsExportModalOpen(true)}
          onResolutionChange={handleResolutionChange}
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
          isGeneratingAnyMark={!!isGeneratingMarkId || isGeneratingAll}
        />

        {/* Main Content Dashboard */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10">
          {/* 1. Overview Hero */}
          <OverviewHero
            brand={currentBrand}
            onNavigateSection={handleNavigateSection}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenExport={() => setIsExportModalOpen(true)}
            onOpenNewGenerator={() => setIsGeneratorModalOpen(true)}
          />

          {/* 2. Brand Marks & Visual Assets */}
          <BrandMarksSection
            brand={currentBrand}
            onUpdateMarkImage={(id, url) => {
              const updatedMarks = currentBrand.marks.map((m) => (m.id === id ? { ...m, imageUrl: url } : m));
              setCurrentBrand({ ...currentBrand, marks: updatedMarks });
            }}
            onGenerateMarkImage={handleGenerateMarkImage}
            onGenerateAllMarks={handleGenerateAllMarks}
            isGeneratingMarkId={isGeneratingMarkId}
            isGeneratingAll={isGeneratingAll}
          />

          {/* 3. 5-Color Hex Palette & Usage Rules */}
          <ColorPaletteSection
            brand={currentBrand}
            onUpdatePalette={handleUpdatePalette}
          />

          {/* 4. Google Font Pairings & Type Scale */}
          <TypographySection
            brand={currentBrand}
            onUpdateTypography={handleUpdateTypography}
          />

          {/* 5. Brand Voice & Verbal Identity */}
          <BrandVoiceSection
            brand={currentBrand}
          />

          {/* 6. Live Mockups in Action */}
          <MockupsSection
            brand={currentBrand}
          />
        </main>
      </div>

      {/* High Density Workstation Footer */}
      <footer className="h-12 border-t border-[#2D2D30] bg-[#0A0A0B] flex items-center px-4 sm:px-8 justify-between mt-16 text-[#6E6E73] text-[10px] font-mono uppercase">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI ENGINE OPTIMIZED (GEMINI-3-PRO)</span>
          </div>
          <span className="hidden sm:inline">ASPECT RATIO: 1.00:1 (LOGO)</span>
          <span className="hidden md:inline">SYSTEM: {currentBrand.companyName}</span>
        </div>
        <div>
          © {new Date().getFullYear()} BRAND-BIBLE-OS / HIGH DENSITY
        </div>
      </footer>

      {/* Floating AI Consultant Chat Trigger */}
      {!isChatOpen && (
        <button
          id="floating-chat-trigger"
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 border border-[#3A3A3D] bg-[#111114] px-4 py-2.5 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white shadow-2xl hover:bg-[#1A1A1E] transition-all hover:border-[#D4AF37]"
          title="Open AI Brand Consultant"
        >
          <div className="flex h-5 w-5 items-center justify-center bg-[#1A1A1E] text-[#D4AF37]">
            <MessageSquare className="h-3 w-3" />
          </div>
          <span>AI Strategist</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </button>
      )}

      {/* Modals and Drawers */}
      <GeneratorModal
        isOpen={isGeneratorModalOpen}
        onClose={() => setIsGeneratorModalOpen(false)}
        onGenerate={handleGenerateBrand}
        isGenerating={isGeneratingBrand}
      />

      <BrandChatbot
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        brand={currentBrand}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        brand={currentBrand}
      />

      <SavedBrandsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedBrands={savedBrands}
        currentBrandId={currentBrand.id}
        onSelectBrand={handleSelectBrand}
        onDeleteBrand={handleDeleteBrand}
        onLoadPreset={handleLoadPreset}
        onOpenNewGenerator={() => setIsGeneratorModalOpen(true)}
      />
    </div>
  );
}
