const vista = document.getElementById("vista");
let alias = {};
let aviso = "";

const plata = (n) => "$" + n.toLocaleString("es-CL");
const fecha = (f) => f.slice(8) + "/" + f.slice(5, 7);
const ESTADOS = {
  directo: ["Conciliado", "bien", () => "Coinciden monto, fecha y proveedor."],
  dividido: ["Conciliado", "bien", (f) => `El pago salió en ${f.movimientos.length} transferencias que suman el total.`],
  revisar: ["Por revisar", "ojo", () => "Coincide el monto, pero el banco no nombra al proveedor."],
  duplicado: ["Posible duplicado", "mal", () => "Mismo proveedor, monto y fecha que otro comprobante."],
  pendiente: ["Sin movimiento", "mal", () => "No aparece en el banco dentro de 3 días."],
};

function dibujar() {
  const r = Conciliar.conciliar(Datos.comprobantes, Datos.movimientos, alias);
  const listos = r.filas.filter((f) => f.estado === "directo" || f.estado === "dividido");
  vista.innerHTML = `
  <p>Cada comprobante de pago se busca en la cartola del banco. Lo seguro se concilia solo y lo dudoso queda para que decida una persona. El banco de ejemplo permite hasta ${plata(Datos.LIMITE)} por transferencia.</p>
  <dl class="cifras">
    <div><dt>Comprobantes conciliados</dt><dd class="num">${listos.length} de ${r.filas.length}</dd></div>
    <div><dt>Monto conciliado</dt><dd class="num">${plata(listos.reduce((t, f) => t + f.comprobante.monto, 0))}</dd></div>
  </dl>
  <p class="regla" role="status" ${aviso ? "" : "hidden"}>${aviso}</p>
  <section class="bloque"><h2>Comprobantes</h2><div>${r.filas.map((f) => {
    const [nombre, clase, motivo] = ESTADOS[f.estado];
    return `<article class="calce"><div><strong>${f.comprobante.proveedor}</strong><small class="num">${fecha(f.comprobante.fecha)}, ${plata(f.comprobante.monto)}</small></div>
      <div>${f.movimientos.map((m) => `<span class="glosa num">${m.glosa}<small>${fecha(m.fecha)}, ${plata(m.monto)}</small></span>`).join("") || "<small>Sin movimiento asociado</small>"}</div>
      <div><strong class="${clase}">${nombre}</strong><small>${motivo(f)}</small>${f.estado === "revisar" ? `<button class="paso" data-confirmar="${f.comprobante.id}">Es ${f.comprobante.proveedor}</button>` : ""}</div></article>`;
  }).join("")}</div></section>
  <section class="bloque"><h2>Movimientos sin comprobante</h2><div class="tabla"><table><tbody>${r.sinComprobante.map((m) => `<tr><td>${fecha(m.fecha)}</td><td style="text-align:left;white-space:normal">${m.glosa}</td><td class="num">${plata(m.monto)}</td></tr>`).join("")}</tbody></table></div></section>`;
  vista.querySelector("[data-confirmar]")?.addEventListener("click", (e) => {
    const f = r.filas.find((x) => x.comprobante.id === e.target.dataset.confirmar);
    const clave = Conciliar.claveGlosa(f.movimientos[0].glosa);
    alias = { ...alias, [clave]: f.comprobante.proveedor };
    aviso = `Aprendido: “${clave}” es ${f.comprobante.proveedor}. Con eso también se concilió su otro pago, que venía dividido.`;
    dibujar();
  });
}
document.getElementById("reiniciar").addEventListener("click", () => {
  alias = {};
  aviso = "";
  dibujar();
});
dibujar();
