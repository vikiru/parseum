import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      "./experiments/typed-parser/vitest.config.ts",
      "./experiments/typed-parser-v4/vitest.config.ts",
    ],
  },
});
