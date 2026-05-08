---
name: Premium Café SaaS
colors:
  surface: '#faf9f7'
  surface-dim: '#dadad8'
  surface-bright: '#faf9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f1'
  surface-container: '#efeeec'
  surface-container-high: '#e9e8e6'
  surface-container-highest: '#e3e2e0'
  on-surface: '#1a1c1b'
  on-surface-variant: '#4d4540'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#7f756f'
  outline-variant: '#d1c4bd'
  surface-tint: '#665c57'
  primary: '#241d19'
  on-primary: '#ffffff'
  primary-container: '#3a322d'
  on-primary-container: '#a69a93'
  inverse-primary: '#d1c4bd'
  secondary: '#79573a'
  on-secondary: '#ffffff'
  secondary-container: '#ffd1ad'
  on-secondary-container: '#79583b'
  tertiary: '#231e17'
  on-tertiary: '#ffffff'
  tertiary-container: '#39332b'
  on-tertiary-container: '#a49b90'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eee0d8'
  primary-fixed-dim: '#d1c4bd'
  on-primary-fixed: '#211a16'
  on-primary-fixed-variant: '#4e4540'
  secondary-fixed: '#ffdcc1'
  secondary-fixed-dim: '#eabe9a'
  on-secondary-fixed: '#2d1601'
  on-secondary-fixed-variant: '#5e4025'
  tertiary-fixed: '#ece1d5'
  tertiary-fixed-dim: '#cfc5b9'
  on-tertiary-fixed: '#201b14'
  on-tertiary-fixed-variant: '#4c463d'
  background: '#faf9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e3e2e0'
typography:
  display-xl:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  h2:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  margin-page: 64px
  section-padding: 120px
---

## Brand & Style
This design system is built on the intersection of high-end hospitality and modern operational efficiency. The brand personality is poised, welcoming, and meticulous, mirroring the experience of a luxury café. It utilizes a **Minimalist** approach with **Tactile** undertones to evoke a sense of physical quality and calm.

The visual narrative focuses on "Apple-level" precision—perfectly balanced layouts, excessive whitespace to reduce cognitive load, and a color story that feels organic yet curated. The goal is to move away from traditional "cold" tech aesthetics toward a "warm" luxury atmosphere that respects the restaurateur's craft.

## Colors
The palette is rooted in the rich, organic tones of the café experience. 
- **Dark Espresso (#3A322D)**: Used for primary typography and deep grounding elements. It replaces pure black to maintain warmth.
- **Accent Gold (#C9A07E)**: Reserved for high-value actions, subtle highlights, and premium signifiers.
- **Soft Beige (#EFE4D8)**: Used for secondary surfaces, borders, and subtle structural divisions.
- **Background (#FCFBF9)**: A warm, off-white "parchment" base that prevents eye strain and feels more premium than stark white.
- **White (#FFFFFF)**: Used exclusively for elevated cards and high-contrast UI components to create a sense of "layered paper."

## Typography
The typography strategy employs a classic serif/sans-serif pairing to communicate both heritage and modern technology. 

**Playfair Display** provides the editorial "menu" feel for large headlines, emphasizing the luxury aspect. **Plus Jakarta Sans** is used for all functional UI elements, body copy, and navigation to ensure maximum readability and a clean, approachable tech feel. Letter spacing is slightly expanded for labels to enhance the "boutique" aesthetic.

## Layout & Spacing
This design system utilizes a **Fixed Grid** layout within a 1280px container to maintain editorial control over line lengths and image placement. 

The spacing rhythm is intentional and generous. Section vertical padding is set high (120px+) to allow the content to breathe, mirroring the "open floor" plan of a luxury restaurant. Components are grouped using an 8px base grid, but the system prioritizes "wide" margins over dense information clusters to maintain a sense of calm.

## Elevation & Depth
Depth is achieved through **Tonal Layers** and **Ambient Shadows** rather than heavy gradients. 

The background (#FCFBF9) acts as the base. Interactive cards use White (#FFFFFF) with an extremely soft, diffused shadow (15% opacity of the Espresso color, 40px blur, 10px Y-offset). This creates a "hovering" effect as if sheets of premium paper are placed on a wooden table. Subtle 1px borders in Soft Beige (#EFE4D8) are used to define boundaries without adding visual noise.

## Shapes
Geometry is defined by high-radius curves that suggest comfort and organic flow. A standard corner radius of **24px** is applied to primary cards and containers, while buttons and chips utilize **pill-shaped** (fully rounded) geometry. This softness contrasts with the sharp, elegant serifs of the typography, creating a balanced, modern-classic aesthetic.

## Components
- **Buttons**: Primary buttons are pill-shaped with the Dark Espresso background and White text. Secondary buttons use a Soft Beige fill or Gold outline.
- **Input Fields**: Minimalist design with a Soft Beige bottom border or a subtle 24px rounded background in White. Focus states transition the border to Gold.
- **Cards**: Large 24px-32px corner radius, White background, and soft ambient shadows. Used to highlight "Menu Management" or "Analytics" features.
- **Chips/Badges**: Small, pill-shaped elements with a Gold tint (#C9A07E at 10% opacity) and Gold text for statuses.
- **Navigation**: Transparent background with a "Blur" effect on scroll, using thin Soft Beige separators.
- **Specialty Component (The "Menu Item")**: A list-style component featuring Playfair Display titles and Plus Jakarta Sans descriptions, separated by a light dotted line, mimicking a physical high-end menu.