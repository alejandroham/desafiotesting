const request = require("supertest");
const app = require("../index");

describe("Pruebas API Cafetería Nanacao", () => {

  it("GET /cafes devuelve 200 y un arreglo con al menos un objeto", async () => {
    const response = await request(app).get("/cafes");

    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toBeInstanceOf(Object);
  });

  it("DELETE /cafes/:id inexistente devuelve 404", async () => {
    const response = await request(app)
      .delete("/cafes/9999")
      .set("Authorization", "token-prueba");

    expect(response.statusCode).toBe(404);
  });

  it("POST /cafes agrega un nuevo café y devuelve 201", async () => {
    const nuevoCafe = {
      id: Date.now(),
      nombre: "Café Test",
    };

    const response = await request(app)
      .post("/cafes")
      .send(nuevoCafe);

    expect(response.statusCode).toBe(201);
    expect(response.body).toContainEqual(nuevoCafe);
  });

  it("PUT /cafes devuelve 400 si los id no coinciden", async () => {
    const cafe = {
      id: 1,
      nombre: "Café Editado",
    };

    const response = await request(app)
      .put("/cafes/999")
      .send(cafe);

    expect(response.statusCode).toBe(400);
  });

});

module.exports = app;