/**
 * @file Astro Configuration
 * @description Centralizes project settings, integrations, and performance optimizations.
 * Includes experimental features for speculative pre-rendering and Vite-level optimizations.
 */

// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  /**
   * PERFORMANCE: Prefetching strategy
   * Using 'viewport' ensures links are prefetched as they enter the user's view,
   * significantly reducing perceived latency during navigation.
   */
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },

  /**
   * EXPERIMENTAL: Speculation Rules API
   * Enables full pre-rendering of pages for compatible browsers (Chrome),
   * making transitions feel near-instantaneous.
   */
  experimental: {
    clientPrerender: true,
  },

  vite: {
    plugins: [tailwindcss()],
    /**
     * Build Optimization:
     * Manual chunking is omitted as Astro/Vite handles static dependency 
     * optimization automatically for the current project scale.
     */
  },

  integrations: [
    react({
      /**
       * DEFER HYDRATION:
       * React is used for interactive components. We leverage Astro's 
       * 'client:*' directives at the usage site to minimize main-thread blocking.
       */
    }),
  ],
})
