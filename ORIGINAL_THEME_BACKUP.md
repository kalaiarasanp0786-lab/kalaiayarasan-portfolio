# Original Portfolio Theme Backup & Design System Documentation

> **Project:** Kalaiyarasan P — Biotechnology Portfolio (`kalaiyarasan-portfolio`)  
> **Backup Purpose:** Complete preservation of the existing dark biotechnology design system, tokens, typography, animations, component specifications, and page layout prior to any future redesign or modification.  
> **Repository / VCS Note:** Git is not initialized in this workspace (`fatal: not a git repository`), so `ORIGINAL_THEME_BACKUP.md` and `original-theme.css` serve as the authoritative snapshot of the original theme.

---

## 1. Original Design Analysis & Color Palette

### 1.1 Core CSS Variables (`/src/index.css`)

| Token | Exact HEX | Role |
| :--- | :--- | :--- |
| `--dark` | `#0F172A` | Primary page canvas background, dark text inside emerald primary buttons, portrait ring inner mask, timeline node center |
| `--card` | `#1E293B` | Elevated card background (Info cards, Education cards, Skills, Experience, Projects, Certifications, Achievements, Contact rows, Social icon tiles) |
| `--border` | `#334155` | Hairline borders for cards, navbar bottom border, footer top border, project domain tags |
| `--em` | `#10B981` | Primary Emerald Accent: eyebrows, active nav links, highlighted headings, primary CTA backgrounds, borders on hover, icons, SVG pattern strokes, canvas particles |
| `--em-l` | `#34D399` | Light Emerald Accent: primary CTA hover fill, typed subtitle text, company names, skill pill text, project summary label, category labels, DNA secondary strand |
| `--em-d` | `#059669` | Dark Emerald Accent: card top gradient bar end stop (`from-[#10B981] to-[#059669]`), conic portrait ring gradient stop |
| `--white` | `#FFFFFF` | Primary headings (`h1`, `h2`, `h3`), Info card titles, certification titles, text selection foreground |
| `--t2` | `#CBD5E1` | Secondary text: desktop & mobile nav links, hero subtitle, interest badges, project summary body, certification skills bullets, contact row values |
| `--t3` | `#94A3B8` | Muted copy: section paragraphs, metadata, experience bullets, project descriptions, achievement descriptions, footer text |

### 1.2 Surface Tints, Overlays & Alpha Variants

| Usage | Value / Formula | Applied Where |
| :--- | :--- | :--- |
| Navbar Background | `#0F172A` at `95%` opacity + `backdrop-blur-xl` | Fixed top `<nav>` (`bg-[#0F172A]/95`) |
| Mobile Nav Drawer | `#0F172A` at `99%` opacity | Mobile expanded menu (`bg-[#0F172A]/[0.99]`) |
| Subtle Section Band | `#FFFFFF` at `1.8%` opacity (`rgba(255,255,255,0.018)`) | `#skills`, `#experience` (`bg-white/[0.018]`) |
| Certifications Section Tint | `#14281E` at `30%` opacity (`rgba(20,40,30,0.30)`) | `#certifications` (`bg-[#14281E]/30`) |
| Footer Surface | `#000000` at `35%` opacity (`rgba(0,0,0,0.35)`) | `<footer>` (`bg-black/35`) |
| Cert Expanded Panel Tint | `#0F172A` at `35%` opacity | Inside expanded certification card |
| Text Selection | `#10B981` at `30%` opacity, text `#FFFFFF` | Root wrapper (`selection:bg-[#10B981]/30`) |
| Hero Radial Ambient Glows | `radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)` and `0.20` behind portrait | `#home` background & portrait halo |
| Resume Card Gradient | `linear-gradient(to bottom right, rgba(16,185,129,0.10), rgba(16,185,129,0.04))` with `1.5px solid #10B981` | `#contact` Resume Download card |
| Hero Tag & Project Badge | `bg-[#10B981]/10`, border `rgba(16,185,129,0.30)` | Hero welcome pill, Featured Project badge |
| Skill Pills | `bg-[#10B981]/[0.09]`, border `rgba(16,185,129,0.22)`, text `#34D399` | `#skills` pills |
| Year Badges & Pursuing Pill | `bg-[#10B981]/15` (year) / `bg-[#10B981]/[0.12]` (Pursuing), text `#10B981` | Experience, Achievements, Education |
| Project Summary Callout | `bg-[#10B981]/[0.06]`, border `rgba(16,185,129,0.25)` | `#projects` summary box |
| Project Highlights Drawer | `bg-[#10B981]/[0.04]`, border `rgba(16,185,129,0.15)` | `#projects` expanded `<ul>` |
| Project Domain Tags | `bg-white/[0.04]`, border `#334155`, text `#94A3B8` | `#projects` research tags |
| Project Tool Tags | `bg-[#10B981]/[0.08]`, border `rgba(16,185,129,0.25)`, text `#10B981` | `#projects` bioinformatics tools |
| Card Top Accent Strip | `linear-gradient(to right, #10B981, #059669)` (`3px` or `2.5px` height) | Experience, Projects, Achievements (`3px`), Certifications (`2.5px` on hover/expand) |

