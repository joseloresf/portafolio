/* Datos FICTICIOS: productos, cantidades y fechas son inventados. */
const Datos = (() => {
  const productos = [
    { id: 1, nombre: "Acarex Demo 20", categoria: "Acaricidas", unidad: "L" },
    { id: 2, nombre: "Ácaro Stop Demo", categoria: "Acaricidas", unidad: "L" },
    { id: 3, nombre: "Bacterin Demo", categoria: "Bactericidas", unidad: "kg" },
    { id: 4, nombre: "Cobre Azul Demo", categoria: "Bactericidas", unidad: "kg" },
    { id: 5, nombre: "Alga Viva Demo", categoria: "Fertilizantes líquidos", unidad: "L" },
    { id: 6, nombre: "Calcio Foliar Demo", categoria: "Fertilizantes líquidos", unidad: "L" },
    { id: 7, nombre: "Zinc Hoja Demo", categoria: "Fertilizantes líquidos", unidad: "L" },
  ];
  // [producto, fecha, cantidad]: positivo agrega, negativo quita
  const movimientos = [
    [1, "2025-08-04T08:30", 20], [1, "2025-09-12T07:15", -8], [1, "2025-10-03T07:40", -4.5],
    [2, "2025-08-04T08:35", 12], [2, "2025-09-25T07:10", -10], [2, "2025-10-14T07:20", -2],
    [3, "2025-08-11T09:00", 6], [3, "2025-09-02T07:30", -1.5],
    [4, "2025-08-11T09:05", 25], [4, "2025-08-28T07:05", -10], [4, "2025-10-20T07:25", -5],
    [5, "2025-08-18T10:10", 40], [5, "2025-09-15T07:00", -15], [5, "2025-10-06T07:00", -5],
    [6, "2025-08-18T10:15", 60], [6, "2025-09-22T07:30", -20], [6, "2025-10-10T07:30", -20], [6, "2025-10-27T07:30", -12.5],
    [7, "2025-09-08T09:20", 10], [7, "2025-10-01T07:45", -0.2],
  ].map(([producto, fecha, cantidad]) => ({ producto, fecha, cantidad }));
  const crear = () => ({ productos, movimientos: movimientos.map((m) => ({ ...m })) });
  return { crear };
})();
if (typeof module !== "undefined") module.exports = Datos;
