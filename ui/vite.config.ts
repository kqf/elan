import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const apiUrl = process.env.API_URL ?? "http://elan-api:5050";

export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
  server: {
    host: true,
    port: 3000,
    proxy: {
      "^/(lessons|login|pairs|practice|tokens|users)(/|\\?|$)": {
        target: apiUrl,
        changeOrigin: true,
        // Some paths (e.g. /login, /users) are both pages and API endpoints:
        // browser navigation gets the app, everything else goes to the API.
        bypass: (req) =>
          req.headers.accept?.includes("text/html") ? "/index.html" : undefined,
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
