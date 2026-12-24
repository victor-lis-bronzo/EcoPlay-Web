import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OperatorRoutes } from "@/routes/users";

const db = vi.hoisted(() => ({
  operator: { findMany: vi.fn(), findUnique: vi.fn() },
}));

vi.mock("@/config/db", () => ({ default: db }));

const operator = {
  operatorId: 1,
  username: "maria",
  name: "Maria",
  password: "stored-hash",
  type: "USER",
  status: true,
  createdAt: new Date(0),
  updatedAt: new Date(0),
  institutionId: null,
};

// The mocks return the password on purpose: the response must drop it anyway.
describe.each([
  ["list", "/users/", db.operator.findMany, [operator]],
  ["detail", "/users/1", db.operator.findUnique, operator],
])("operator %s", (_name, url, query, stored) => {
  beforeEach(() => {
    query.mockReset().mockResolvedValue(stored);
  });

  async function get() {
    const app = fastify();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);
    app.register(OperatorRoutes, { prefix: "/users" });
    return app.inject({ method: "GET", url });
  }

  it("does not return the password", async () => {
    const response = await get();

    expect(response.statusCode).toBe(200);
    expect(response.body).toContain('"username":"maria"');
    expect(response.body).not.toContain("password");
    expect(response.body).not.toContain("stored-hash");
  });

  it("does not read the password from the database", async () => {
    await get();

    expect(query).toHaveBeenCalledWith(
      expect.objectContaining({ omit: { password: true } })
    );
  });
});
