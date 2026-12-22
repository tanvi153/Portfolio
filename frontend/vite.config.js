import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tells Vite how to handle React (JSX) files during dev and build.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
