const test = require("node:test");
const assert = require("node:assert/strict");
const Datos = require("../datos.js");
const { stock, historial, registrar } = require("../inventario.js");
const fecha = "2025-11-01T08:00";

test("el stock es la suma de los movimientos", () => {
  const { movimientos } = Datos.crear();
  assert.equal(stock(movimientos, 1), 7.5);
  assert.equal(stock(movimientos, 2), 0);
});
test("los decimales no acumulan error", () => {
  const m = [0.1, 0.2].map((cantidad) => ({ producto: 1, fecha, cantidad }));
  assert.equal(stock(m, 1), 0.3);
});
test("ningún producto de ejemplo queda bajo cero", () => {
  const { productos, movimientos } = Datos.crear();
  productos.forEach((p) => assert.ok(stock(movimientos, p.id) >= 0));
});
test("una salida mayor que el stock se rechaza", () => {
  const { movimientos } = Datos.crear();
  assert.ok(registrar(movimientos, { producto: 2, tipo: "salida", cantidad: 1, fecha }).error);
  assert.ok(registrar(movimientos, { producto: 1, tipo: "entrada", cantidad: 0, fecha }).error);
});
test("una salida válida resta y queda primera en el historial", () => {
  const r = registrar(Datos.crear().movimientos, { producto: 1, tipo: "salida", cantidad: 2.5, fecha });
  assert.equal(stock(r.movimientos, 1), 5);
  assert.equal(historial(r.movimientos, 1)[0].cantidad, -2.5);
});
