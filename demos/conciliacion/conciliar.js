/* Motor de conciliación: une comprobantes de pago con movimientos del banco. */
const Conciliar = (() => {
  const DIAS = 3; // desfase máximo entre el comprobante y el banco
  const MAX_PARTES = 5; // en cuántas transferencias puede venir un pago

  const normalizar = (s) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  // La glosa sin números es lo que se repite de un mes a otro
  const claveGlosa = (glosa) => normalizar(glosa).replace(/\b\d+\b/g, "").replace(/\s+/g, " ").trim();

  const cerca = (a, b) => Math.abs(new Date(a) - new Date(b)) / 86400000 <= DIAS;

  function esProveedor(glosa, proveedor, alias) {
    const aprendido = alias[claveGlosa(glosa)];
    if (aprendido) return aprendido === proveedor;
    const palabras = normalizar(proveedor).split(" ").filter((p) => p.length > 3);
    const enGlosa = normalizar(glosa).split(" ");
    return palabras.length > 0 && palabras.every((p) => enGlosa.includes(p));
  }

  // Busca un grupo de movimientos que sume exactamente el monto
  function combinacion(movs, monto, desde = 0, elegidos = []) {
    if (monto === 0) return elegidos.length > 1 ? elegidos : null;
    if (elegidos.length === MAX_PARTES) return null;
    for (let i = desde; i < movs.length; i++) {
      if (movs[i].monto > monto) continue;
      const r = combinacion(movs, monto - movs[i].monto, i + 1, [...elegidos, movs[i]]);
      if (r) return r;
    }
    return null;
  }

  function conciliar(comprobantes, movimientos, alias = {}) {
    const usados = new Set();
    const vistos = new Set();
    const resultado = new Map();
    const libres = () => movimientos.filter((m) => !usados.has(m.id));
    const cerrar = (c, estado, movs) => {
      movs.forEach((m) => usados.add(m.id));
      resultado.set(c.id, { comprobante: c, estado, movimientos: movs });
    };

    for (const c of comprobantes) {
      const clave = [c.fecha, c.proveedor, c.monto].join("|");
      if (vistos.has(clave)) cerrar(c, "duplicado", []);
      vistos.add(clave);
    }
    const abiertos = () => comprobantes.filter((c) => !resultado.has(c.id));

    // De lo más seguro a lo menos seguro
    for (const c of abiertos()) {
      const m = libres().find((x) => x.monto === c.monto && cerca(x.fecha, c.fecha) && esProveedor(x.glosa, c.proveedor, alias));
      if (m) cerrar(c, "directo", [m]);
    }
    for (const c of abiertos()) {
      const grupo = combinacion(libres().filter((x) => cerca(x.fecha, c.fecha) && esProveedor(x.glosa, c.proveedor, alias)), c.monto);
      if (grupo) cerrar(c, "dividido", grupo);
    }
    // Mismo monto, pero la glosa no nombra al proveedor: decide una persona
    for (const c of abiertos()) {
      const iguales = libres().filter((x) => x.monto === c.monto && cerca(x.fecha, c.fecha) && !alias[claveGlosa(x.glosa)]);
      if (iguales.length === 1) cerrar(c, "revisar", iguales);
    }
    for (const c of abiertos()) cerrar(c, "pendiente", []);

    return { filas: comprobantes.map((c) => resultado.get(c.id)), sinComprobante: libres() };
  }

  return { conciliar, claveGlosa };
})();
if (typeof module !== "undefined") module.exports = Conciliar;
