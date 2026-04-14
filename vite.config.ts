import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    server: {
      proxy: {
        "/api": {
          target: "https://software.clickmasters.pk",
          changeOrigin: true,
          secure: true,
        },
      },
    },
  },
});