### 1.3 Shadows

- **Primary CTA / Project Button Hover:** `0 10px 30px rgba(16, 185, 129, 0.30)`
- **Certification "View Certification" Hover:** `0 8px 20px rgba(16, 185, 129, 0.28)`
- **Certification Card Hover:** `0 10px 24px rgba(16, 185, 129, 0.08)`
- **Certification Card Active/Expanded:** `0 14px 34px rgba(16, 185, 129, 0.14)`
- **Achievement Card Hover:** `0 16px 40px rgba(16, 185, 129, 0.12)`

---

## 2. Typography Specifications

### 2.1 Font Families (Google Fonts in `/index.html`)
```html
<link
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```
- **Display Serif (`.font-serif-display`):** `'Cormorant Garamond', serif` — Weights loaded: `300, 400, 400 italic, 600, 700`
- **Body Sans (`.font-sans-body` & default `body`):** `'DM Sans', sans-serif` — Weights loaded: `300, 400, 500, 600, 700`

### 2.2 Type Scale & Usage

| Element | Font Family | Size | Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero `<h1>` (`Kalaiyarasan P.`) | `Cormorant Garamond` | `clamp(2.2rem, 4vw, 3.8rem)` | `700` (`font-bold`) | `leading-[1.15]` |
| Section `<h2>` Headings | `Cormorant Garamond` | `clamp(2rem, 4vw, 3rem)` | `700` (`font-bold`) | `leading-[1.15]` |
| Resume Card `<h3>` | `Cormorant Garamond` | `1.7rem` | `700` | default |
| Project Card `<h3>` | `Cormorant Garamond` | `1.45rem` | `700` | `leading-snug` |
| Experience Role Title | `Cormorant Garamond` | `1.35rem` | `700` | default |
| Hero Typed Phrases | `Cormorant Garamond` | `1.25rem` | `400` | `min-h-[2rem]` |
| Achievement `<h3>` | `Cormorant Garamond` | `1.18rem` | `700` | default |
| Navbar Brand / Footer Brand / Edu Degree | `Cormorant Garamond` | `1.15rem` | `700` | `tracking-[0.03em]` (nav) |
| Hero Subtitle | `DM Sans` | `0.9rem` | `400` | default |
| Body Paragraphs / Info Card Titles | `DM Sans` | `0.88rem` | `400` / `600` | `leading-[1.85]`–`1.9` |
| Certification Card Title | `DM Sans` | `0.86rem` | `600` | `leading-[1.4]`, `line-clamp-3` |
| Buttons (Primary & Outline) | `DM Sans` | `0.85rem` | `700` | `whitespace-nowrap` |
| Mobile Nav Links | `DM Sans` | `0.85rem` | `500` | `tracking-[0.06em] uppercase` |
| Project / Resume / Exp Descriptions | `DM Sans` | `0.84rem`–`0.86rem` | `400` | `leading-[1.7]`–`1.85` |
| Section Eyebrows (`Who I Am`, etc.) | `DM Sans` | `0.72rem` | `600` | `tracking-[0.18em] uppercase` |
| Desktop Nav Links | `DM Sans` | `0.72rem` | `500` | `tracking-[0.06em] uppercase` |
| Skill Category Headers | `DM Sans` | `0.72rem` | `700` | `tracking-[0.14em] uppercase` |
| Badges, Year Tags, Meta Labels | `DM Sans` | `0.68rem`–`0.78rem` | `500`–`700` | `tabular-nums` on years/dates |

