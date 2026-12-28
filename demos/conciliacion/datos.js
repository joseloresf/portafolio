/* Datos FICTICIOS: empresas, fechas y montos son inventados. */
const Datos = (() => {
  const LIMITE = 5000000; // tope por transferencia del banco de ejemplo
  const comprobantes = [
    { id: "C1", fecha: "2025-11-03", proveedor: "Ferretería Los Robles", monto: 186400 },
    { id: "C2", fecha: "2025-11-04", proveedor: "Transportes Quilén", monto: 1250000 },
    { id: "C3", fecha: "2025-11-05", proveedor: "Insumos Valle Azul", monto: 12600000 },
    { id: "C4", fecha: "2025-11-06", proveedor: "Riegos Pehuén", monto: 742300 },
    { id: "C5", fecha: "2025-11-07", proveedor: "Taller Mecánico Andes", monto: 318900 },
    { id: "C6", fecha: "2025-11-07", proveedor: "Taller Mecánico Andes", monto: 318900 },
    { id: "C7", fecha: "2025-11-10", proveedor: "Energía Litoral", monto: 94870 },
    { id: "C8", fecha: "2025-11-11", proveedor: "Riegos Pehuén", monto: 7300000 },
    { id: "C9", fecha: "2025-11-12", proveedor: "Packing Nevada", monto: 2180000 },
  ];
  const movimientos = [
    { id: "M1", fecha: "2025-11-03", glosa: "TRANSF A FERRETERIA LOS ROBLES LTDA", monto: 186400 },
    { id: "M2", fecha: "2025-11-04", glosa: "TRANSF A TRANSPORTES QUILEN", monto: 1250000 },
    { id: "M3", fecha: "2025-11-05", glosa: "TRANSF A INSUMOS VALLE AZUL SPA", monto: 5000000 },
    { id: "M4", fecha: "2025-11-05", glosa: "TRANSF A INSUMOS VALLE AZUL SPA", monto: 5000000 },
    { id: "M5", fecha: "2025-11-06", glosa: "TRANSF A INSUMOS VALLE AZUL SPA", monto: 2600000 },
    { id: "M6", fecha: "2025-11-06", glosa: "TEF SERV INTEGRALES RP 0091", monto: 742300 },
    { id: "M7", fecha: "2025-11-07", glosa: "TRANSF A TALLER MECANICO ANDES", monto: 318900 },
    { id: "M8", fecha: "2025-11-10", glosa: "COMISION MANTENCION CUENTA", monto: 8900 },
    { id: "M9", fecha: "2025-11-11", glosa: "TEF SERV INTEGRALES RP 0114", monto: 5000000 },
    { id: "M10", fecha: "2025-11-12", glosa: "TEF SERV INTEGRALES RP 0115", monto: 2300000 },
    { id: "M11", fecha: "2025-11-12", glosa: "PAGO ENERGIA LITORAL SA", monto: 94870 },
  ];
  return { LIMITE, comprobantes, movimientos };
})();
if (typeof module !== "undefined") module.exports = Datos;
