export type ImageResolution = '1K' | '2K' | '4K';

export type GeminiChatModel = 'gemini-3.1-pro-preview' | 'gemini-3.5-flash' | 'gemini-3.1-flash-lite';

export interface ColorToken {
  id: string;
  name: string;
  hex: string;
  rgb: string;
  role: 'Dominant' | 'Secondary' | 'Accent' | 'Dark Neutral' | 'Light Neutral';
  usageNote: string;
  distribution: number; // e.g. 60, 30, 10, etc.
  contrastOnWhite: number;
  contrastOnDark: number;
  isAccessibleOnLight: boolean;
  isAccessibleOnDark: boolean;
}

export interface FontSpec {
  name: string;
  category: 'serif' | 'sans-serif' | 'display' | 'monospace' | 'handwriting';
  weights: number[];
  googleFontUrlParam: string;
  fallback: string;
  sampleText?: string;
  styleDescription: string;
}

export interface FontPairing {
  headerFont: FontSpec;
  bodyFont: FontSpec;
  accentFont?: FontSpec;
  pairingRationale: string;
  aestheticMood: string;
  typeScale: {
    display: { size: string; weight: string; lineHeight: string; tracking: string };
    h1: { size: string; weight: string; lineHeight: string; tracking: string };
    h2: { size: string; weight: string; lineHeight: string; tracking: string };
    h3: { size: string; weight: string; lineHeight: string; tracking: string };
    bodyLarge: { size: string; weight: string; lineHeight: string; tracking: string };
    bodyRegular: { size: string; weight: string; lineHeight: string; tracking: string };
    caption: { size: string; weight: string; lineHeight: string; tracking: string };
  };
}

export interface BrandMark {
  id: 'primary-logo' | 'secondary-mark' | 'submark' | 'app-icon';
  title: string;
  type: string;
  description: string;
  usageRules: string[];
  imageUrl?: string;
  promptUsed: string;
  aspectRatio: '1:1' | '16:9' | '4:3';
  isGenerating?: boolean;
  svgFallbackShape?: 'geometric-minimal' | 'organic-crest' | 'tech-monogram' | 'abstract-badge';
}

export interface VoicePillar {
  trait: string;
  do: string;
  doNot: string;
  exampleSentence: string;
}

export interface BrandVoice {
  archetype: {
    primary: string;
    description: string;
    traits: string[];
  };
  missionPolished: string;
  visionStatement: string;
  coreValues: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  tonePillars: VoicePillar[];
  taglines: {
    primary: string;
    alternatives: string[];
  };
  elevatorPitch: string;
  storyNarrative: string;
}

export interface BrandBible {
  id: string;
  createdAt: number;
  companyName: string;
  industry: string;
  rawMissionInput: string;
  aestheticTheme: string;
  imageResolution: ImageResolution;
  
  // Core Sections
  marks: BrandMark[];
  palette: ColorToken[];
  typography: FontPairing;
  voice: BrandVoice;
  
  // Customization status
  version: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  modelUsed?: GeminiChatModel;
  suggestedActions?: string[];
}
