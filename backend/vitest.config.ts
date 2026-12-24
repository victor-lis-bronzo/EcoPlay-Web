import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@prisma-client": path.resolve(__dirname, "prisma"),
    },
  },
  test: {
    include: ["test/**/*.test.ts"],
    // Placeholder values: the tests do not connect to a database or a broker.
    env: {
      MQTT_BROKER: "mqtt://broker.test",
      MQTT_USERNAME: "mqtt-test-user",
      MQTT_PASSWORD: "mqtt-test-password",
    },
  },
});
