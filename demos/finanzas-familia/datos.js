/*
 * Datos FICTICIOS. Personas, comercios y montos son inventados.
 * Se generan con una semilla fija para que la demostración siempre se vea igual.
 */
const Datos = (() => {
  function azar(semilla) {
    let s = semilla;
    return () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }

  const PERSONAS = { camila: "Camila", diego: "Diego", casa: "Casa" };

  // tipo: necesario | ajustable | recortable
  const CATEGORIAS = {
    Vivienda: "necesario",
    "Cuentas básicas": "necesario",
    Salud: "necesario",
    Supermercado: "ajustable",
    Transporte: "ajustable",
    Delivery: "recortable",
    Restaurantes: "recortable",
    Suscripciones: "recortable",
    Ropa: "recortable",
    Entretención: "recortable",
  };

  const REGLAS = [
    { texto: "ARRIENDO", categoria: "Vivienda" },
    { texto: "GASTOS COMUNES", categoria: "Vivienda" },
    { texto: "LUZ DEL VALLE", categoria: "Cuentas básicas" },
    { texto: "AGUAS CLARAS", categoria: "Cuentas básicas" },
    { texto: "INTERNET HOGAR", categoria: "Cuentas básicas" },
    { texto: "FARMACIA", categoria: "Salud" },
    { texto: "LOS AROMOS", categoria: "Supermercado" },
    { texto: "BENCINERA", categoria: "Transporte" },
    { texto: "RECARGA PASAJE", categoria: "Transporte" },
    { texto: "PEDIDO RAYO", categoria: "Delivery" },
    { texto: "RESTAURANT", categoria: "Restaurantes" },
    { texto: "CINE EN CASA", categoria: "Suscripciones" },
    { texto: "MUSICA SIN FIN", categoria: "Suscripciones" },
    { texto: "TIENDA NORTE", categoria: "Ropa" },
    { texto: "ENTRADAS", categoria: "Entretención" },
  ];

  // [texto del banco, de quién, monto base, veces mínimas, veces máximas, variación]
  const PLANTILLAS = [
    ["TRANSF ARRIENDO DEPTO", "casa", 720000, 1, 1, 0],
    ["PAC GASTOS COMUNES EDIFICIO", "casa", 128000, 1, 1, 0.12],
    ["PAC LUZ DEL VALLE", "casa", 46000, 1, 1, 0.25],
    ["PAC AGUAS CLARAS", "casa", 23000, 1, 1, 0.2],
    ["PAC INTERNET HOGAR", "casa", 25990, 1, 1, 0],
    ["COMPRA SUPERMERCADO LOS AROMOS", "casa", 92000, 3, 5, 0.35],
    ["COMPRA PEDIDO RAYO", "casa", 17500, 4, 10, 0.4],
    ["COMPRA FARMACIA CENTRAL", "camila", 21000, 0, 2, 0.5],
    ["COMPRA FARMACIA CENTRAL", "diego", 19000, 0, 2, 0.5],
    ["COMPRA BENCINERA RUTA 9", "diego", 42000, 1, 3, 0.2],
    ["RECARGA PASAJE METRO", "camila", 15000, 2, 3, 0.1],
    ["COMPRA RESTAURANT EL FAROL", "casa", 38000, 1, 4, 0.4],
    ["PAGO CINE EN CASA", "casa", 9990, 1, 1, 0],
    ["PAGO MUSICA SIN FIN", "diego", 5490, 1, 1, 0],
    ["COMPRA TIENDA NORTE", "camila", 45000, 0, 2, 0.5],
    ["COMPRA TIENDA NORTE", "diego", 39000, 0, 1, 0.5],
    ["COMPRA ENTRADAS TEATRO", "casa", 32000, 0, 2, 0.4],
    // Sin regla a propósito: quedan por clasificar en la demostración
    ["COMPRA COMERCIAL QUILA 204", "casa", 27000, 1, 2, 0.5],
    ["COMPRA PUNTO VERDE", "camila", 14000, 0, 2, 0.4],
  ];

  function crear() {
    const r = azar(2025);
    const movimientos = [];
    const ingresos = [];
    for (let mes = 0; mes < 12; mes++) {
      const extra = mes === 8 ? 120000 : mes === 11 ? 260000 : 0;
      ingresos.push({ camila: 1450000 + extra, diego: 1180000 + extra });
      const temporada = mes === 11 ? 1.35 : mes === 1 ? 1.15 : 1;
      for (const [texto, quien, base, min, max, variacion] of PLANTILLAS) {
        const veces = min + Math.floor(r() * (max - min + 1));
        for (let i = 0; i < veces; i++) {
          const factor = 1 + (r() * 2 - 1) * variacion;
          const ajuste = variacion > 0.3 ? temporada : 1;
          movimientos.push({
            id: `m${movimientos.length + 1}`,
            mes,
            dia: 1 + Math.floor(r() * 28),
            texto,
            quien,
            monto: Math.round((base * factor * ajuste) / 10) * 10,
            categoria: null, // solo se llena al clasificar a mano
          });
        }
      }
    }
    return { ingresos, movimientos, reglas: REGLAS.map((x) => ({ ...x })) };
  }

  return { crear, PERSONAS, CATEGORIAS };
})();
if (typeof module !== "undefined") module.exports = Datos;