---

## 3. Design Tokens, Spacing & Border Radii

### 3.1 Layout & Spacing System
- **Nav Max Width:** `1200px` (`max-w-[1200px]`), height `60px` (`h-[60px]`), horizontal padding `5%`.
- **Content Container Max Width:** `1100px` (`max-w-[1100px]`), horizontal padding `5%` (`px-[5%]`).
- **Standard Section Vertical Padding:** `90px` top and bottom (`py-[90px]`).
- **Hero Section Padding:** `min-h-screen`, `pt-[80px] pb-[60px] px-[5%]`.
- **Heading Bottom Margin:** `mb-10` (`40px`) on all major sections (`mb-8` on Education subsection).
- **Scroll Offset:** Smooth scroll offsets target `y` by `-60px` to clear the fixed navbar (`el.getBoundingClientRect().top + window.scrollY - 60`). Scroll spy activates when section top `<= 80px`.

### 3.2 Border Radius Scale
- `5px` (`rounded-[5px]`): Experience & achievement year badges, project domain tags, project tool tags
- `7px` (`rounded-[7px]`): Primary emerald CTA buttons, outline buttons, "View Key Highlights" toggle, "View Certification" button
- `8px` (`rounded-lg`): Project summary callout box
- `10px` (`rounded-[10px]`): Expanded project highlights list box
- `11px` (`rounded-[11px]`): About Info cards, Contact link rows, `50px × 50px` Social icon buttons
- `12px` (`rounded-xl` / `rounded-[12px]`): Hero `🎓 B.Tech Biotechnology` badge, Education cards, "Pursuing" badge, Certification cards
- `13px` (`rounded-[13px]`): Technical Skills category cards
- `14px` (`rounded-[14px]`): Experience, Research Project, and Achievement cards
- `15px` (`rounded-[15px]`): Resume Download card
- `20px` (`rounded-[20px]`): Technical skill pills, Featured Project badge
- `9999px` (`rounded-full`): Hero welcome tag, About interest badges, portrait ring & image, decorative dot matrix dots, timeline node circles

### 3.3 Iconography & Image Styling
- **Icon Library:** `lucide-react` (`ChevronDown`, `ExternalLink`, `Download`) for interactive controls.
- **Inline Custom SVGs:** `20px × 20px` emerald (`#10B981`) brand icons for LinkedIn, Email, Instagram, and Phone in `#contact`.
- **Emoji Glyphs:** Section & card identifiers (`⚗️`, `🔬`, `🎓`, `📍`, `🧪`, `📅`, `🌿`, `🏥`, `🌍`, `🧬`, `🧫`, `📊`, `🤝`, `🏅`, `🏆`, `📄`, `📧`, `📱`, `💼`, `📸`, `▸`, `↓`).
- **Hero Portrait (`/hero-portrait.jpg`):** Circular `rounded-full object-cover object-top` with `referrerPolicy="no-referrer"`, fallback `"KP"` monogram card (`bg-[#1E293B] border-[#334155]`), surrounded by `.photo-conic-ring` (`conic-gradient(#10B981, #059669, #0F172A, #10B981)` spinning `8s linear infinite`) and radial emerald glow.

---

## 4. Reusable Component Styles & Interactions

1. **Fixed Glassmorphism Navbar (`Navbar.tsx`):**
   - `fixed top-0 inset-x-0 z-50 bg-[#0F172A]/95 backdrop-blur-xl border-b border-[#334155]`.
   - Active link state highlights in `#10B981` with a `2px` bottom border (`border-[#10B981]`).
   - Mobile hamburger animates 3 bars (`22px × 2px` white) into an `X` on click.
2. **Ambient Canvas Layer (`ParticleCanvas.tsx`):**
   - `fixed inset-0 pointer-events-none z-0 opacity-50`.
   - Draws animated vertical sinusoidal DNA double helices at `x = 60` and `x = width - 60` (plus `0.25 * width` and `0.75 * width` when `viewport > 900px`) alongside 18 floating geometric molecular shapes (benzene rings, orbital atoms, base pairs) in `#10B981` / `#34D399`.
