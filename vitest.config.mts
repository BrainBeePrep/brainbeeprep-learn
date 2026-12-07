import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react()], test: { environment: "jsdom", env: { NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST123" } } });
