---
name: Cyber-Minimalist Technical Portfolio
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#ebb2ff'
  on-secondary: '#520072'
  secondary-container: '#b600f8'
  on-secondary-container: '#fff6fc'
  tertiary: '#f3f6ff'
  on-tertiary: '#213145'
  tertiary-container: '#cadbf5'
  on-tertiary-container: '#506076'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ebb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  h2:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  mono-label:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 80px
  gutter: 24px
  margin: auto
  max_width: 1280px
---

## Brand & Style

This design system is built for a high-end technical portfolio, prioritizing precision, modularity, and depth. The brand personality is "The Expert Architect"—someone who masters complex systems and presents them with crystalline clarity.

The style merges **Minimalism** with **Glassmorphism**. It utilizes a strict structural grid and clean borders to establish a "technical" feel, while employing subtle translucent layers and vibrant accent glows to provide a futuristic, high-end digital aesthetic. The goal is to evoke an emotional response of trust, sophistication, and cutting-edge capability.

## Colors

The palette is anchored in a deep charcoal and slate foundation to ensure maximum code readability and reduced eye strain. 

- **Primary (Electric Blue):** Used for primary actions, terminal prompts, and critical success states.
- **Secondary (Neon Purple):** Used for decorative accents, hover states, and to differentiate "Full-Stack" logic (e.g., distinguishing between Frontend/Blue and Backend/Purple).
- **Neutral/Backgrounds:** We use a tiered system of darks. `#0A0A0C` for the base layer and `#161B22` for elevated cards and containers.
- **Accents:** Vibrant gradients should be used sparingly as "glow" effects behind key glass containers or as thin linear strokes.

## Typography

This design system utilizes a pairing of **Space Grotesk** and **Inter**. 

Space Grotesk provides the "technical" soul of the design; its geometric quirks feel engineered rather than drawn. It is reserved for headlines, buttons, and "meta" labels (like version numbers or tags). 

Inter is used for body copy and descriptions to ensure maximum legibility at all sizes. For a "full-stack" feel, use a monospaced font (like the built-in system mono) specifically for code snippets or technical specifications, ensuring it aligns with the vertical rhythm of the Inter body text.

## Layout & Spacing

This design system uses a **Fixed Grid** model. Content is centered within a 1280px container on desktop. 

The layout relies on a 12-column grid with 24px gutters. Spacing follows a base-4 scale to maintain a tight, mathematical rhythm. Vertical rhythm is critical: use large `xxl` gaps between major sections to emphasize the "clean" aesthetic. Use smaller `md` or `lg` padding inside cards to keep technical information feeling compact and precise.

## Elevation & Depth

Elevation is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows.

- **Level 0 (Background):** Deepest charcoal (`#0A0A0C`).
- **Level 1 (Card/Surface):** Slate grey (`#161B22`) with a 1px solid border at 10% white opacity.
- **Level 2 (Active/Floating):** Use backdrop-blur (12px to 20px) on surfaces with a semi-transparent background (`rgba(22, 27, 34, 0.7)`). 
- **Accent Depth:** Add a faint "inner glow" using a secondary color gradient stroke (1px) for high-priority elements. Shadows should be ultra-diffuse and tinted with the primary blue (`rgba(0, 240, 255, 0.05)`) to feel like light emission rather than physical weight.

## Shapes

To maintain a "technical and precise" feel, we use **Soft** roundedness. 

Standard components use a `4px` (0.25rem) radius. Large containers or featured project cards may use up to `8px` (0.5rem). Avoid fully rounded "pill" shapes except for very small status indicators or tags. The sharp-but-not-harsh corners mimic modern hardware and IDE interfaces.

## Components

- **Buttons:** Primary buttons use a solid Electric Blue background with dark slate text. Secondary buttons use a ghost style: a 1px border with a neon-purple hover state and a subtle outer glow.
- **Chips/Tags:** Use a monospaced font in all-caps. Backgrounds should be a low-opacity version of the accent color (e.g., `rgba(0, 240, 255, 0.1)`) with a matching border.
- **Cards:** Project cards should feature a subtle 1px border. On hover, the border color should shift from neutral slate to the primary accent color.
- **Input Fields:** Maintain a technical feel with 1px borders and no background fill until focused. On focus, add a "glow" shadow and change the border to Electric Blue.
- **Terminal Component:** A custom component for this portfolio. Use a dark, glassmorphic header with "window controls" (red, yellow, green) and a monospaced font for displaying tech stacks or bio info.
- **Glass-Nav:** A sticky top navigation bar with a heavy backdrop-blur and a bottom border that spans the width of the viewport.