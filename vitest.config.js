import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    test: {
      env,
      coverage: {
        enabled: true,
        provider: "v8",
        reporter: ["text", "html"],
        include: ["ui/src/**/*.{js,jsx}", "server/**/*.js"], // Only track coverage for your source files
        exclude: ["ui/src/index.jsx", "server/index.js", "server/lib/mongo.client.js"],
      },
      projects: [
        {
          test: {
            name: "ui",
            root: "./ui",
            environment: "jsdom",
            include: ["src/__tests__/**/*.{js,jsx}"],
            // exclude: ["src/index.jsx"],
          },
        },
        {
          test: {
            name: "server",
            root: "./server",
            environment: "node",
            include: ["__tests__/**/*.js"],
            // exclude: ["index.js"],
          },
        },
      ],
    },
  };
});
