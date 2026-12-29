import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import blog from "./vite-plugin-blog.js";
export default defineConfig({
  plugins: [react(), blog()],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler|prop-types|react-is|object-assign)\/|commonjsHelpers|vite\/preload-helper/.test(id)) return "react-vendor";
          if (/node_modules\/(three|@react-three)\//.test(id)) return "three-vendor";
          if (/node_modules\/framer-motion\//.test(id)) return "motion";
        },
      },
    },
  },
});