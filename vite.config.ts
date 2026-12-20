import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("@mdrbx/nerv-ui")) return "vendor-nerv";
            if (id.includes("framer-motion")) return "vendor-motion";
            if (id.includes("react-dom") || /node_modules\/react\//.test(id)) {
              return "vendor-react";
            }
          }
        },
      },
    },
  },
});
