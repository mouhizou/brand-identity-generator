import { ColorToken } from '../types';

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleanHex = hex.replace('#', '').trim();
  if (cleanHex.length === 3) {
    const r = parseInt(cleanHex[0] + cleanHex[0], 16);
    const g = parseInt(cleanHex[1] + cleanHex[1], 16);
    const b = parseInt(cleanHex[2] + cleanHex[2], 16);
    return { r, g, b };
  }
  if (cleanHex.length === 6) {
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return { r, g, b };
  }
  return null;
}

export function rgbToString(rgb: { r: number; g: number; b: number }): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function getRelativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const sRGB = [rgb.r / 255, rgb.g / 255, rgb.b / 255];
  const a = sRGB.map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

export function calculateContrastRatio(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return 1;

  const lum1 = getRelativeLuminance(rgb1);
  const lum2 = getRelativeLuminance(rgb2);

  const brighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return parseFloat(((brighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function getWcagRating(ratio: number): {
  aa: boolean;
  aaa: boolean;
  largeAa: boolean;
  badge: 'AAA' | 'AA' | 'AA Large' | 'Fail';
} {
  if (ratio >= 7.0) return { aa: true, aaa: true, largeAa: true, badge: 'AAA' };
  if (ratio >= 4.5) return { aa: true, aaa: false, largeAa: true, badge: 'AA' };
  if (ratio >= 3.0) return { aa: false, aaa: false, largeAa: true, badge: 'AA Large' };
  return { aa: false, aaa: false, largeAa: false, badge: 'Fail' };
}

export function getAccessibleTextColor(backgroundHex: string): '#FFFFFF' | '#0F172A' {
  const contrastWithWhite = calculateContrastRatio(backgroundHex, '#FFFFFF');
  const contrastWithDark = calculateContrastRatio(backgroundHex, '#0F172A');
  return contrastWithWhite >= contrastWithDark ? '#FFFFFF' : '#0F172A';
}

export function generateCssVariables(palette: ColorToken[]): string {
  const cssLines = palette.map((c) => {
    const slug = c.role.toLowerCase().replace(/\s+/g, '-');
    return `  --brand-${slug}: ${c.hex}; /* ${c.name} - ${c.role} */`;
  });

  return `:root {\n${cssLines.join('\n')}\n}`;
}

export function generateTailwindConfig(palette: ColorToken[]): string {
  const colorsObj = palette.reduce((acc, c) => {
    const key = c.role.toLowerCase().replace(/\s+/g, '_');
    acc[key] = c.hex;
    return acc;
  }, {} as Record<string, string>);

  return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        brand: ${JSON.stringify(colorsObj, null, 10).replace(/}$/, '        }')}\n      }\n    }\n  }\n};`;
}
