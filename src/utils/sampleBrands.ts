import { BrandBible } from '../types';

export const SAMPLE_BRANDS: BrandBible[] = [
  {
    id: 'sample-nordic-botanicals',
    createdAt: Date.now() - 3600000,
    companyName: 'Lichen & Stone',
    industry: 'Organic Skincare & Holistic Apothecary',
    rawMissionInput: 'Harvest wild arctic flora and regenerative coastal sea minerals to restore circadian cellular skin health without synthetic additives or greenwashing.',
    aestheticTheme: 'Nordic Minimalist, Earthy Terracotta & Moss, Timeless Botanical',
    imageResolution: '2K',
    version: '1.0.0',
    marks: [
      {
        id: 'primary-logo',
        title: 'Primary Identity Lockup',
        type: 'Horizontal Wordmark + Organic Crest',
        description: 'The foundational brand signature for all high-visibility applications, packaging hero banners, and editorial mastheads.',
        usageRules: [
          'Maintain minimum 24px exclusion zone around all outer edges.',
          'Never stretch, skew, or apply drop shadows.',
          'Use dark forest green on light backgrounds; cream white on forest green.'
        ],
        promptUsed: 'Minimalist luxury organic skincare primary logo, stylized arctic lichen crest with clean serif typography, vector clean aesthetic, pure solid white background, high end Scandinavian design studio portfolio',
        aspectRatio: '1:1',
        svgFallbackShape: 'organic-crest'
      },
      {
        id: 'secondary-mark',
        title: 'Secondary Roundel Mark',
        type: 'Circular Seal & Stamp',
        description: 'Used for product lid seals, packaging stamps, wax impressions, and certificate badges.',
        usageRules: [
          'Ideal for circular assets between 32px and 120px.',
          'Always preserve circular vector aspect ratio.'
        ],
        promptUsed: 'Circular apothecary botanical seal emblem, stamped minimalist lichen leaf motif with Nordic clean borders, flat vector style on crisp white background',
        aspectRatio: '1:1',
        svgFallbackShape: 'abstract-badge'
      },
      {
        id: 'submark',
        title: 'Submark & Monogram',
        type: 'Interlocking Monogram',
        description: 'Compact shorthand identity for favicon, mobile headers, and embroidered garment tags.',
        usageRules: [
          'Used at small scales below 48px where full wordmark loses clarity.',
          'Do not place next to full logo.'
        ],
        promptUsed: 'Minimalist luxury monogram L and S interlocking with subtle organic leaf curve, geometric clean vector, white background',
        aspectRatio: '1:1',
        svgFallbackShape: 'geometric-minimal'
      },
      {
        id: 'app-icon',
        title: 'App & Social Avatar',
        type: 'App Icon Tile',
        description: 'Curated 1:1 square asset with subtle depth for iOS / Android launcher icons and social media profiles.',
        usageRules: [
          'High contrast mark centered with 20% safe zone padding.',
          'Compatible with dark and light OS backgrounds.'
        ],
        promptUsed: 'App icon square format for botanical luxury skincare brand, deep moss green background with golden bronze organic lichen icon, sleek modern minimalism',
        aspectRatio: '1:1',
        svgFallbackShape: 'tech-monogram'
      }
    ],
    palette: [
      {
        id: 'c1',
        name: 'Arctic Pine',
        hex: '#1E382B',
        rgb: 'rgb(30, 56, 43)',
        role: 'Dominant',
        usageNote: 'Primary brand grounding color. Dominates 60% of brand visual assets, outer carton packaging, and header accents.',
        distribution: 60,
        contrastOnWhite: 11.2,
        contrastOnDark: 1.8,
        isAccessibleOnLight: true,
        isAccessibleOnDark: false
      },
      {
        id: 'c2',
        name: 'Terracotta Dune',
        hex: '#B86A4C',
        rgb: 'rgb(184, 106, 76)',
        role: 'Secondary',
        usageNote: 'Supporting warmth color representing earth minerals. Used for secondary titles, ingredient callouts, and sub-headers (30%).',
        distribution: 30,
        contrastOnWhite: 4.8,
        contrastOnDark: 4.3,
        isAccessibleOnLight: true,
        isAccessibleOnDark: false
      },
      {
        id: 'c3',
        name: 'Nordic Sun Ochre',
        hex: '#D99B4B',
        rgb: 'rgb(217, 155, 75)',
        role: 'Accent',
        usageNote: 'Energetic solar accent. Used strictly for CTAs, gold foil embossing, and key action triggers (10%).',
        distribution: 10,
        contrastOnWhite: 2.3,
        contrastOnDark: 8.9,
        isAccessibleOnLight: false,
        isAccessibleOnDark: true
      },
      {
        id: 'c4',
        name: 'Basalt Charcoal',
        hex: '#181C1A',
        rgb: 'rgb(24, 28, 26)',
        role: 'Dark Neutral',
        usageNote: 'Primary body text and deep contrast backgrounds. Ensures maximum WCAG AAA reading comfort.',
        distribution: 0,
        contrastOnWhite: 15.6,
        contrastOnDark: 1.3,
        isAccessibleOnLight: true,
        isAccessibleOnDark: false
      },
      {
        id: 'c5',
        name: 'Linen Alabaster',
        hex: '#FAF7F2',
        rgb: 'rgb(250, 247, 242)',
        role: 'Light Neutral',
        usageNote: 'Canvas background for web pages, packaging negative space, and unbleached cotton textures.',
        distribution: 0,
        contrastOnWhite: 1.1,
        contrastOnDark: 14.8,
        isAccessibleOnLight: false,
        isAccessibleOnDark: true
      }
    ],
    typography: {
      headerFont: {
        name: 'Playfair Display',
        category: 'serif',
        weights: [500, 600, 700, 900],
        googleFontUrlParam: 'Playfair+Display',
        fallback: 'Georgia, serif',
        sampleText: 'Wild Circadian Potency from Arctic Soil.',
        styleDescription: 'High-contrast editorial serif delivering timeless artisanal authority.'
      },
      bodyFont: {
        name: 'Plus Jakarta Sans',
        category: 'sans-serif',
        weights: [400, 500, 600, 700],
        googleFontUrlParam: 'Plus+Jakarta+Sans',
        fallback: 'system-ui, sans-serif',
        sampleText: 'We formulate our restorative serums with pure coastal kelp, cloudberry seed oil, and glacial minerals harvested under strict bio-ethical stewardship.',
        styleDescription: 'Contemporary geometric sans with open apertures for effortless micro-legibility.'
      },
      accentFont: {
        name: 'Newsreader',
        category: 'serif',
        weights: [400, 600],
        googleFontUrlParam: 'Newsreader',
        fallback: 'Georgia, serif',
        sampleText: 'Bio-Certified Arctic Elixirs',
        styleDescription: 'Warm, poetic humanist italics for testimonials and formulation notes.'
      },
      pairingRationale: 'Balances the venerable craftsmanship of Playfair Display with the clean clinical transparency of Plus Jakarta Sans.',
      aestheticMood: 'Quiet Luxury, Tactile Craft, Bio-Clinical Purity',
      typeScale: {
        display: { size: '3.75rem (60px)', weight: '700 Bold', lineHeight: '1.1', tracking: '-0.02em' },
        h1: { size: '2.5rem (40px)', weight: '700 Bold', lineHeight: '1.2', tracking: '-0.015em' },
        h2: { size: '1.75rem (28px)', weight: '600 SemiBold', lineHeight: '1.3', tracking: '-0.01em' },
        h3: { size: '1.25rem (20px)', weight: '600 SemiBold', lineHeight: '1.4', tracking: '0em' },
        bodyLarge: { size: '1.125rem (18px)', weight: '400 Regular', lineHeight: '1.65', tracking: '0em' },
        bodyRegular: { size: '1rem (16px)', weight: '400 Regular', lineHeight: '1.6', tracking: '0em' },
        caption: { size: '0.875rem (14px)', weight: '500 Medium', lineHeight: '1.5', tracking: '0.04em' }
      }
    },
    voice: {
      archetype: {
        primary: 'The Sage & The Caregiver',
        description: 'A botanical scientist grounded in ancestral earth wisdom, offering calming guidance and radical formula transparency.',
        traits: ['Poetic yet Empirical', 'Introspective', 'Unflinching Integrity', 'Grounded Warmth']
      },
      missionPolished: 'To restore skin equilibrium through bio-active arctic botanicals harvested in rhythm with coastal circadian cycles.',
      visionStatement: 'A world where skincare is treated as restorative preventative wellness, devoid of synthetic fillers and fleeting vanity trends.',
      coreValues: [
        {
          title: 'Radical Bio-Transparency',
          description: 'Every ingredient is mapped to its exact latitude and harvest season with zero undisclosed fragrance.'
        },
        {
          title: 'Circadian Equilibrium',
          description: 'Formulations work in harmony with biological cellular clocks rather than aggressively stripping natural lipids.'
        },
        {
          title: 'Regenerative Stewardship',
          description: 'We replant two wild specimens for every root harvested, leaving coastal ecosystems richer than we found them.'
        }
      ],
      tonePillars: [
        {
          trait: 'Refined & Calming',
          do: 'Use gentle, grounded language and spacious rhythmic cadence.',
          doNot: 'Use hyped exclamation marks, urgent flash sales, or anxiety-inducing anti-aging terminology.',
          exampleSentence: 'Skin responds best to patience, deep hydration, and restorative wild lipids.'
        },
        {
          trait: 'Empirical Precision',
          do: 'Reference clinical barrier tests and natural fatty acid profiles plainly.',
          doNot: 'Rely on vague wellness buzzwords like miracle cures or instant detox.',
          exampleSentence: 'Our cold-pressed cloudberry seed extract delivers 84% active linoleic acid to replenish lipid reserves.'
        },
        {
          trait: 'Tactile & Sensory',
          do: 'Evoke the scent of damp coastal pine, crisp sea spray, and unpolished volcanic stone.',
          doNot: 'Sound sterile, robotic, or overly pharmaceutical.',
          exampleSentence: 'A velvet emulsion that dissolves into skin with notes of wild cedarwood and saline mist.'
        }
      ],
      taglines: {
        primary: 'Restoration in every drop.',
        alternatives: [
          'Formulated by earth. Proven by biology.',
          'Wild arctic potency for calm skin.',
          'Purity without compromise.'
        ]
      },
      elevatorPitch: 'Lichen & Stone creates high-potency restorative skincare using wild-harvested arctic botanicals and sea minerals, giving conscious consumers clinical cellular renewal without endocrine disruptors or synthetic fillers.',
      storyNarrative: 'Born on the windswept fjords where resilient lichen thrives amid freezing salt spray, Lichen & Stone was founded on a simple truth: nature has already perfected the mechanisms of cellular adaptation. We bring this wild resilience to everyday skincare ritual.'
    }
  },
  {
    id: 'sample-cyberscale',
    createdAt: Date.now() - 7200000,
    companyName: 'Vanguard Neural',
    industry: 'Autonomous Cloud Security & Threat Intelligence',
    rawMissionInput: 'Build deterministic neural defense meshes that automatically neutralize zero-day distributed attacks across multi-cloud environments in sub-millisecond speeds.',
    aestheticTheme: 'Futuristic Cyberpunk, Electric Obsidian & High-Voltage Cyan, Technical Precision',
    imageResolution: '4K',
    version: '1.2.0',
    marks: [
      {
        id: 'primary-logo',
        title: 'Primary Vector Lockup',
        type: 'Geometric Monomark + Monospace Typography',
        description: 'The master corporate signature for developer documentation, enterprise consoles, and keynote presentations.',
        usageRules: [
          'Always preserve high contrast on dark obsidian background.',
          'Never rotate the shield node geometry.'
        ],
        promptUsed: 'Cutting edge cybersecurity primary logo, futuristic glowing geometric shield with neural circuit nodes, clean sharp technical vector style, solid dark background, ultra high resolution corporate tech brand',
        aspectRatio: '1:1',
        svgFallbackShape: 'tech-monogram'
      },
      {
        id: 'secondary-mark',
        title: 'Neural Node Badge',
        type: 'Hexagonal Shield Badge',
        description: 'Used for security compliance seals, SOC2 trust badges, and CLI terminal splash headers.',
        usageRules: [
          'Can be rendered in single-color laser cyan or etched titanium.'
        ],
        promptUsed: 'Hexagonal cyber defense badge icon, high precision geometric vector node network, minimalist tech mark on white background',
        aspectRatio: '1:1',
        svgFallbackShape: 'abstract-badge'
      },
      {
        id: 'submark',
        title: 'Kernel Submark',
        type: 'V-Chevron Hex Node',
        description: 'Compact micro-icon for status indicators, git PR checkmarks, and browser extensions.',
        usageRules: ['Legible down to 16x16 pixel rendering.'],
        promptUsed: 'Futuristic minimalist monogram V cyber shield node, clean tech vector logo, black background with neon electric cyan accent',
        aspectRatio: '1:1',
        svgFallbackShape: 'geometric-minimal'
      },
      {
        id: 'app-icon',
        title: 'Enterprise Console Icon',
        type: 'App Icon Tile',
        description: 'Launcher icon for native desktop security monitor and CLI package manager.',
        usageRules: ['Retains high-voltage gradient glow within 8px rounded corners.'],
        promptUsed: 'Sleek modern iOS app icon for high tech cloud security company, deep obsidian black background with glowing electric blue and violet neural mesh icon, hyper minimal',
        aspectRatio: '1:1',
        svgFallbackShape: 'tech-monogram'
      }
    ],
    palette: [
      {
        id: 'v1',
        name: 'Electric Cyan',
        hex: '#00F0FF',
        rgb: 'rgb(0, 240, 255)',
        role: 'Dominant',
        usageNote: 'Primary technical glow and threat indicator highlight (60% visual identity).',
        distribution: 60,
        contrastOnWhite: 1.4,
        contrastOnDark: 13.9,
        isAccessibleOnLight: false,
        isAccessibleOnDark: true
      },
      {
        id: 'v2',
        name: 'Hyperdrive Violet',
        hex: '#7928CA',
        rgb: 'rgb(121, 40, 202)',
        role: 'Secondary',
        usageNote: 'Secondary computational gradient and telemetry graph visualization tone (30%).',
        distribution: 30,
        contrastOnWhite: 8.6,
        contrastOnDark: 2.4,
        isAccessibleOnLight: true,
        isAccessibleOnDark: false
      },
      {
        id: 'v3',
        name: 'Signal Coral',
        hex: '#FF0055',
        rgb: 'rgb(255, 0, 85)',
        role: 'Accent',
        usageNote: 'Critical anomaly alerts, urgent security notifications, and high-impact CTAs (10%).',
        distribution: 10,
        contrastOnWhite: 4.6,
        contrastOnDark: 4.5,
        isAccessibleOnLight: true,
        isAccessibleOnDark: true
      },
      {
        id: 'v4',
        name: 'Obsidian Void',
        hex: '#0B0F19',
        rgb: 'rgb(11, 15, 25)',
        role: 'Dark Neutral',
        usageNote: 'Base dark canvas for all terminal dashboards, developer consoles, and enterprise reports.',
        distribution: 0,
        contrastOnWhite: 18.2,
        contrastOnDark: 1.1,
        isAccessibleOnLight: true,
        isAccessibleOnDark: false
      },
      {
        id: 'v5',
        name: 'Titanium Ice',
        hex: '#F0F4F8',
        rgb: 'rgb(240, 244, 248)',
        role: 'Light Neutral',
        usageNote: 'High contrast text and clean inverted print documentation background.',
        distribution: 0,
        contrastOnWhite: 1.1,
        contrastOnDark: 16.5,
        isAccessibleOnLight: false,
        isAccessibleOnDark: true
      }
    ],
    typography: {
      headerFont: {
        name: 'Space Grotesk',
        category: 'sans-serif',
        weights: [500, 600, 700],
        googleFontUrlParam: 'Space+Grotesk',
        fallback: 'Helvetica, sans-serif',
        sampleText: 'Autonomous Cloud Defense at Kernel Speed.',
        styleDescription: 'Precision engineered grotesque font with subtle monospace proportions.'
      },
      bodyFont: {
        name: 'Inter',
        category: 'sans-serif',
        weights: [400, 500, 600],
        googleFontUrlParam: 'Inter',
        fallback: 'system-ui, sans-serif',
        sampleText: 'Vanguard dynamically intercepts anomalous ingress vectors across multi-cluster Kubernetes deployments before packet payload execution occurs.',
        styleDescription: 'Standard-setting digital screen typeface optimized for high-density telemetry data.'
      },
      pairingRationale: 'Space Grotesk commands high-tech visionary authority while Inter provides unmatched telemetry clarity in dense code and charts.',
      aestheticMood: 'High-Velocity, Cryptographic Precision, Unstoppable Reliability',
      typeScale: {
        display: { size: '4rem (64px)', weight: '700 Bold', lineHeight: '1.05', tracking: '-0.03em' },
        h1: { size: '2.75rem (44px)', weight: '700 Bold', lineHeight: '1.15', tracking: '-0.02em' },
        h2: { size: '2rem (32px)', weight: '600 SemiBold', lineHeight: '1.25', tracking: '-0.01em' },
        h3: { size: '1.375rem (22px)', weight: '600 SemiBold', lineHeight: '1.35', tracking: '0em' },
        bodyLarge: { size: '1.125rem (18px)', weight: '400 Regular', lineHeight: '1.6', tracking: '0em' },
        bodyRegular: { size: '1rem (16px)', weight: '400 Regular', lineHeight: '1.55', tracking: '0em' },
        caption: { size: '0.875rem (14px)', weight: '500 Medium', lineHeight: '1.4', tracking: '0.03em' }
      }
    },
    voice: {
      archetype: {
        primary: 'The Magician & The Guardian',
        description: 'An omnipresent, hyper-intelligent sentinel transforming chaotic threat environments into calm mathematical certainty.',
        traits: ['Crisp & Decisive', 'Deterministic', 'Unapologetically Fast', 'Cryptographically Sound']
      },
      missionPolished: 'To eradicate cloud attack surfaces before exploitation through autonomous real-time neural mesh interception.',
      visionStatement: 'An internet where mission-critical systems operate with zero vulnerability downtime, impervious to asymmetric threats.',
      coreValues: [
        {
          title: 'Sub-Millisecond Determinism',
          description: 'We measure security response in microseconds, not post-incident triage days.'
        },
        {
          title: 'Zero Latency Overhead',
          description: 'Defense that runs in-kernel without degrading high-throughput compute performance.'
        },
        {
          title: 'Cryptographic Sovereignty',
          description: 'Telemetry stays completely encrypted within customer VPC boundaries at all times.'
        }
      ],
      tonePillars: [
        {
          trait: 'Technical Precision',
          do: 'Specify protocol layers, packet telemetry, and exact mitigation benchmarks.',
          doNot: 'Use vague marketing hand-waving or exaggerated scare tactics.',
          exampleSentence: 'Neutralized 4.2M malicious SYN flood packets in 420 microseconds across 8 global nodes.'
        },
        {
          trait: 'Commanding Decisiveness',
          do: 'State outcomes as objective, verified mathematical facts.',
          doNot: 'Sound tentative, hesitant, or overly apologetic.',
          exampleSentence: 'Your clusters are shielded. Zero vulnerabilities detected across 1,420 endpoints.'
        }
      ],
      taglines: {
        primary: 'Defend faster than light.',
        alternatives: [
          'Autonomous security for mission-critical infrastructure.',
          'Zero-day immunity in microseconds.',
          'The neural mesh that never sleeps.'
        ]
      },
      elevatorPitch: 'Vanguard Neural delivers autonomous, sub-millisecond cloud intrusion prevention for modern engineering teams, shutting down zero-day exploits across multi-cloud infrastructure before execution.',
      storyNarrative: 'Traditional security relies on retrospective incident alerts after systems have already been breached. Vanguard was built on a different thesis: defense must be faster than the attacker payload.'
    }
  }
];

