const request = require("supertest");
const app = require("../src/app");
const sequelize = require("../src/config/db");
const User = require("../src/models/User");

describe("POST /users Integration Test", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  afterEach(async () => {
    await User.destroy({ where: {} });
  });

  it("should create user and store in PostgreSQL", async () => {
    const res = await request(app)
      .post("/users")
      .send({
        name: "Hammad",
        email: "hammad@test.com",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe("hammad@test.com");

    const user = await User.findOne({
      where: { email: "hammad@test.com" },
    });

    expect(user).not.toBeNull();
    expect(user.name).toBe("Hammad");
  });
});