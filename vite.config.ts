import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves this repo at https://<user>.github.io/open-bench/
const base = process.env["PAGES_BASE"] ?? "/open-bench/";

export default defineConfig({
  base,
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/react-router"],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Local/dev server entry; Pages deploy is fully prerendered static HTML.
      server: { entry: "server" },
      // Full prerender (not SPA shell) so the browser hydrates HTML that already
      // contains the homepage. SPA shell hydration is a known React #418 mismatch.
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: true,
        failOnError: true,
      },
      pages: [
        {
          path: "/404",
          prerender: { enabled: true, outputPath: "/404.html" },
        },
      ],
    }),
    viteReact(),
  ],
});
