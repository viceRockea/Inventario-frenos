import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  // Ya NO necesitas definir 'root' si index.html está aquí mismo
  resolve: {
    alias: {
      // Si moviste 'src' a la raíz:
      "@": path.resolve(__dirname, "./src"),

      // AGREGA ESTA LÍNEA (Esto soluciona el error rojo):
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});