export const MISSION_PRESETS: Array<{
  name: string;
  industry: string;
  theme: string;
  mission: string;
}> = [
  {
    name: 'Luminary Artisan Bakery & Cafe',
    industry: 'Food & Beverage / Hospitality',
    theme: 'Warm Golden Sun, French Craft, Modern Nostalgia',
    mission: 'Bake heritage heirloom grain sourdough and slow-fermented pastries using 100% locally milled organic flour, bringing joyful communal mornings back to neighborhood life.'
  },
  {
    name: 'Aetheria Biometrics',
    industry: 'HealthTech & Longevity',
    theme: 'Clean Pearl White, Deep Navy, Clinical Precision',
    mission: 'Empower individuals to decode their metabolic health and biological age in real-time through painless continuous cellular biosensors and personalized AI diagnostics.'
  },
  {
    name: 'Solis Nomad Gear',
    industry: 'Outdoor Apparel & Adventure',
    theme: 'High Desert Rust, Pine Slate, Ultra-Durable Performance',
    mission: 'Engineer circular, indestructible outdoor technical apparel from ocean-recycled ocean polymers, designed to withstand mountain peaks and urban commutes for decades.'
  },
  {
    name: 'Kanso Architecture Studio',
    industry: 'Interior Design & Sustainable Architecture',
    theme: 'Japanese Wabi-Sabi, Raw Oak, Concrete Minimal',
    mission: 'Create restorative, low-carbon living spaces that harmonize natural sunlight, native timber, and acoustic silence to elevate human well-being.'
  }
];