3. **Scroll Reveal Wrapper (`Reveal.tsx`):**
   - IntersectionObserver (`threshold: 0.08`, disconnects once intersected).
   - Transitions `.reveal-item` (`opacity: 0; translateY(28px)`) to `.is-visible` over `0.7s ease` with staggered `delay-100`, `delay-200`, `delay-300`.
4. **Top-Border Accent Cards:**
   - Implemented via `before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#10B981] before:to-[#059669]`.
5. **Interactive Project Highlights Accordion (`ProjectsSection.tsx`):**
   - Multi-expand toggle button (`border-[#10B981]/30 rounded-[7px]`) with rotating `ChevronDown` revealing a disc-bulleted list (`bg-[#10B981]/[0.04]`).
6. **Single-Expand Interactive Certification Cards (`CertificationsSection.tsx`):**
   - Clicking a card opens its CSS grid-rows accordion (`grid-rows-[0fr]` -> `grid-rows-[1fr]`, `duration-200 ease-out`) showing optional category, description, bulleted `Skills Gained`, and conditional `View Certification` button (only rendered when `certificateUrl` exists).
   - Automatically collapses any previously open card, closes on `Escape`, and closes on outside mouse/touch click.
7. **Resume Download (`ContactSection.tsx`):**
   - Fetches `/resume.pdf` as a Blob and triggers download as `Kalaiyarasan_Resume.pdf`, with direct anchor fallback (`target="_blank"`).

---

## 5. Complete Page Layout Documentation (All Sections)

