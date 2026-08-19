import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Lazy initialize GenAI client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('Warning: GEMINI_API_KEY environment variable is not set. Gemini API calls will fail.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// API: Generate complete Brand Bible data
app.post('/api/generate-brand', async (req, res) => {
  try {
    const { mission, companyName, industry, stylePreference, imageResolution } = req.body;

    if (!mission || typeof mission !== 'string' || !mission.trim()) {
      return res.status(400).json({ error: 'Company mission is required.' });
    }

    const ai = getAi();

    const systemInstruction = `You are a world-class Executive Creative Director and Master Brand Identity Strategist at Pentagram and Wolff Olins.
Your job is to transform a company's raw mission statement into an authoritative, complete, production-ready "Brand Bible".

Produce:
1. Polished Company Name (use the provided name or create an evocative, timeless name if blank)
2. Industry & Aesthetic Mood Theme
3. Four Brand Marks concepts with visual descriptions, usage rules, and detailed visual prompts for high-resolution vector logo generation (Primary Logo Lockup, Secondary Roundel Mark, Submark Monogram, App Icon Tile). Make the prompts clean, emphasizing minimalist vector logo design on solid white or solid dark background, studio quality, no photorealistic clutter.
4. Exact 5-color Hex Palette:
   - Dominant (60% presence)
   - Secondary (30% presence)
   - Accent (10% energy/CTA)
   - Dark Neutral (body text, deep contrast, WCAG AAA compliant)
   - Light Neutral (clean canvas/background)
   Provide realistic hex codes, exact rgb strings, distribution percentages, and actionable usage rules.
5. Google Font Pairing:
   - Header Font: A distinctive, high-impact Google Font (e.g. Playfair Display, Space Grotesk, Syne, Cormorant Garamond, Cinzel, Outfit, Plus Jakarta Sans, DM Serif Display, Archivo, Sora, etc.)
   - Body Font: A hyper-legible Google Font (e.g. Plus Jakarta Sans, Inter, DM Sans, Newsreader, Nunito Sans, Work Sans, Lora, etc.)
   - Accent Font (optional font for subtext or italics)
   - Pairing rationale explaining why these typography choices reinforce the brand identity
   - Complete type scale specification with sizes, weights, line-heights, and tracking.
6. Verbal Identity & Brand Voice:
   - Brand Archetype (e.g. The Sage, The Magician, The Creator, The Explorer, etc.) with description and 4 traits
   - Polished mission statement
   - Inspiring vision statement
   - 3 Core Values with titles and rich descriptions
   - 3-4 Tone Pillars with "We are... (Do)" vs "We are not... (Do Not)" and an authentic sample sentence
   - Primary tagline + 3 alternative campaign slogans
   - 30-second elevator pitch
   - Brand narrative story (2-3 sentences).

Format response strictly as valid JSON matching the schema.`;

    const prompt = `Company Mission / Vision: "${mission.trim()}"
${companyName ? `Company Name: "${companyName.trim()}"` : 'Suggest an evocative, elegant company name.'}
${industry ? `Industry: "${industry.trim()}"` : 'Derive the industry from mission.'}
${stylePreference ? `Desired Aesthetic Style: "${stylePreference.trim()}"` : 'Select the most compelling aesthetic archetype.'}
Image Resolution requested for marks: ${imageResolution || '2K'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            companyName: { type: Type.STRING },
            industry: { type: Type.STRING },
            aestheticTheme: { type: Type.STRING },
            marks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "One of: 'primary-logo', 'secondary-mark', 'submark', 'app-icon'" },
                  title: { type: Type.STRING },
                  type: { type: Type.STRING },
                  description: { type: Type.STRING },
                  usageRules: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  promptUsed: { type: Type.STRING },
                  aspectRatio: { type: Type.STRING, description: "Aspect ratio, e.g. '1:1'" },
                  svgFallbackShape: { type: Type.STRING, description: "One of: 'geometric-minimal', 'organic-crest', 'tech-monogram', 'abstract-badge'" }
                },
                required: ['id', 'title', 'type', 'description', 'usageRules', 'promptUsed', 'aspectRatio']
              }
            },
            palette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  hex: { type: Type.STRING },
                  rgb: { type: Type.STRING },
                  role: { type: Type.STRING, description: "One of: 'Dominant', 'Secondary', 'Accent', 'Dark Neutral', 'Light Neutral'" },
                  usageNote: { type: Type.STRING },
                  distribution: { type: Type.NUMBER }
                },
                required: ['id', 'name', 'hex', 'rgb', 'role', 'usageNote', 'distribution']
              }
            },
            typography: {
              type: Type.OBJECT,
              properties: {
                headerFont: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    weights: { type: Type.ARRAY, items: { type: Type.INTEGER } },
                    googleFontUrlParam: { type: Type.STRING },
                    fallback: { type: Type.STRING },
                    sampleText: { type: Type.STRING },
                    styleDescription: { type: Type.STRING }
                  },
                  required: ['name', 'category', 'weights', 'googleFontUrlParam', 'fallback', 'styleDescription']
                },
                bodyFont: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    weights: { type: Type.ARRAY, items: { type: Type.INTEGER } },
                    googleFontUrlParam: { type: Type.STRING },
                    fallback: { type: Type.STRING },
                    sampleText: { type: Type.STRING },
                    styleDescription: { type: Type.STRING }
                  },
                  required: ['name', 'category', 'weights', 'googleFontUrlParam', 'fallback', 'styleDescription']
                },
                accentFont: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    weights: { type: Type.ARRAY, items: { type: Type.INTEGER } },
                    googleFontUrlParam: { type: Type.STRING },
                    fallback: { type: Type.STRING },
                    sampleText: { type: Type.STRING },
                    styleDescription: { type: Type.STRING }
                  }
                },
                pairingRationale: { type: Type.STRING },
                aestheticMood: { type: Type.STRING },
                typeScale: {
                  type: Type.OBJECT,
                  properties: {
                    display: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    h1: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    h2: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    h3: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    bodyLarge: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    bodyRegular: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    },
                    caption: {
                      type: Type.OBJECT,
                      properties: { size: { type: Type.STRING }, weight: { type: Type.STRING }, lineHeight: { type: Type.STRING }, tracking: { type: Type.STRING } },
                      required: ['size', 'weight', 'lineHeight', 'tracking']
                    }
                  },
                  required: ['display', 'h1', 'h2', 'h3', 'bodyLarge', 'bodyRegular', 'caption']
                }
              },
              required: ['headerFont', 'bodyFont', 'pairingRationale', 'aestheticMood', 'typeScale']
            },
            voice: {
              type: Type.OBJECT,
              properties: {
                archetype: {
                  type: Type.OBJECT,
                  properties: {
                    primary: { type: Type.STRING },
                    description: { type: Type.STRING },
                    traits: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ['primary', 'description', 'traits']
                },
                missionPolished: { type: Type.STRING },
                visionStatement: { type: Type.STRING },
                coreValues: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING }
                    },
                    required: ['title', 'description']
                  }
                },
                tonePillars: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      trait: { type: Type.STRING },
                      do: { type: Type.STRING },
                      doNot: { type: Type.STRING },
                      exampleSentence: { type: Type.STRING }
                    },
                    required: ['trait', 'do', 'doNot', 'exampleSentence']
                  }
                },
                taglines: {
                  type: Type.OBJECT,
                  properties: {
                    primary: { type: Type.STRING },
                    alternatives: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ['primary', 'alternatives']
                },
                elevatorPitch: { type: Type.STRING },
                storyNarrative: { type: Type.STRING }
              },
              required: ['archetype', 'missionPolished', 'visionStatement', 'coreValues', 'tonePillars', 'taglines', 'elevatorPitch', 'storyNarrative']
            }
          },
          required: ['companyName', 'industry', 'aestheticTheme', 'marks', 'palette', 'typography', 'voice']
        }
      }
    });

    const rawJson = response.text?.trim() || '{}';
    const parsedData = JSON.parse(rawJson);

    // Compute IDs and contrast fields
    const enrichedData = {
      id: 'brand-' + Date.now(),
      createdAt: Date.now(),
      companyName: parsedData.companyName || 'Apex Identity',
      industry: parsedData.industry || 'Technology & Innovation',
      rawMissionInput: mission.trim(),
      aestheticTheme: parsedData.aestheticTheme || 'Contemporary Minimalist',
      imageResolution: imageResolution || '2K',
      marks: (parsedData.marks || []).map((m: any, idx: number) => ({
        ...m,
        id: m.id || (idx === 0 ? 'primary-logo' : idx === 1 ? 'secondary-mark' : idx === 2 ? 'submark' : 'app-icon'),
        aspectRatio: m.aspectRatio || '1:1',
        svgFallbackShape: m.svgFallbackShape || (idx === 0 ? 'organic-crest' : idx === 1 ? 'abstract-badge' : idx === 2 ? 'geometric-minimal' : 'tech-monogram')
      })),
      palette: (parsedData.palette || []).map((c: any, idx: number) => ({
        ...c,
        id: 'c' + (idx + 1),
        distribution: typeof c.distribution === 'number' ? c.distribution : (idx === 0 ? 60 : idx === 1 ? 30 : idx === 2 ? 10 : 0)
      })),
      typography: parsedData.typography,
      voice: parsedData.voice,
      version: '1.0.0'
    };

    res.json({ success: true, brand: enrichedData });
  } catch (error: any) {
    console.error('Error generating brand:', error);
    res.status(500).json({ error: error.message || 'Failed to generate brand identity.' });
  }
});

// API: Generate high quality brand mark image using gemini-3-pro-image-preview
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt, aspectRatio = '1:1', imageSize = '2K' } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt is required for image generation.' });
    }

    const ai = getAi();

    // Map requested imageSize to supported values ('1K', '2K', '4K')
    const validSizes = ['1K', '2K', '4K'] as const;
    const validatedSize = validSizes.includes(imageSize) ? imageSize : '2K';

    // Model selection: gemini-3-pro-image-preview as requested in feature block
    // with graceful fallback to gemini-3-pro-image or gemini-3.1-flash-image
    let response: any = null;
    const modelsToTry = ['gemini-3-pro-image-preview', 'gemini-3-pro-image', 'gemini-3.1-flash-image'];

    let lastError: any = null;
    for (const modelName of modelsToTry) {
      try {
        response = await ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              {
                text: `${prompt}. High resolution brand identity design, minimalist vector emblem, clean lines, professional branding portfolio style, vector graphic art, crisp geometric shapes, solid background without clutter, ultra high quality logo mark.`,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio as any,
              imageSize: validatedSize as any,
            },
          },
        });
        if (response) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} attempt failed:`, err?.message || err);
      }
    }

    if (!response) {
      throw lastError || new Error('Image generation failed across models.');
    }

    let imageUrl: string | null = null;
    const candidateParts = response.candidates?.[0]?.content?.parts || [];
    for (const part of candidateParts) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType || 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageUrl) {
      return res.status(502).json({ error: 'No image data returned from generation model.' });
    }

    res.json({ success: true, imageUrl, imageSize: validatedSize });
  } catch (error: any) {
    console.error('Error generating image:', error);
    res.status(500).json({ error: error.message || 'Image generation failed.' });
  }
});

