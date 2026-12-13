import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: process.env.GITHUB_PAGES === "true",
      routes: ["/"],
    },
  },
});