| # | Section (`#id`) | Background Class & Tint | Desktop Appearance | Mobile Appearance (`<768px` / `<901px`) | Responsive Behavior |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Header & Navbar** | `bg-[#0F172A]/95` + `backdrop-blur-xl`, bottom border `#334155` | Brand left (`Kalaiyarasan P.`), horizontal 8-item uppercase nav right (`gap-[1.4rem]`) | Brand left + 3-bar hamburger right (`min-[901px]:hidden`); opens full-width vertical drawer (`bg-[#0F172A]/[0.99]`) | Breakpoint at `901px` switches hamburger/drawer to horizontal links |
| 2 | **Hero (`#home`)** | `#0F172A` + `.hero-grid-bg` (`56px` grid) + emerald radial glow | 2-column grid (`1fr 420px`, `gap-12`), left-aligned text/CTAs, right-aligned `340×340` circular portrait with conic ring, `4×4` dot matrix & `🎓 B.Tech Biotechnology` badge | Single column (`order-first` puts portrait on top at `220×220`), dot matrix hidden below `sm` (`640px`), centered text & wrapped CTAs | `grid-cols-1 md:grid-cols-[1fr_420px]`, animated scroll arrow `↓` centered at bottom |
| 3 | **About Me (`#about`)** | `.bg-dna` (`60px` circle/crosshair SVG at `0.04` opacity) | 2-column grid (`md:grid-cols-2 gap-14`): 3 paragraphs + 5 pill interest badges left; 4 stacked Info cards right | Single-column stack: paragraphs + badges above Info cards | `grid-cols-1 md:grid-cols-2`; cards expand border to `#10B981` on hover |
| 4 | **Education** (within `#about`) | Inherits `.bg-dna` (`mt-16` block inside `#about`) | Vertical left emerald gradient timeline (`pl-9`) with double-ring node markers and `rounded-xl` cards | Same vertical timeline structure, degree + `Pursuing` badge wrap cleanly | `flex-wrap` on degree row prevents badge overflow |
| 5 | **Technical Skills (`#skills`)** | `.bg-helix` (`80px` helix SVG at `0.035` opacity) + `bg-white/[0.018]` | 4-column equal-height card grid (`lg:grid-cols-4 gap-5`), each holding rounded-20px emerald skill pills | 1 column (`<640px`) -> 2 columns (`sm:grid-cols-2`) -> 4 columns (`lg:grid-cols-4`) | Cards lift `-translate-y-1` and highlight `#10B981` on hover |
| 6 | **Experience (`#experience`)** | `.bg-atom` (`100px` orbital atom SVG at `0.04` opacity) + `bg-white/[0.018]` | Vertical stack (`space-y-6`) of full-width `p-8 rounded-[14px]` cards with `3px` top emerald gradient bar & right-aligned year tag | Same single-column stack; role title and year badge wrap gracefully (`flex-wrap`) | Custom `▸` emerald bullet markers (`pl-5`) |
| 7 | **Projects (`#projects`)** | `.bg-hex` (`70×80px` hexagon SVG at `0.03` opacity) | Vertical stack (`space-y-7`) of full-width `p-8 rounded-[14px]` cards with `3px` top bar, featured badge, objective, emerald summary box, expandable highlights button, domain tags, tools tags, and CTA link | Same full-width card stack; tag groups and CTA buttons wrap via `flex-wrap` | Cards lift `-translate-y-1` and highlight border `#10B981` on hover |
| 8 | **Certifications (`#certifications`)** | `.bg-dna` + `bg-[#14281E]/30` | 3-column grid (`lg:grid-cols-3 gap-4 items-start`) of `118px+` cards; clicking expands single card inline without stretching adjacent closed cards | 1 column (`<640px`) -> 2 columns (`sm:grid-cols-2`) -> 3 columns (`lg:grid-cols-3`) | `items-start` prevents neighbor row distortion; outside click / `Esc` closes active card |
| 9 | **Achievements (`#achievements`)** | `.bg-helix` | 4-column card grid (`lg:grid-cols-4 gap-5`) with top-right year badge (`top-4 right-4`), `2rem` emoji icon, serif title, org, and description | 1 column (`<640px`) -> 2 columns (`sm:grid-cols-2`) -> 4 columns (`lg:grid-cols-4`) | Hover lifts `-translate-y-1` with `0_16px_40px` emerald shadow |
| 10 | **Contact (`#contact`)** | `.bg-hex` | 2-column grid (`md:grid-cols-2 gap-12`): 4 contact rows + 4 `50×50` social SVG squares left; emerald-bordered Resume Download card right | Single-column stack: contact links & socials above Resume card | Contact rows shift right (`hover:translate-x-1`); email uses Gmail Compose URL, phone uses `tel:` |
| 11 | **Footer (`<footer>`)** | `bg-black/35` + `border-t border-[#334155]` | Centered 3-line block (`py-8 px-[5%]`): serif brand `#10B981`, role/location line, copyright line | Centered responsive text block | Full-width footer bar |

---

## 6. Technical Theme Extraction

- **Framework & Build Stack (`/package.json`, `/vite.config.ts`):**
  - React `^19.0.0` + React DOM `^19.0.0`
  - TypeScript `~5.7.2`
  - Vite `^6.0.0` (`@vitejs/plugin-react: ^4.3.4`, dev server `0.0.0.0:3000`)
  - Styling: Tailwind CSS v4 (`tailwindcss: ^4.0.0` + `@tailwindcss/vite: ^4.0.0`). There is **no** `tailwind.config.js`/`ts` file; Tailwind v4 is configured purely via `@import "tailwindcss";` in `/src/index.css` and arbitrary class values in JSX.
  - Icons: `lucide-react: ^0.469.0` + inline SVGs (`ContactSection.tsx`).
