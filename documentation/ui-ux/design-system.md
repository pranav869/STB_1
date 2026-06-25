# Singapore Tour Booking — Design System

This document details the definitive design language, styling tokens, UI patterns, and interactive component architectures for the **Singapore Tour Booking (STB)** platform. It maps out how raw parameters combine to generate premium, high-contrast, beautiful, and accessible user interfaces.

---

## 🎨 Color System

The platform uses a curated luxury color scheme centered on slate, deep navy, and premium marigold accents.

| Token Name | Hex Value | CSS Variable Reference | Ideal Application |
| :--- | :--- | :--- | :--- |
| **Luxury Marigold** | `#E9A23B` | `--color-accent` / `text-accent` | Primary focus accents, checkboxes, high-end buttons, eyebrows, highlight ratings |
| **Slate Ash Base** | `#0a1128` | `--color-slate-900` | Floating header glass base, main premium panels, overlay layers |
| **Dark Navy Text** | `#1E293B` | `--color-slate-800` | Bold headings, card main copy, subheadings |
| **Warm Sand Light** | `#FFF5E6` | `--color-accent-light` | Accent badge containers, selected item backdrops, minor action states |
| **Platform Dark Blue** | `#0B1A3A` | `--color-brand-navy` | Core dark backgrounds, admin footer bands, structural sub-navs |
| **Lighter Slate** | `#F8FAFC` | `--color-stb-gray-bg` | Dashboard row panels, secondary tables, body backup fields |
| **Clean White** | `#FFFFFF` | `--color-white` | Body background, input spaces, primary elements |

---

## ✍️ Typography

The typography strategy pairs a warm, luxury editorial serif with a high-performance sans-serif for clean readability.

- **Primary Display Font**: `"Playfair Display"`, serif. Represents heritage, top-tier service, and editorial hospitality.
- **Primary Body Font**: `"Inter"`, sans-serif. Represents modern usability, clarity, and precise alphanumeric representation.
- **Alphanumeric & Status Font**: `"JetBrains Mono"`, monospace. Used for invoice tracking IDs, flight status tags, and log times.

### Styling Presets

```css
/* Display Titles */
.heading-display-large {
  font-family: "Playfair Display", serif;
  font-size: 3rem; /* 48px */
  line-height: 1.1;
  font-weight: 400;
  letter-spacing: -0.02em;
}

/* Section Titles */
.heading-section {
  font-family: "Playfair Display", serif;
  font-size: 2.25rem; /* 36px */
  font-weight: 500;
  letter-spacing: -0.01em;
}

/* User Interface Labels - Highly legible */
.ui-label-semibold {
  font-family: "Inter", sans-serif;
  font-size: 0.875rem; /* 14px */
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* Body Prose */
.body-paragraph {
  font-family: "Inter", sans-serif;
  font-size: 1rem; /* 16px */
  line-height: 1.625;
  color: #475569;
}
```

---

## 📐 Spacing Scale & Grid System

We avoid "cluttered, robotically identical padding" by using a rhythm of generous negative space and tight structured layouts.

- **4px / `0.25rem`**: Absolute tightest, used between status circles and labels.
- **8px / `0.5rem`**: Minor card sub-spacings.
- **16px / `1rem`**: Internal input padding, standard card padding list gaps.
- **24px / `1.5rem`**: Dashboard card interior, list item boundaries.
- **40px / `2.5rem`**: Side panel margins, responsive columns gutter.
- **80px / `5rem`**: Generous desktop top/bottom margins, separating content groups.

### Layout Grids
- **Full View Container**: `w-full max-w-7xl mx-auto px-4 md:px-10`
- **Dashboard Grid**: `grid grid-cols-1 lg:grid-cols-12 gap-8`
  - *Main block*: `lg:col-span-8`
  - *Sidebar block*: `lg:col-span-4`
