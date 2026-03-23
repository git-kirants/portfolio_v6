# Kiran T S | Senior Portfolio v6

A high-performance, developer-centric portfolio built with **Astro 5**, **React 19**, and **Tailwind CSS 4**. This project implements advanced performance patterns to achieve near-instantaneous navigation and a seamless user experience.

## 🚀 Key Technical Features

- **Astro 5 + ClientRouter**: Leverages the latest View Transitions API for SPA-like navigation without the overhead of a heavy client-side framework.
- **Tailwind CSS 4**: Utilizes the modern CSS-first engine for lightning-fast builds and reduced bundle sizes.
- **Speculation Rules API**: (Experimental) Enables speculative pre-rendering for Chrome, making page transitions feel instant.
- **Hydration Strategy**: Surgical use of `client:visible` and `client:load` directives to minimize main-thread blocking and optimize TTI (Time to Interactive).
- **Tree-Shaken Icons**: Custom-mapped Tabler Icons to prevent entire library bundling, reducing the JS footprint significantly.

## ⚡ Performance Optimizations

Following the **Cody Williamson Astro Performance Guide**, this repository implements:

- **Viewport Prefetching**: Intelligent pre-fetching of links as they enter the user's viewport.
- **Optimized Image Pipeline**: Hybrid loading strategy (Eager for Hero, Lazy for Cards) with async decoding and CLS prevention via strict aspect ratios.
- **Persisted UI State**: The navigation shell is persisted across transitions using `transition:persist` to maintain scroll-hide state and reduce re-hydration flashes.
- **Snappy Transitions**: Overridden duration (150ms) for professional, responsive feeling.

## 📁 Repository Structure

```bash
src/
├── components/
│   ├── projects/   # Project-specific UI and logic
│   ├── sections/   # Major page sections (Hero, Skills, etc.)
│   └── ui/         # Reusable design system primitives (shadcn)
├── layouts/        # Root shell with View Transitions logic
├── lib/            # Type-safe constants and utility functions
├── pages/          # File-based routing (including dynamic project routes)
└── styles/         # Global Tailwind 4 entry points
```

## 🛠️ Development

### Prerequisites
- Node.js / pnpm / npm

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Engineering Note
This portfolio is designed with an "HTML-first" mentality. React is only employed where complex interactivity is required, ensuring the site remains extremely lightweight while maintaining a modern, polished feel. Every animation and asset-loading strategy is measured for its impact on Core Web Vitals.

---
Built with ❤️ by [Kiran T S](https://github.com/git-kirants)
