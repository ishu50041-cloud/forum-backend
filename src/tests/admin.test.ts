import request from "supertest";
import app from "../app";

describe("Admin API", () => {

  it("should fail without token", async () => {
    const res = await request(app).get("/admin/stats");
    expect(res.statusCode).toBe(401);
  });

  it("should fail with invalid token", async () => {
    const res = await request(app)
      .get("/admin/stats")
      .set("Authorization", "Bearer invalidtoken");

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

});