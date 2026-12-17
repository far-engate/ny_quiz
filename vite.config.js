import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/имя-вашего-репозитория/',  // ← добавьте эту строку
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  build: {
    outDir: 'dist'
  }
});
