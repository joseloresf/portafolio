/* El stock no se guarda: siempre se calcula a partir de los movimientos. */
const Inventario = (() => {
  const redondear = (n) => Math.round(n * 100) / 100; // evita 0,1 + 0,2 = 0,30000000000000004

  const stock = (movimientos, producto) =>
    redondear(movimientos.filter((m) => m.producto === producto).reduce((t, m) => t + m.cantidad, 0));

  const historial = (movimientos, producto) =>
    movimientos.filter((m) => producto == null || m.producto === producto).sort((a, b) => b.fecha.localeCompare(a.fecha));

  // Devuelve la lista nueva o el motivo por el que no se puede registrar
  function registrar(movimientos, { producto, tipo, cantidad, fecha }) {
    const n = redondear(Number(cantidad));
    if (!(n > 0)) return { error: "Escribe una cantidad mayor que cero." };
    const disponible = stock(movimientos, producto);
    if (tipo === "salida" && n > disponible) return { error: "No alcanza el stock para esa salida.", disponible };
    return { movimientos: [...movimientos, { producto, fecha, cantidad: tipo === "salida" ? -n : n }] };
  }

  return { stock, historial, registrar };
})();
if (typeof module !== "undefined") module.exports = Inventario;
