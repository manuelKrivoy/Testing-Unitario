const { expect } = require("chai");
const Restaurant = require("../restaurant");

describe("Obtener la puntuación de un restaurant", function () {
  it("Dado un restaurante sin calificaciones, su puntuación promedio es 0 ", function () {
    var restaurant = new Restaurant(1, "Restaurant1", "Rubro1", "Ciudad1", ["11:00", "12:00", "22:30"], "imagen1", []);
    expect(restaurant.obtenerPuntuacion()).to.equal(0);
  });

  it("Dado un restaurante con las calificaciones [10, 9, 7, 8]", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [10, 9, 7, 8]
    );
    expect(restaurant.obtenerPuntuacion()).to.equal(8.5);
  });
});

describe("Calificar un restaurant", function () {
  it("Dado un restaurant con 2 calificaciones, al agregrar una calificación válida, se agrega correctamente", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [1, 4]
    );
    restaurant.calificar(9);
    expect(restaurant.calificaciones).to.eql([1, 4, 9]);
  });

  it("Dado un restaurant con 2 calificaciones, al agregrar una calificación válida, aumenta en 1 la longitud del arreglo de calificaciones", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [1, 4]
    );
    var cantidadCalificaciones = restaurant.calificaciones.length;
    restaurant.calificar(9);
    expect(restaurant.calificaciones.length).to.equal(cantidadCalificaciones + 1);
  });

  it("Dado un restaurant con 3 calificaciones, al intentar agregrar una calificación menor a 0, la misma no se agrega y el arreglo permanece igual", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [1, 4]
    );
    restaurant.calificar(-4);
    expect(restaurant.calificaciones).to.eql([1, 4]);
  });

  it("Dado un restaurant con 2 calificaciones, al intentar agregrar una calificación menor a 0, la misma no se agrega y el arreglo no aumenta su longitud", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [1, 4]
    );
    var cantidadCalificaciones = restaurant.calificaciones.length;
    restaurant.calificar(-8);
    expect(restaurant.calificaciones.length).to.equal(cantidadCalificaciones);
  });

  it("Dado un restaurant con 3 calificaciones, al intentar agregrar una calificación mayor a 10, la misma no se agrega y el arreglo permanece igual", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [8, 9]
    );
    restaurant.calificar(14);
    expect(restaurant.calificaciones).to.eql([8, 9]);
  });

  it("Dado un restaurant con 2 calificaciones, al intentar agregrar una calificación mayor a 10, la misma no se agrega y el arreglo no aumenta su longitud", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [9, 4]
    );
    var cantidadCalificaciones = restaurant.calificaciones.length;
    restaurant.calificar(16);
    expect(restaurant.calificaciones.length).to.equal(cantidadCalificaciones);
  });

  it("Dado un restaurant con 4 calificaciones, al ejecutar la función calificar() sin pasar ningún parámetro, no se agrega ninguna calificación y el arreglo permanece igual", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [8, 9, 3, 8]
    );
    restaurant.calificar();
    expect(restaurant.calificaciones).to.eql([8, 9, 3, 8]);
  });

  it("Dado un restaurant con 4 calificaciones, al ejecutar la función calificar() sin pasar ningún parámetro, no se agrega ninguna calificación y el arreglo no aumenta su longitud", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [9, 4, 7, 9]
    );
    var cantidadCalificaciones = restaurant.calificaciones.length;
    restaurant.calificar();
    expect(restaurant.calificaciones.length).to.equal(cantidadCalificaciones);
  });

  it("Dado un restaurant con 4 calificaciones, al intentar agregar una calificación de tipo string, no se agrega y el arreglo permanece igual", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [8, 9, 3, 8]
    );
    restaurant.calificar("9");
    expect(restaurant.calificaciones).to.eql([8, 9, 3, 8]);
  });

  it("Dado un restaurant con 4 calificaciones, al intentar agregar una calificación de tipo string, no se agrega ninguna calificación y el arreglo no aumenta su longitud", function () {
    var restaurant = new Restaurant(
      1,
      "Restaurant1",
      "Rubro1",
      "Ciudad1",
      ["11:00", "12:00", "22:30"],
      "imagen1",
      [9, 4, 7, 9]
    );
    var cantidadCalificaciones = restaurant.calificaciones.length;
    restaurant.calificar("8");
    expect(restaurant.calificaciones.length).to.equal(cantidadCalificaciones);
  });
});
