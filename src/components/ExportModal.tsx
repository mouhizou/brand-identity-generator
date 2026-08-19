import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  Code, 
  Copy, 
  Check, 
  FileCode,
  Sparkles
} from 'lucide-react';
import { BrandBible } from '../types';
import { generateCssVariables, generateTailwindConfig } from '../utils/colorUtils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: BrandBible;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  brand,
}) => {
  const [activeTab, setActiveTab] = useState<'markdown' | 'json' | 'css'>('markdown');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateMarkdownBible = (): string => {
    return `# ${brand.companyName} — Brand Identity Guidelines Bible

**Industry:** ${brand.industry}  
**Aesthetic Theme:** ${brand.aestheticTheme}  
**Created:** ${new Date(brand.createdAt).toLocaleDateString()}  
**Version:** ${brand.version}

---

## 1. Brand Core & Verbal Identity

### Mission
> "${brand.voice.missionPolished}"

### Vision
> "${brand.voice.visionStatement}"

### Primary Tagline
> **"${brand.voice.taglines.primary}"**

### Alternative Slogans
${brand.voice.taglines.alternatives.map((a) => `- "${a}"`).join('\n')}

### Brand Archetype
- **Primary Archetype:** ${brand.voice.archetype.primary}
- **Description:** ${brand.voice.archetype.description}
- **Traits:** ${brand.voice.archetype.traits.join(', ')}

### Core Values
${brand.voice.coreValues.map((v, i) => `${i + 1}. **${v.title}**: ${v.description}`).join('\n')}

### Tone of Voice Guidelines
${brand.voice.tonePillars.map((p) => `
#### Trait: ${p.trait}
- **We Are (DO):** ${p.do}
- **We Are Not (DO NOT):** ${p.doNot}
- *Example:* "${p.exampleSentence}"
`).join('')}

---

## 2. 5-Color Hex Palette

${brand.palette.map((c) => `
### ${c.name} (${c.role})
- **HEX:** \`${c.hex}\`
- **RGB:** \`${c.rgb}\`
- **Spatial Distribution:** ${c.distribution}%
- **Usage Rule:** ${c.usageNote}
- **WCAG Contrast on White:** ${c.contrastOnWhite}:1 (${c.isAccessibleOnLight ? 'Pass' : 'Large Text Only'})
- **WCAG Contrast on Dark:** ${c.contrastOnDark}:1 (${c.isAccessibleOnDark ? 'Pass' : 'Large Text Only'})
`).join('')}

---

## 3. Typography Specifications

### Header Typeface: **${brand.typography.headerFont.name}**
- **Category:** ${brand.typography.headerFont.category}
- **Weights:** ${brand.typography.headerFont.weights.join(', ')}
- **Style Description:** ${brand.typography.headerFont.styleDescription}

### Body Typeface: **${brand.typography.bodyFont.name}**
- **Category:** ${brand.typography.bodyFont.category}
- **Weights:** ${brand.typography.bodyFont.weights.join(', ')}
- **Style Description:** ${brand.typography.bodyFont.styleDescription}

### Pairing Rationale
${brand.typography.pairingRationale}

---

## 4. Brand Marks & Usage Rules

${brand.marks.map((m) => `
### ${m.title} (${m.type})
- **Description:** ${m.description}
- **Usage Rules:**
${m.usageRules.map((r) => `  - ${r}`).join('\n')}
- **AI Design Prompt:** \`${m.promptUsed}\`
`).join('')}

---
*Generated with Google AI Studio Brand Identity Generator*
`;
  };

  const markdownContent = generateMarkdownBible();
  const jsonContent = JSON.stringify(brand, null, 2);
  const cssContent = `${generateCssVariables(brand.palette)}\n\n${generateTailwindConfig(brand.palette)}`;

  const currentContent = 
    activeTab === 'markdown' ? markdownContent :
    activeTab === 'json' ? jsonContent : cssContent;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const filename = `${brand.companyName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-brand-bible.${activeTab === 'markdown' ? 'md' : activeTab === 'json' ? 'json' : 'css'}`;
    const blob = new Blob([currentContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-[#0A0A0B]/85 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-3xl border border-[#2D2D30] bg-[#111114] p-6 shadow-2xl z-10 animate-in fade-in zoom-in-95 my-8 flex flex-col max-h-[85vh] text-[#E5E5E7]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#2D2D30]">
          <div>
            <h2 className="text-sm sm:text-base font-bold font-mono uppercase tracking-wider text-white">
              EXPORT BRAND BIBLE SPECIFICATION
            </h2>
            <p className="text-xs text-[#8E8E93] font-mono mt-0.5">
              Download or export your complete brand identity system.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#6E6E73] hover:text-white font-mono text-xs"
          >
            [ESC]
          </button>
        </div>

        {/* Format Switcher */}
        <div className="flex items-center justify-between gap-2 pt-4 flex-wrap">
          <div className="flex items-center border border-[#2D2D30] bg-[#0A0A0B] p-0.5">
            <button
              onClick={() => setActiveTab('markdown')}
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
                activeTab === 'markdown' ? 'bg-white text-black font-bold' : 'text-[#6E6E73] hover:text-white'
              }`}
            >
              Markdown Manual (.md)
            </button>
            <button
              onClick={() => setActiveTab('json')}
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
                activeTab === 'json' ? 'bg-white text-black font-bold' : 'text-[#6E6E73] hover:text-white'
              }`}
            >
              JSON Spec (.json)
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all ${
                activeTab === 'css' ? 'bg-white text-black font-bold' : 'text-[#6E6E73] hover:text-white'
              }`}
            >
              CSS & Tailwind (.css)
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 border border-[#3A3A3D] bg-transparent px-3.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white hover:bg-[#1A1A1E]"
          >
            <Printer className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Print PDF Guidelines</span>
          </button>
        </div>

        {/* Code Content View */}
        <div className="mt-4 flex-1 overflow-hidden border border-[#2D2D30] bg-[#0A0A0B] p-4 font-mono text-xs text-[#E5E5E7] relative">
          <pre className="h-full overflow-y-auto pr-2 leading-relaxed">
            {currentContent}
          </pre>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 pt-3 border-t border-[#2D2D30] flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#6E6E73] uppercase">
            {brand.companyName} • VERSION {brand.version}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 border border-[#2D2D30] bg-[#1A1A1E] px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#E5E5E7] hover:text-white hover:border-[#3A3A3D]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy All'}</span>
            </button>

            <button
              onClick={handleDownloadFile}
              className="flex items-center gap-1.5 border border-[#3A3A3D] bg-white px-4 py-1.5 text-[10px] font-mono uppercase tracking-widest text-black font-bold hover:bg-[#E5E5E7]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download File</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
