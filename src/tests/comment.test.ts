import request from "supertest";
import app from "../app";

describe("Comment API", () => {

  it("should fail without token", async () => {
    const res = await request(app).post("/comments").send({
      content: "Test",
      postId: "123"
    });

    expect(res.statusCode).toBe(401);
  });

  it("should fail with invalid token", async () => {
    const res = await request(app)
      .post("/comments")
      .set("Authorization", "Bearer invalidtoken")
      .send({
        content: "Test",
        postId: "123"
      });

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  it("should handle invalid postId", async () => {
    const res = await request(app).get("/comments/invalidid");
    expect(res.statusCode).toBe(200);
  });

});