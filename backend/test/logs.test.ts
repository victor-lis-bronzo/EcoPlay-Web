import { EventEmitter } from "node:events";
import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { signIn } from "@/routes/auth/sign-in";

const broker = vi.hoisted(() => ({ connect: vi.fn() }));

vi.mock("mqtt", () => ({ default: broker }));
vi.mock("@/services/bottle-cap", () => ({ BottleCapService: {} }));
vi.mock("@/services/auth", () => ({
  AuthService: {
    verifyUser: async () => ({ operatorId: 1, username: "maria" }),
    login: async () => "signed-token",
  },
}));

let logged: string;

beforeEach(() => {
  logged = "";
  for (const method of ["log", "warn", "error"] as const) {
    vi.spyOn(console, method).mockImplementation((...args) => {
      logged += `${args.join(" ")}\n`;
    });
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

it("only logs whether the MQTT connection succeeded", async () => {
  const client = Object.assign(new EventEmitter(), { subscribe: vi.fn() });
  broker.connect.mockReturnValue(client);
  await import("@/mqtt/client");
  expect(logged).toBe("");

  client.emit("connect");
  expect(logged).toBe("Conectado ao broker MQTT\n");

  logged = "";
  client.emit("error", new Error("refused mqtt-test-user"));
  expect(logged).toBe("Falha ao conectar ao broker MQTT\n");
});

it("does not log the password or the token on sign-in", async () => {
  const app = fastify();
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  app.register(signIn);

  const response = await app.inject({
    method: "POST",
    url: "/sign-in",
    payload: { credential: "maria", password: "typed-password" },
  });

  expect(response.json()).toEqual({ token: "signed-token" });
  expect(logged).not.toContain("typed-password");
  expect(logged).not.toContain("signed-token");
});