// API: Multi-turn Chatbot with Gemini Brand Consultant
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, brandContext, model = 'gemini-3.5-flash' } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const ai = getAi();

    // Select model based on feature block guidelines:
    // gemini-3.1-pro-preview for complex tasks, gemini-3.5-flash for general, gemini-3.1-flash-lite for fast
    const allowedModels = ['gemini-3.1-pro-preview', 'gemini-3.5-flash', 'gemini-3.1-flash-lite'];
    const chosenModel = allowedModels.includes(model) ? model : 'gemini-3.5-flash';

    const brandSummary = brandContext ? `
Current Active Brand Bible:
- Company Name: ${brandContext.companyName}
- Industry: ${brandContext.industry}
- Aesthetic Theme: ${brandContext.aestheticTheme}
- Mission: ${brandContext.voice?.missionPolished || brandContext.rawMissionInput}
- Vision: ${brandContext.voice?.visionStatement}
- Tagline: ${brandContext.voice?.taglines?.primary}
- Palette: ${(brandContext.palette || []).map((c: any) => `${c.role}: ${c.name} (${c.hex})`).join(', ')}
- Typography: Headers: ${brandContext.typography?.headerFont?.name}, Body: ${brandContext.typography?.bodyFont?.name}
- Archetype: ${brandContext.voice?.archetype?.primary}
` : 'No brand loaded yet.';

    const systemInstruction = `You are a world-class Executive Brand Director and Senior Identity Consultant at a premier global branding agency.
Your role is to advise the user on every aspect of their brand identity:
- Refining mission and vision statements
- Providing copy variants for ad campaigns, social launches, and packaging
- Suggesting color palette adjustments or explaining color psychology
- Recommending typography pairings and visual direction
- Writing taglines, pitch decks, elevator pitches, and brand storytelling
- Explaining how to apply the brand across digital interfaces, physical merchandise, and packaging.

Context:
${brandSummary}

Guidelines:
1. Provide actionable, concise, expert recommendations with high aesthetic taste.
2. Structure your replies with clean formatting, bullet points, and high clarity.
3. At the end of your reply, you may offer 2-3 brief suggested next prompt ideas.`;

    // Convert messages to GenAI contents format
    // Filter out system or empty messages
    const validHistory = messages.filter((m: any) => m.content && (m.role === 'user' || m.role === 'model'));

    const contents = validHistory.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: chosenModel,
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I'm here to help refine your brand strategy. What would you like to explore?";

    // Extract quick suggested action buttons if applicable
    const suggestions: string[] = [];
    if (reply.includes('1.') || reply.includes('•') || reply.length > 200) {
      suggestions.push('Draft 3 Instagram launch captions', 'Suggest 5 packaging slogans', 'Analyze accessibility & WCAG contrast');
    }

    res.json({ success: true, reply, modelUsed: chosenModel, suggestedActions: suggestions });
  } catch (error: any) {
    console.error('Error in brand chat:', error);
    res.status(500).json({ error: error.message || 'Chat request failed.' });
  }
});

// Vite Middleware for SPA development & static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brand Identity Generator server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