- **Dark/Light Mode:** Fixed single dark theme (`#0F172A` canvas, `#1E293B` surface). No light-mode toggle exists.
- **Animation Engine:** Pure CSS keyframes (`glitch1`, `glitch2`, `blinkCursor`, `spinSlow`, `fadeUp`), Tailwind transition utilities, `IntersectionObserver` (`Reveal.tsx`), React typewriter timer (`HeroSection.tsx`), and HTML5 `<canvas>` 2D loop (`ParticleCanvas.tsx`).
- **Static Assets (`/public`):** `/public/hero-portrait.jpg`, `/public/cert-dna-barcode.png`, `/public/resume.pdf`.
- **Source Files Mapping:**
  - `/index.html` — Google Fonts, page `<title>`, meta description, OpenGraph tags
  - `/src/index.css` — Tailwind import, `:root` CSS tokens, SVG backgrounds, animations, `prefers-reduced-motion`
  - `/src/App.tsx` — Root shell, scroll spy, smooth scrolling, section ordering
  - `/src/data/portfolioData.ts` — All portfolio content, certifications, projects, contact URLs
  - `/src/types/portfolio.ts` — TypeScript interfaces
  - `/src/components/Navbar.tsx`, `HeroSection.tsx`, `AboutSection.tsx`, `SkillsSection.tsx`, `ExperienceSection.tsx`, `ProjectsSection.tsx`, `CertificationsSection.tsx`, `AchievementsSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, `ParticleCanvas.tsx`, `Reveal.tsx`

---

## 7. Animation & Motion Specifications

1. **Hero Name Glitch (`.hero-glitch-name`):** Dual `::before` / `::after` pseudo-elements clipped at `0–35%` (`#10B981`) and `65–100%` (`rgba(16,185,129,0.4)`) running `glitch1` / `glitch2` every `5s infinite` (brief horizontal jitter between `88%` and `100%`).
2. **Typewriter Effect (`HeroSection.tsx`):** Types at `85ms`/char, pauses `1800ms`, deletes at `55ms`/char through 5 biotechnology phrases, paired with `animate-blink-cursor` (`1s step-end infinite`).
3. **Conic Portrait Ring (`.photo-conic-ring`):** Continuous `8s linear infinite` 360° rotation.
4. **Hero Fade-Up (`.animate-fade-up`):** `0.7s ease both` from `opacity: 0; translateY(28px)`.
5. **Scroll Indicator (`↓`):** Tailwind `animate-bounce` in `#10B981`.
6. **Section Scroll Reveal (`.reveal-item` -> `.is-visible`):** `0.7s ease` opacity + `28px` vertical slide triggered at `8%` intersection threshold.
7. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Immediately shows `.reveal-item` without transition and disables `.photo-conic-ring` and `.hero-glitch-name` animations.

---

## 8. Step-by-Step Instructions to Restore the Original Theme

If a future redesign alters `/src/index.css`, `/index.html`, or component styles and you want to restore this original theme:

1. **Ensure Google Fonts Remain in `/index.html`:**
   Verify `/index.html` loads `Cormorant Garamond` (`ital,wght@0,300;0,400;0,600;0,700;1,400`) and `DM Sans` (`wght@300;400;500;600;700`).
2. **Restore Global Styles & Tokens from `/original-theme.css`:**
   Replace the base tokens, `.font-serif-display`, `.font-sans-body`, `.bg-dna`, `.bg-helix`, `.bg-hex`, `.bg-atom`, `.hero-grid-bg`, `.hero-glitch-name`, `.photo-conic-ring`, `.animate-fade-up`, `.reveal-item`, and `@media (prefers-reduced-motion: reduce)` sections in `/src/index.css` using the exact rules preserved in `/original-theme.css` (keeping `@import "tailwindcss";` at line 1 of `/src/index.css`).
3. **Restore Root Dark Canvas & Accent Classes in `/src/App.tsx`:**
   Confirm the root wrapper uses `min-h-screen bg-[#0F172A] text-white selection:bg-[#10B981]/30 selection:text-white` and renders `<ParticleCanvas />` behind `<Navbar />`, `<main>`, and `<Footer />`.
4. **Verify Component Tokens & Section Patterns Against Section 5 Above:**
   - Check `#about` uses `.bg-dna`, `#skills` uses `.bg-helix bg-white/[0.018]`, `#experience` uses `.bg-atom bg-white/[0.018]`, `#projects` uses `.bg-hex`, `#certifications` uses `.bg-dna bg-[#14281E]/30`, `#achievements` uses `.bg-helix`, `#contact` uses `.bg-hex`, and `<footer>` uses `bg-black/35 border-t border-[#334155]`.
   - Ensure cards use `#1E293B` fill, `#334155` border, `#10B981` hover border, and the `from-[#10B981] to-[#059669]` top gradient strip.
5. **Rebuild & Verify:**
   Run `npm run lint` and `npm run build` to confirm TypeScript and Vite compile cleanly with the restored theme.
