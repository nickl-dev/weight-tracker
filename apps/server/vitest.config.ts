import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    env: {
      DATABASE_URL: "postgres://invalid:invalid@localhost:1/none",
      NODE_ENV: "test",
      SESSION_SECRET: "test-secret-test-secret-test-secret-1234",
      FRONTEND_URL: "http://localhost:5173",
      SUPABASE_URL: "https://test.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "test-service-role-key"
    },
    coverage: {
      provider: "v8",
      include: ["src/**"]
    }
  }
});
