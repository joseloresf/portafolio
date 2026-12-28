const test = require("node:test");
const assert = require("node:assert/strict");
const { comprobantes, movimientos } = require("../datos.js");
const { conciliar, claveGlosa } = require("../conciliar.js");

const estados = (r) => Object.fromEntries(r.filas.map((f) => [f.comprobante.id, f.estado]));

test("clasifica cada comprobante según la evidencia", () => {
  assert.deepEqual(estados(conciliar(comprobantes, movimientos)), {
    C1: "directo", C2: "directo", C3: "dividido", C4: "revisar", C5: "directo",
    C6: "duplicado", C7: "directo", C8: "pendiente", C9: "pendiente",
  });
});

test("un pago dividido suma exactamente el comprobante", () => {
  const f = conciliar(comprobantes, movimientos).filas.find((x) => x.comprobante.id === "C3");
  assert.deepEqual(f.movimientos.map((m) => m.id), ["M3", "M4", "M5"]);
  assert.equal(f.movimientos.reduce((t, m) => t + m.monto, 0), f.comprobante.monto);
});

test("aprender una glosa resuelve también los otros pagos de ese proveedor", () => {
  const alias = { [claveGlosa("TEF SERV INTEGRALES RP 0091")]: "Riegos Pehuén" };
  const e = estados(conciliar(comprobantes, movimientos, alias));
  assert.equal(e.C4, "directo");
  assert.equal(e.C8, "dividido");
});

test("ningún movimiento se usa dos veces", () => {
  const ids = conciliar(comprobantes, movimientos).filas.flatMap((f) => f.movimientos.map((m) => m.id));
  assert.equal(new Set(ids).size, ids.length);
});

test("no une pagos con más de tres días de diferencia", () => {
  const c = [{ id: "A", fecha: "2025-11-01", proveedor: "Packing Nevada", monto: 100 }];
  const m = [{ id: "B", fecha: "2025-11-05", glosa: "TRANSF A PACKING NEVADA", monto: 100 }];
  assert.equal(conciliar(c, m).filas[0].estado, "pendiente");
});
