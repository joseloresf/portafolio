const test = require("node:test");
const assert = require("node:assert/strict");
const Datos = require("../datos.js");
const Calculo = require("../calculo.js");

test("cada mes: ingresos menos gastos es igual a lo que queda a ambos", () => {
  const datos = Datos.crear();
  for (let mes = 0; mes < 12; mes++) {
    const r = Calculo.resumenMes(datos, mes);
    assert.equal(r.camila.queda + r.diego.queda, r.saldo);
    assert.equal(r.camila.aporte + r.diego.aporte, r.casa);
  }
});

test("el total por categoría coincide con los gastos del año", () => {
  const datos = Datos.crear();
  const meses = [...Array(12).keys()];
  const porCategoria = Calculo.porCategoria(datos, meses).reduce((t, c) => t + c.promedio * 12, 0);
  const gastos = meses.reduce((t, m) => t + Calculo.resumenMes(datos, m).gastos, 0);
  assert.equal(Math.round(porCategoria), gastos);
});

test("la clasificación manual manda sobre la regla", () => {
  const reglas = [{ texto: "FARMACIA", categoria: "Salud" }];
  assert.equal(Calculo.categoriaDe({ texto: "COMPRA FARMACIA", categoria: null }, reglas), "Salud");
  assert.equal(Calculo.categoriaDe({ texto: "COMPRA FARMACIA", categoria: "Ropa" }, reglas), "Ropa");
  assert.equal(Calculo.categoriaDe({ texto: "OTRO", categoria: null }, reglas), null);
});

test("una regla nueva clasifica también los movimientos anteriores", () => {
  const datos = Datos.crear();
  const texto = Calculo.sugerirTexto("COMPRA COMERCIAL QUILA 204");
  assert.equal(texto, "COMERCIAL QUILA");
  const pendientes = () => [...Array(12).keys()].reduce((t, m) => t + Calculo.resumenMes(datos, m).sinClasificar, 0);
  const antes = pendientes();
  datos.reglas.push({ texto, categoria: "Supermercado" });
  assert.ok(pendientes() < antes);
});

test("el ahorro aplica el porcentaje elegido", () => {
  assert.equal(Calculo.ahorroMensual([{ nombre: "Delivery", promedio: 100000 }], { Delivery: 25 }), 25000);
});
