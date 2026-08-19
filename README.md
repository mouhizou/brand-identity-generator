# Brand Identity Generator (High Density Theme)

A comprehensive, full-stack **Brand Identity System Generator & Brand Bible Studio** powered by Google Gemini models (`gemini-3.7-flash`, `gemini-3-pro-image-preview`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, and `gemini-3.1-flash-lite`).

---

## Features

- **Automated Brand Bible Synthesis**: Generates a complete corporate identity system from a raw company mission statement.
- **AI Vector Logo & Mark Rendering**: Generates primary logo lockups, roundel marks, submark seals, and app icons in **1K**, **2K**, and **4K** resolutions using `gemini-3-pro-image-preview`.
- **5-Color Hex System**: Mathematical 60-30-10 palette tokens with live WCAG AAA/AA contrast telemetry, CSS variables, Tailwind configuration, and Figma token exporters.
- **Dynamic Google Typography**: Curated header/body typography pairings loaded dynamically from Google Fonts with interactive type scales.
- **Verbal Identity & Brand Voice**: Complete archetype frameworks, mission/vision statements, core values, tone of voice matrices (Do's & Don'ts), and signature taglines.
- **Interactive Mockup Studio**: Real-time simulation across responsive web hero banners, dual-sided business cards, mobile app interfaces, and social media posts.
- **Embedded AI Brand Strategist**: Multi-turn chat consultant with model selector (`gemini-3.1-pro-preview`, `gemini-3.5-flash`, `gemini-3.1-flash-lite`) for real-time brand consulting, copywriting, and campaign planning.
- **Export Engine**: Export full brand specifications as Markdown (`.md`), JSON, CSS tokens, or print-ready PDF guidelines.
- **High Density Design Theme**: Minimalist dark-mode UI with technical micro-grid patterns, monospace data HUDs, and gold accents.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Backend**: Node.js, Express, Vite middleware
- **AI & Models**: `@google/genai`
  - `gemini-3.7-flash` (Structured Brand Bible synthesis)
  - `gemini-3-pro-image-preview` (High-res 1K/2K/4K mark image generation)
  - `gemini-3.1-pro-preview` / `gemini-3.5-flash` / `gemini-3.1-flash-lite` (Brand Strategist chat)

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. Clone or export the repository:
```bash
git clone <your-repo-url>
cd brand-identity-generator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

4. Start the development server:
```bash
npm run dev
```

The app will run at `http://localhost:3000`.

---

## Production Build

```bash
npm run build
npm start
```

---

## License

MIT License. Built with Google AI Studio.
