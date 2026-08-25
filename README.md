# Aetherfield — Enterprise Climate Intelligence Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.34-FF0055?style=flat-square&logo=framer)](https://motion.dev/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-161618?style=flat-square&logo=radix-ui)](https://www.radix-ui.com/)
[![Lighthouse Performance](https://img.shields.io/badge/Lighthouse-94%2B%20Across%20All%20Metrics-brightgreen?style=flat-square&logo=googlechrome)](https://aetherfield.sachinbudania.com/)

> **Frontend Engineering Portfolio Showcase:** This repository is a pure frontend implementation built to demonstrate mastery in modern UI architecture, pixel-perfect Figma translation, animation systems, and high-performance Web Vitals without backend dependencies.

A modern, production-grade SaaS web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion (Framer Motion)**. 

This project is a high-fidelity implementation of the [Aetherfield Figma Community Design](https://www.figma.com/site/HoWfAAi6yig8FwlUBZ9hdM/Modern--Clean-SaaS-Company--Community-?node-id=0-1&t=Lu0Dg2f3KiQFYJOv-1), engineered to showcase advanced frontend architecture, design system engineering, interactive motion design, and responsive UI craftsmanship.

---

## 🔗 Quick Links

- **Live Demo:** [https://aetherfield.sachinbudania.com/](https://aetherfield.sachinbudania.com/)
- **Figma Design Reference:** [Modern & Clean SaaS Company (Figma)](https://www.figma.com/site/HoWfAAi6yig8FwlUBZ9hdM/Modern--Clean-SaaS-Company--Community-?node-id=0-1&t=Lu0Dg2f3KiQFYJOv-1)

---

## ⚡ Performance & Core Web Vitals (94+ Across All Categories)

Engineered with performance-first principles, achieving **94+ scores across all 4 Google Lighthouse audit categories**:

| Metric |  Score  | Key Optimization Strategy |
| :--- |:-------:| :--- |
| **Performance** | **99**  | Optimized Largest Contentful Paint (LCP) via `next/image` preloading (`fetchPriority="high"`), zero-runtime overhead CSS with Tailwind v4, and aggressive bundle tree-shaking. |
| **Accessibility (a11y)** | **100** | WCAG 2.1 AA compliant color contrasts, semantic landmark regions (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`), Radix UI accessible primitives, and descriptive alt texts. |
| **Best Practices** | **94+** | Modern HTML5 standards, HTTPS enforcement, secure cross-origin link policies, and zero console errors/deprecated APIs. |
| **SEO** | **100** | Next.js Metadata API integration with comprehensive meta descriptions, social preview open-graph tags, clean URL slugs, and structured heading hierarchy (H1–H4). |

> *Note: Lighthouse scores were last audited in January 2025 and may vary slightly over time depending on network conditions, browser versions, or hosting environment updates.*

---

## 🎯 Frontend Skills & Competencies Demonstrated

This project showcases production-level expertise across modern frontend engineering:

### 1. Modern Next.js 16 & React 19 Architecture
- **App Router Mastery:** Built with nested layouts, modular route segments, and dynamic navigation across 6 distinct pages.
- **Server / Client Component Splitting:** Strategically placed `'use client'` boundaries to keep static marketing sections server-rendered while isolating client-side motion state and mobile navigation.
- **Zero-CLS Font Loading:** Configured local variable font injection (`next/font/local`) for *Radio Canada Big* and *Source Serif Pro*, plus *Geist Mono* via `next/font/google`, completely eliminating Flash of Unstyled/Invisible Text (FOUT/FOIT) and Cumulative Layout Shift (CLS = 0).
- **Advanced Media Pipeline:** Image optimization using `next/image` with dynamic `fill`, aspect ratios, and blend modes (`mix-blend-multiply`).

### 2. Design System Engineering & Tailwind CSS v4
- **Custom Design Token Utilities:** Created reusable typography classes using Tailwind v4 `@utility` (`header-1` through `header-4`, `paragraph-1`, `paragraph-2`, `article-paragraph`, `caption`, `nav-link`).
- **Tailored Responsive Breakpoints:** Configured custom viewport breakpoints (`tablet: 800px`, `desktop: 1280px`) matching exact Figma grid specifications.
- **OKLCH Color Space & Theme Architecture:** Modern color palettes configured with high perceptual uniformity.
- **Reusable Primitive Library:** Styled Radix UI components (accessible data tables, separators, interactive button variants).

### 3. Motion Graphics & Interactive UX (Motion / Framer Motion)
- **Scroll-Triggered Reveals:** Viewport-aware staggered animations using `whileInView` and custom ease curves (`[0, 0, 0, 1]`) with `viewport={{ once: true }}` for lightweight 60fps rendering.
- **Physics-Based Interactive Drag:** Draggable visual stickers with boundary constraints (`dragConstraints`) adding playful SaaS branding.
- **Micro-Interactions:** Subtle directional CTA button translations, backdrop-blur sticky navbar transitions, and smooth mobile hamburger drawer toggling.

### 4. TypeScript & Clean Code Standards
- **Strict Typing:** 100% TypeScript coverage with strict compiler checks (`noEmit`, `isolatedModules`, `strict: true`) and well-defined component interface contracts.
- **Atomic & Domain-Driven Structure:** Clean code separation separating UI primitives (`components/ui`) from domain-specific page sections (`components/landing`, `components/about`, etc.).

---

## 📄 Pages Implemented

| Page | Route | Description & Highlights |
| :--- | :--- | :--- |
| **Home / Landing** | `/` | Hero section with gradient background & preloaded assets, animated 4-step feature accordion, core values grid, client case study card, journal preview with interactive draggable sticker, testimonial highlight, global CTA, and responsive footer. |
| **Journal** | `/journal` | Editorial hub featuring a high-resolution hero banner, responsive 2-column article grid with reading time and category badges, and newsletter subscription CTA. |
| **Article Details** | `/article/how-to-build-a-climate-ready-data-stack` | In-depth editorial reading layout with a dedicated metadata sidebar (`<aside>`), structured article body with custom typography, and a 3-column related articles recommendation grid. |
| **About Us** | `/about` | Mission statement hero, core company values, founder spotlight with interactive floating sticker, responsive 12-member team directory table with mailto links, and hiring CTA. |
| **Careers** | `/careers` | Job board with open positions (Engineering, Data Science, Product), location/type metadata, and a custom dashed-border open application card. |
| **Job Listing** | `/job-listing` | Detailed role breakdown page with company mission, role responsibilities, requirements bullet list, employee benefits, interactive sticker, and direct apply CTAs. |

---

## 🛠️ Tech Stack & Tooling

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/), [PostCSS](https://postcss.org/), [tw-animate-css](https://www.npmjs.com/package/tw-animate-css)
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/)
- **Animation:** [Motion 12](https://motion.dev/) (Framer Motion)
- **Typography:** Source Serif Pro (Local), Radio Canada Big (Local Variable Font), Geist Mono (Google Font)
- **Linting & Code Quality:** ESLint 9

---

## 📁 Project Structure

```text
aetherfield/
├── app/                                # Next.js App Router directory
│   ├── about/                          # About page route
│   │   └── page.tsx
│   ├── article/                        # Article detail routes
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── careers/                        # Careers directory route
│   │   └── page.tsx
│   ├── job-listing/                    # Single job posting route
│   │   └── page.tsx
│   ├── journal/                        # Journal index route
│   │   └── page.tsx
│   ├── globals.css                     # Tailwind v4 theme, tokens & typography utilities
│   ├── layout.tsx                      # Root layout with font definitions & header
│   └── page.tsx                        # Home / Landing page
├── components/                         # Modular React components
│   ├── about/                          # About page components (Hero, Founder, Team, Values, CTA)
│   ├── article/                        # Article components (Hero, Body, Related)
│   ├── careers/                        # Careers listings components
│   ├── job-listing/                    # Job detail content components
│   ├── journal/                        # Journal components (Hero, Articles)
│   ├── landing/                        # Landing page sections (Hero, Features, Values, CaseStudy, Blog, Testimonial)
│   ├── ui/                             # Reusable UI primitives (Button, Table, Separator)
│   ├── cta.tsx                         # Reusable call-to-action banner
│   ├── footer.tsx                      # Global responsive footer with brand art
│   ├── header.tsx                      # Sticky backdrop-blur navigation bar with mobile drawer
│   └── journalItem.tsx                 # Reusable article card component
├── public/                             # Static assets, SVG icons, imagery & local fonts
│   ├── assets/fonts/                   # Source Serif Pro & Radio Canada Big font files
│   └── ...                             # Optimized project images & SVG illustrations
├── lib/
│   └── utils.ts                        # Tailwind class merge utilities (clsx + twMerge)
├── next.config.ts                      # Next.js configuration
├── package.json                        # Dependencies and scripts
├── postcss.config.mjs                  # PostCSS configuration
└── tsconfig.json                       # TypeScript compiler configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js:** v18.18.0 or later
- **Package Manager:** npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sachin-Budania/aetherfield.git
   cd aetherfield
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

```bash
# Generate optimized production build
npm run build

# Start production server
npm run start
```

---

## 👨💻 Author

**Sachin Budania**

- **Live Portfolio / Website:** [sachinbudania.com](https://sachinbudania.com)
- **Live Project Demo:** [aetherfield.sachinbudania.com](https://aetherfield.sachinbudania.com/)
- **GitHub:** [@Sachin-Budania](https://github.com/Sachin-Budania)

---

## 🔗 Quick Links

- **Live Demo:** [https://aetherfield.sachinbudania.com/](https://aetherfield.sachinbudania.com/)
- **Figma Design Reference:** [Modern & Clean SaaS Company (Figma)](https://www.figma.com/site/HoWfAAi6yig8FwlUBZ9hdM/Modern--Clean-SaaS-Company--Community-?node-id=0-1&t=Lu0Dg2f3KiQFYJOv-1)

---

## 🎯 Engineering Skills Demonstrated

This project demonstrates production-level competencies across the modern frontend stack:

### 1. Modern Next.js 16 & React 19 Architecture
- **App Router Architecture:** Implements nested layouts, route groups, and dynamic navigation across 6 distinct pages.
- **Server & Client Component Boundary Management:** Strategically separates static server-rendered content from interactive client components (`'use client'`) to minimize bundle size and maximize initial load performance.
- **Font & Asset Optimization:** Utilizes `next/font/local` and `next/font/google` for zero Cumulative Layout Shift (CLS) font delivery, alongside `next/image` with priority loading, responsive fill modes, and blend modes (`mix-blend-multiply`).

### 2. Design System Engineering & Tailwind CSS v4
- **Custom Utility Typography Scale:** Engineered an enterprise-grade typography system inside Tailwind v4 (`@utility header-1` through `header-4`, `paragraph-1`, `paragraph-2`, `article-paragraph`, `caption`, and `nav-link`).
- **Custom Breakpoints & Theming:** Configured bespoke design-grid breakpoints (`tablet: 800px`, `desktop: 1280px`) and color tokens with modern OKLCH color palettes and semantic dark/light tokens.
- **Accessible UI Primitives:** Integrated Radix UI primitives and Shadcn UI component architecture (custom Tables, Buttons with hover micro-interactions, Separators, responsive navigation drawer).

### 3. Motion Design & Interactive UX (Motion / Framer Motion)
- **Scroll-Triggered Viewport Animations:** Implemented smooth entrance reveals with `whileInView`, customized bezier easing curves (`[0, 0, 0, 1]`), and viewport triggers (`viewport={{ once: true }}`).
- **Interactive Draggable Elements:** Integrated physics-based draggable brand stickers with constraint boundaries (`dragConstraints`) on blog and job listing pages.
- **Micro-Interactions:** Directional button icon translations on hover, smooth collapsible mobile drawer transitions, and responsive hover opacity states.

### 4. Code Quality & Type Safety
- **Strict TypeScript Typing:** Complete type safety across all components, props interfaces (`ListItemProps`, `NavLinkProps`, `JournalItemProps`, `JobListingProps`), and structured data models.
- **Modular Component Organization:** Clear separation of concerns with domain-specific component folders (`landing`, `about`, `journal`, `article`, `careers`, `job-listing`, `ui`).

---

## 📄 Pages Implemented

| Page | Route | Description & Highlights |
| :--- | :--- | :--- |
| **Home / Landing** | `/` | Hero section with gradient background & preloaded assets, animated 4-step feature accordion, core values grid, client case study card, journal preview with interactive draggable sticker, testimonial highlight, global CTA, and responsive footer. |
| **Journal** | `/journal` | Editorial hub featuring a high-resolution hero banner, responsive 2-column article grid with reading time and category badges, and newsletter subscription CTA. |
| **Article Details** | `/article/how-to-build-a-climate-ready-data-stack` | In-depth editorial reading layout with a dedicated metadata sidebar (`<aside>`), structured article body with custom typography, and a 3-column related articles recommendation grid. |
| **About Us** | `/about` | Mission statement hero, core company values, founder spotlight with interactive floating sticker, responsive 12-member team directory table with mailto links, and hiring CTA. |
| **Careers** | `/careers` | Job board with open positions (Engineering, Data Science, Product), location/type metadata, and a custom dashed-border open application card. |
| **Job Listing** | `/job-listing` | Detailed role breakdown page with company mission, role responsibilities, requirements bullet list, employee benefits, interactive sticker, and direct apply CTAs. |

---

## 🛠️ Tech Stack & Tooling

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/), [PostCSS](https://postcss.org/), [tw-animate-css](https://www.npmjs.com/package/tw-animate-css)
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/)
- **Animation:** [Motion 12](https://motion.dev/) (Framer Motion)
- **Typography:** Source Serif Pro (Local), Radio Canada Big (Local Variable Font), Geist Mono (Google Font)
- **Linting & Code Quality:** ESLint 9

---

## 📁 Project Structure

```text
aetherfield/
├── app/                                # Next.js App Router directory
│   ├── about/                          # About page route
│   │   └── page.tsx
│   ├── article/                        # Article detail routes
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── careers/                        # Careers directory route
│   │   └── page.tsx
│   ├── job-listing/                    # Single job posting route
│   │   └── page.tsx
│   ├── journal/                        # Journal index route
│   │   └── page.tsx
│   ├── globals.css                     # Tailwind v4 theme, tokens & typography utilities
│   ├── layout.tsx                      # Root layout with font definitions & header
│   └── page.tsx                        # Home / Landing page
├── components/                         # Modular React components
│   ├── about/                          # About page components (Hero, Founder, Team, Values, CTA)
│   ├── article/                        # Article components (Hero, Body, Related)
│   ├── careers/                        # Careers listings components
│   ├── job-listing/                    # Job detail content components
│   ├── journal/                        # Journal components (Hero, Articles)
│   ├── landing/                        # Landing page sections (Hero, Features, Values, CaseStudy, Blog, Testimonial)
│   ├── ui/                             # Reusable UI primitives (Button, Table, Separator)
│   ├── cta.tsx                         # Reusable call-to-action banner
│   ├── footer.tsx                      # Global responsive footer with brand art
│   ├── header.tsx                      # Sticky backdrop-blur navigation bar with mobile drawer
│   └── journalItem.tsx                 # Reusable article card component
├── public/                             # Static assets, SVG icons, imagery & local fonts
│   ├── assets/fonts/                   # Source Serif Pro & Radio Canada Big font files
│   └── ...                             # Optimized project images & SVG illustrations
├── lib/
│   └── utils.ts                        # Tailwind class merge utilities (clsx + twMerge)
├── next.config.ts                      # Next.js configuration
├── package.json                        # Dependencies and scripts
├── postcss.config.mjs                  # PostCSS configuration
└── tsconfig.json                       # TypeScript compiler configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js:** v18.18.0 or later
- **Package Manager:** npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sachin-Budania/aetherfield.git
   cd aetherfield
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

```bash
# Generate optimized production build
npm run build

# Start production server
npm run start
```

---

## 👨💻 Author

**Sachin Budania**

- **Live Portfolio / Website:** [sachinbudania.com](https://sachinbudania.com)
- **Live Project Demo:** [aetherfield.sachinbudania.com](https://aetherfield.sachinbudania.com/)
- **GitHub:** [@Sachin-Budania](https://github.com/thesachinbudania)