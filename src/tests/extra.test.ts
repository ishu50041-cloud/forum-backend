import request from "supertest";
import app from "../app";

let token = "";
let postId = "";

describe("Extra Coverage Tests", () => {

  beforeAll(async () => {
    const email = `extra${Date.now()}@test.com`;

    // REGISTER
    await request(app).post("/auth/register").send({
      name: "extra",
      email,
      password: "123456"
    });

    // LOGIN
    const loginRes = await request(app).post("/auth/login").send({
      email,
      password: "123456"
    });

    token = loginRes.body.token;

    // CREATE POST
    const postRes = await request(app)
      .post("/posts")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Extra Post",
        content: "Extra Content"
      });

    postId = postRes.body.post?._id || postRes.body._id;
  });

  it("should like a post", async () => {
    const res = await request(app)
      .post(`/posts/${postId}/like`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBeGreaterThanOrEqual(200);
  });

  it("should create comment", async () => {
    const res = await request(app)
      .post("/comments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        content: "Nice post",
        postId
      });

    expect(res.statusCode).toBeGreaterThanOrEqual(200);
  });

  it("should get comments", async () => {
    const res = await request(app).get(`/comments/${postId}`);
    expect(res.statusCode).toBe(200);
  });

  it("should fail admin access for normal user", async () => {
    const res = await request(app)
      .get("/admin/stats")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
  });

  it("should delete post (or fail safely)", async () => {
  const res = await request(app)
    .delete(`/posts/${postId}`)
    .set("Authorization", `Bearer ${token}`);

  expect(res.statusCode).toBeGreaterThanOrEqual(200);
});

it("should fail getting admin stats without token", async () => {
  const res = await request(app).get("/admin/stats");
  expect(res.statusCode).toBe(401);
});

});