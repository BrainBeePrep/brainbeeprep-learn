import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react()], test: { environment: "jsdom", env: { NEXT_PUBLIC_GOATCOUNTER_ENDPOINT: "https://test.goatcounter.com/count" } } });
