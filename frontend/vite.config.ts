import path from "node:path";
import { defineConfig, type Plugin } from "vite";

function shimCodemirrorMarkdown(): Plugin {
  const shimPath = path.resolve(import.meta.dirname, "src/markdown-shim.ts");
  return {
    name: "shim-codemirror-markdown",
    enforce: "pre",
    resolveId(source, importer) {
      if (
        importer &&
        importer.includes("codemirror-json-schema") &&
        (source.endsWith("/utils/markdown") ||
          source.endsWith("/utils/markdown.js"))
      ) {
        return shimPath;
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [shimCodemirrorMarkdown()],
  build: {
    lib: {
      entry: "src/state-machine-panel.ts",
      formats: ["es"],
      fileName: () => "state-machine-panel.js",
    },
    outDir: "../custom_components/state_machine/frontend",
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        codeSplitting: false,
      },
    },
  },
});