- **Catalog Cards**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`

---

## 🎛️ Interactive Component Specifications

### 1. Buttons

- **Primary Action (Brand Accent)**:
  - *Idle*: `bg-[#E9A23B] text-black font-bold py-3 px-6 rounded-md transition-all`
  - *Hover*: `opacity-95 shadow-md scale-[1.01]`
  - *Disabled*: `opacity-50 cursor-not-allowed`
- **Luxury Glass Action**:
  - *Idle*: `bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium py-2.5 px-6 rounded-full transition-all duration-300 backdrop-blur-md`
- **Secondary Neutral**:
  - *Idle*: `bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 transition-colors`

### 2. Form Inputs
- **Base Style**: `h-12 w-full rounded-md border border-slate-200 bg-white px-4 text-sm text-slate-800 focus:border-[#E9A23B] focus:ring-1 focus:ring-[#E9A23B] transition-shadow duration-150 outline-none`
- **Focus Indicator**: Deepen text and raise border-color securely. Use smooth 100ms fade.
- **Validation Failure State**: Red outline border `border-red-500` and minor helper label beneath in `text-red-500 text-xs`.

### 3. Glassmorphism Card Panels
- **Style Definition**: Rounded rectangles presenting transparency and physical depth.
- **CSS Setup**:
  ```tailwind
  /* Glass Card */
  bg-[#0a1128]/60 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]
  ```
- **Shading Treatment**: Features internal highlight matching `shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]`.

### 4. Dynamic Tables & Rows
- **Header Rows**: Rounded gray bars with text-uppercase small text.
- **Hover Rows**: Smooth hover fade `hover:bg-slate-50/70 transition-colors duration-150`.
- **Badges**: Active (`bg-green-50 text-green-700`), Pending (`bg-yellow-50 text-yellow-700`), Cancelled (`bg-red-50 text-red-700`).

---

## 🔍 Icons & Assets

- **Icon Set**: **Lucide-React** imports exclusively.
  - *Search / Filters*: `Search`, `SlidersHorizontal`, `Filter`
  - *Fleet*: `Car`, `Sliders`, `Gauge`, `User`, `Check`
  - *Logistics*: `Calendar`, `Clock`, `Plane`, `MapPin`
  - *Controls*: `ChevronRight`, `ChevronDown`, `Plus`, `X`, `LogOut`
- **Image Assets**: Standard images must pass Referrer Policy checks: `referrerPolicy="no-referrer"`.
- **Placeholder Rule**: All placeholders are premium, high-contrast cityscapes (Singapore skyline) or vehicles. Avoid stock photo icons.

---

## ⚡ Animations & Motion Guidelines

Motion must stay functional and never distract. Powered by **framer-motion** (`motion/react`).

- **Route Transitions**: Standard fade-in with slide up.
  - *Properties*: `initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }}`
- **Micro-Interactions**: Hovering over interactive cards raises them on the y-axis.
  - *Hover Style*: `hover:-translate-y-1 hover:shadow-lg transition-all duration-200`
- **Drawer Slide**: Mobile navigation panels slide in from the top with `duration-300`, leveraging smooth spring dampening.

---

## 🖥️ Responsive Breakpoints
Our design system scales fluidly using standard Tailwind parameters:
- **Mobile (`< 640px`)**: Single column layout, touch target size $\ge$ 44px. Full-bleed spacing triggers.
- **Tablet (`sm` to `md`, `640px` – `1024px`)**: Dual columns, floating components reduce margin-to-edge scales.
- **Desktop (`lg` to `xl`, `1024px` – `1280px`)**: Full multi-column grid, persistent main columns, maximum width restrictions of `max-w-7xl` to maintain ideal line length.

---

## ♿ Accessibility (a11y) Standards

- **Color Contrast**: Main text files adhere strictly to WCAG AA Standards carrying a $\ge$ 4.5:1 contrast ratio against backdrops.
- **Key Navigation**: Fully focusable inputs, drawers, and action items with bold keyboard focus outlines (`focus-visible:ring-2 focus-visible:ring-accent`).
- **Touch Areas**: Minimum sizing of $44\,\text{px} \times 44\,\text{px}$ on mobile components, preventing misclicks.
- **ARIA Annotations**: Sighted labels pair with semantic descriptors where icons are used without accompanying text variables.
