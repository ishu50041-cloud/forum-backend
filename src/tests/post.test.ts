import request from "supertest";
import app from "../app";

let token = "";

describe("Post API", () => {

  beforeAll(async () => {
    const email = `test${Date.now()}@test.com`;

    await request(app).post("/auth/register").send({
      name: "test",
      email,
      password: "123456"
    });

    const res = await request(app).post("/auth/login").send({
      email,
      password: "123456"
    });

    token = res.body.token;
  });

  it("should create post", async () => {
    const res = await request(app)
      .post("/posts")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Post",
        content: "Hello"
      });

    expect([200, 201]).toContain(res.statusCode);
  });

  it("should fail without token", async () => {
    const res = await request(app).post("/posts").send({
      title: "Fail",
      content: "Fail"
    });

    expect(res.statusCode).toBe(401);
  });

  it("should get posts", async () => {
    const res = await request(app)
      .get("/posts")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

  it("should handle invalid post delete", async () => {
    const res = await request(app)
      .delete("/posts/123456")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

});