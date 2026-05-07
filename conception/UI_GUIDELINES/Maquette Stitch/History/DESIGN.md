---
name: Precision Utility
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#7e3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-base:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 2rem
  gutter: 1.5rem
  sidebar-width: 260px
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 1.5rem
---

## Brand & Style

This design system is built on the principles of **Functional Minimalism**. It prioritizes clarity and speed, evoking an emotional response of focus, reliability, and calm productivity. Drawing inspiration from industry leaders like Linear and Vercel, the aesthetic avoids decorative elements in favor of structural integrity and rhythmic whitespace.

The visual language communicates "Utility-Grade Elegance"—it is a professional tool that feels premium yet stays out of the user's way. The interface uses high-contrast typography and subtle depth to guide the user through time-tracking workflows without cognitive overload.

## Colors

The palette is anchored by a **Neutral Base** using the Slate scale to provide a cooler, more sophisticated feel than standard grays. The background architecture uses `Slate-50` and `White` to create distinct content areas.

**Indigo-600** serves as the primary action color, providing a confident and recognizable focal point for buttons and active states. Success and danger tones are desaturated and used sparingly, often paired with light background washes to maintain the minimalist aesthetic while providing clear semantic feedback.

## Typography

The design system utilizes **Inter** for its exceptional readability in data-heavy environments. The typographic hierarchy is strict: 
- **Headlines** use semi-bold weights and tight letter-spacing to feel modern and "compact."
- **Body text** is set at 14px for optimal information density, common in SaaS dashboards.
- **Labels** use a slightly smaller, tracked-out uppercase style to differentiate metadata from primary content.

Line heights are optimized for a clean, vertical rhythm, ensuring that lists of time entries and reports remain legible even at high densities.

## Layout & Spacing

The layout follows a **Fixed Sidebar + Fluid Content** model. This provides a stable anchor for navigation while allowing data tables and time-tracking charts to expand to the user's screen width.

The spacing system is strictly 8pt-grid based (Tailwind compatible). Generous internal padding (2rem) is applied to main content areas to prevent the UI from feeling claustrophobic. Components are grouped using a "stack" philosophy, where consistent vertical spacing (`stack-md`) creates a predictable rhythm between cards and sections.

## Elevation & Depth

This design system uses **Tonal Layering** supplemented by **Ambient Shadows** to create a sense of organized depth. 

- **Surface 0 (Background):** `Slate-50`. The canvas.
- **Surface 1 (Cards/Sidebar):** `White` with a 1px border in `Slate-200`.
- **Surface 2 (Popovers/Modals):** `White` with a double-layered shadow—one soft ambient blur (15px) and one sharp stroke-like shadow (2px) to define the edge.

Shadows are never pure black; they use a Slate-900 tint at very low opacity (4-8%) to ensure they feel integrated into the "light" environment.

## Shapes

The shape language is defined by **Soft Geometric Corners**. A standard radius of `8px` (0.5rem) is used for inputs and small buttons, while larger containers like cards and modals utilize `12px` (0.75rem). 

This subtle rounding balances the professional, grid-heavy layout with a touch of modern approachability. Borders are kept consistently thin at 1px to maintain the minimalist feel.

## Components

### Buttons
Primary buttons use the Indigo-600 fill with white text. Secondary buttons use a white fill with a Slate-200 border. Transitions should be a subtle color shift (0.2s ease).

### Cards
Cards are the primary container for time data. They feature a white background, 1px Slate-200 border, and the `rounded-lg` (12px) radius. Internal padding is generous (24px) to ensure data doesn't feel cramped.

### Input Fields
Inputs use a white background with a 1px Slate-200 border. On focus, the border shifts to Indigo-600 with a subtle Indigo halo (ring). Placeholder text is set in Slate-400.

### Sidebar Navigation
The sidebar uses a slightly darker neutral or a very clean white-on-white tonal approach. Active states are indicated by a vertical Indigo-600 "pill" marker on the left and a subtle Slate-100 background tint for the entire row.

### Chips/Tags
Used for "Project" or "Status" labels. These are rendered with a light background wash (e.g., `Indigo-50`) and matching text (`Indigo-600`), using a full pill radius for distinct visual separation from buttons.