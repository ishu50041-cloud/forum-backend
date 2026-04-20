import request from "supertest";
import app from "../app";

describe("Auth API", () => {

  it("should register user", async () => {
    const email = `test${Date.now()}@test.com`;

    const res = await request(app).post("/auth/register").send({
      name: "testuser",
      email,
      password: "123456"
    });

    expect([200, 201]).toContain(res.statusCode);
    expect(res.body).toBeDefined();
  });

  it("should not register duplicate user", async () => {
    const email = `dup${Date.now()}@test.com`;

    await request(app).post("/auth/register").send({
      name: "testuser",
      email,
      password: "123456"
    });

    const res = await request(app).post("/auth/register").send({
      name: "testuser",
      email,
      password: "123456"
    });

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  it("should login user", async () => {
    const email = `login${Date.now()}@test.com`;

    await request(app).post("/auth/register").send({
      name: "testuser",
      email,
      password: "123456"
    });

    const res = await request(app).post("/auth/login").send({
      email,
      password: "123456"
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("should fail login with wrong password", async () => {
    const res = await request(app).post("/auth/login").send({
      email: "wrong@test.com",
      password: "wrong"
    });

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  it("should deny protected route without token", async () => {
    const res = await request(app).get("/auth/protected");
    expect(res.statusCode).toBe(401);
  });

  it("should access protected route with token", async () => {
    const email = `protected${Date.now()}@test.com`;

    await request(app).post("/auth/register").send({
      name: "user",
      email,
      password: "123456"
    });

    const loginRes = await request(app).post("/auth/login").send({
      email,
      password: "123456"
    });

    const token = loginRes.body.token;

    const res = await request(app)
      .get("/auth/protected")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

});