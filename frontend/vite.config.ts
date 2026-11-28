import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/state-machine-panel.ts",
      formats: ["es"],
      fileName: () => "state-machine-panel.js",
    },
    outDir: "../custom_components/state_machine/frontend",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
