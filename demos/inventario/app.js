const vista = document.getElementById("vista");
let datos = Datos.crear();
let elegido = 1;
let mensaje = null;

const numero = (n) => Math.abs(n).toLocaleString("es-CL", { maximumFractionDigits: 2 });
const conSigno = (n) => (n < 0 ? "−" : "+") + numero(n);
const fecha = (f) => `${f.slice(8, 10)}/${f.slice(5, 7)}/${f.slice(0, 4)} ${f.slice(11, 16)}`;
const ahora = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

function dibujar() {
  const { productos, movimientos } = datos;
  const p = productos.find((x) => x.id === elegido);
  const s = Inventario.stock(movimientos, p.id);
  const categorias = [...new Set(productos.map((x) => x.categoria))];
  vista.innerHTML = `
  <p>Elige un producto y registra una entrada o una salida. El stock se calcula con el historial de movimientos.</p>
  <div class="bodega">
    <section aria-label="Productos">${categorias.map((c) => `<h2>${c}</h2><ul>${productos.filter((x) => x.categoria === c).map((x) => {
      const n = Inventario.stock(movimientos, x.id);
      return `<li><button id="p${x.id}" data-producto="${x.id}" aria-pressed="${x.id === elegido}"><span>${x.nombre}</span><span class="num ${n ? "" : "mal"}">${n ? `${numero(n)} ${x.unidad}` : "Sin stock"}</span></button></li>`;
    }).join("")}</ul>`).join("")}</section>
    <section class="bloque" aria-label="Ficha del producto">
      <h2>${p.nombre}</h2>
      <dl class="cifras"><div><dt>Stock disponible</dt><dd class="num">${numero(s)} ${p.unidad}</dd></div><div><dt>Categoría</dt><dd class="menor">${p.categoria}</dd></div></dl>
      <form class="movimiento" novalidate>
        <label>Tipo<select name="tipo"><option value="salida">Salida</option><option value="entrada">Entrada</option></select></label>
        <label>Cantidad (${p.unidad})<input name="cantidad" type="number" min="0" step="0.01" inputmode="decimal" aria-describedby="mensaje"></label>
        <button type="submit">Registrar movimiento</button>
      </form>
      <p id="mensaje" role="status" class="${mensaje?.error ? "mal" : "bien"}">${mensaje?.texto || ""}</p>
      <div class="tabla"><table><thead><tr><th>Día y hora</th><th>Cantidad (${p.unidad})</th></tr></thead><tbody>${Inventario.historial(movimientos, p.id).map((m) => `<tr><td class="num">${fecha(m.fecha)}</td><td class="num">${conSigno(m.cantidad)}</td></tr>`).join("")}</tbody></table></div>
    </section>
  </div>`;
}

vista.addEventListener("click", (e) => {
  const b = e.target.closest("[data-producto]");
  if (!b) return;
  elegido = +b.dataset.producto;
  mensaje = null;
  dibujar();
  document.getElementById(b.id).focus();
  if (matchMedia("(max-width: 720px)").matches) vista.querySelector(".bloque").scrollIntoView();
});
vista.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const tipo = f.get("tipo");
  const p = datos.productos.find((x) => x.id === elegido);
  const r = Inventario.registrar(datos.movimientos, { producto: elegido, tipo, cantidad: f.get("cantidad"), fecha: ahora() });
  if (r.error) {
    mensaje = { error: true, texto: r.error + (r.disponible != null ? ` Quedan ${numero(r.disponible)} ${p.unidad}.` : "") };
  } else {
    datos.movimientos = r.movimientos;
    mensaje = { texto: tipo === "salida" ? "Salida registrada." : "Entrada registrada." };
  }
  dibujar();
  const form = vista.querySelector("form");
  form.tipo.value = tipo;
  if (r.error) form.cantidad.value = f.get("cantidad");
  form.cantidad.focus({ preventScroll: true });
});
document.getElementById("reiniciar").addEventListener("click", () => {
  datos = Datos.crear();
  elegido = 1;
  mensaje = null;
  dibujar();
});
dibujar();
