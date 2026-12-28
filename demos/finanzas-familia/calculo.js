/* Reglas de negocio, separadas de la pantalla para poder probarlas. */
const Calculo = (() => {
  // La clasificación manual manda; si no hay, se usa la primera regla que calce.
  function categoriaDe(mov, reglas) {
    if (mov.categoria) return mov.categoria;
    const texto = mov.texto.toUpperCase();
    const regla = reglas.find((r) => texto.includes(r.texto));
    return regla ? regla.categoria : null;
  }

  const sumar = (lista) => lista.reduce((t, m) => t + m.monto, 0);

  function resumenMes(datos, mes) {
    const movs = datos.movimientos.filter((m) => m.mes === mes);
    const de = (quien) => sumar(movs.filter((m) => m.quien === quien));
    const ing = datos.ingresos[mes];
    const ingresos = ing.camila + ing.diego;
    const casa = de("casa");
    const parte = ingresos ? ing.camila / ingresos : 0.5;
    const aporteCamila = Math.round(casa * parte);
    const persona = (ingreso, aporte, personales) => ({
      ingreso,
      aporte,
      personales,
      queda: ingreso - aporte - personales,
    });
    const gastos = sumar(movs);
    return {
      mes,
      ingresos,
      gastos,
      saldo: ingresos - gastos,
      casa,
      parteCamila: parte,
      camila: persona(ing.camila, aporteCamila, de("camila")),
      diego: persona(ing.diego, casa - aporteCamila, de("diego")),
      sinClasificar: movs.filter((m) => !categoriaDe(m, datos.reglas)).length,
    };
  }

  function porCategoria(datos, meses) {
    const total = {};
    for (const m of datos.movimientos) {
      if (!meses.includes(m.mes)) continue;
      const c = categoriaDe(m, datos.reglas) || "Sin clasificar";
      total[c] = (total[c] || 0) + m.monto;
    }
    return Object.entries(total)
      .map(([nombre, monto]) => ({ nombre, promedio: monto / meses.length }))
      .sort((a, b) => b.promedio - a.promedio);
  }

  // recortes: { "Delivery": 25 } significa bajar Delivery un 25 %
  function ahorroMensual(categorias, recortes) {
    return categorias.reduce((t, c) => t + (c.promedio * (recortes[c.nombre] || 0)) / 100, 0);
  }

  // "COMPRA PUNTO VERDE 123" se propone como regla "PUNTO VERDE"
  function sugerirTexto(texto) {
    return texto
      .toUpperCase()
      .replace(/^(COMPRA|PAGO|PAC|TRANSF|RECARGA)\s+/, "")
      .replace(/\s+\d+$/, "")
      .trim();
  }

  return { categoriaDe, resumenMes, porCategoria, ahorroMensual, sugerirTexto };
})();
if (typeof module !== "undefined") module.exports = Calculo;
