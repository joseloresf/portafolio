/* Pantallas. Los cálculos viven en calculo.js y los datos en datos.js. */
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const TODOS = [...MESES.keys()];
const VISTAS = ["anio", "mes", "movimientos", "recortar"];
const vista = document.getElementById("vista");

const estadoInicial = () => ({
  vista: "anio",
  mes: 11,
  modo: "proporcional",
  soloPendientes: false,
  oferta: null, // regla propuesta tras clasificar un movimiento
  recortes: {},
  datos: Datos.crear(),
});
let estado = estadoInicial();

const plata = (n) => (Math.round(n) < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("es-CL");
const signo = (n) => (n < 0 ? "mal" : "");
const seguro = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- Año ---------- */
function verAnio() {
  const filas = TODOS.map((m) => Calculo.resumenMes(estado.datos, m));
  const total = (campo) => filas.reduce((t, r) => t + r[campo], 0);
  return `
  <dl class="cifras">
    <div><dt>Ingresos del año</dt><dd class="num">${plata(total("ingresos"))}</dd></div>
    <div><dt>Gastos del año</dt><dd class="num">${plata(total("gastos"))}</dd></div>
    <div><dt>Quedó disponible</dt><dd class="num">${plata(total("saldo"))}</dd></div>
  </dl>
  <section class="bloque">
    <h2>Ingresos y gastos por mes</h2>
    <div class="leyenda"><span><i style="background:var(--ingreso)"></i>Ingresos</span><span><i style="background:var(--gasto)"></i>Gastos</span></div>
    <div class="grafico">${grafico(filas)}<div class="globo" hidden></div></div>
  </section>
  <section class="bloque">
    <h2>Detalle por mes</h2>
    <div class="tabla"><table>
      <thead><tr><th>Mes</th><th>Ingresos</th><th>Gastos</th><th>Queda</th><th>Por clasificar</th></tr></thead>
      <tbody>${filas.map((r) => `<tr>
        <td><button class="enlace" data-abrir="${r.mes}">${MESES[r.mes]}</button></td>
        <td class="num">${plata(r.ingresos)}</td><td class="num">${plata(r.gastos)}</td>
        <td class="num ${signo(r.saldo)}">${plata(r.saldo)}</td><td class="num">${r.sinClasificar}</td></tr>`).join("")}</tbody>
    </table></div>
  </section>`;
}

function grafico(filas) {
  const ancho = Math.max(320, Math.min(1000, vista.clientWidth || 1000));
  const alto = ancho < 560 ? 230 : 290;
  const m = { izq: 44, arr: 10, aba: 28 };
  const tope = Math.ceil(Math.max(...filas.flatMap((r) => [r.ingresos, r.gastos])) / 1e6) * 1e6;
  const y = (v) => m.arr + (alto - m.arr - m.aba) * (1 - v / tope);
  const paso = (ancho - m.izq) / 12;
  const barra = Math.min(20, paso / 2 - 3);
  const forma = (x, v, color) => {
    const y1 = y(v), y0 = y(0), r = 4;
    return `<path fill="${color}" d="M${x},${y0}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + barra - r}Q${x + barra},${y1} ${x + barra},${y1 + r}V${y0}Z"/>`;
  };
  let s = "";
  for (let v = 0; v <= tope; v += 1e6)
    s += `<line x1="${m.izq}" x2="${ancho}" y1="${y(v)}" y2="${y(v)}" stroke="var(--linea)"/><text x="${m.izq - 8}" y="${y(v) + 4}" text-anchor="end">${v ? `$${v / 1e6} M` : "$0"}</text>`;
  filas.forEach((r, i) => {
    const c = m.izq + paso * (i + 0.5);
    s += forma(c - barra - 1, r.ingresos, "var(--ingreso)") + forma(c + 1, r.gastos, "var(--gasto)");
    s += `<text x="${c}" y="${alto - 8}" text-anchor="middle">${ancho < 560 ? MESES[i][0] : MESES[i].slice(0, 3)}</text>`;
    s += `<rect class="zona" data-abrir="${i}" data-centro="${(c / ancho) * 100}" x="${m.izq + paso * i}" y="${m.arr}" width="${paso}" height="${alto - m.arr}"/>`;
  });
  return `<svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="Ingresos y gastos de cada mes. Los montos están en la tabla siguiente.">${s}</svg>`;
}

vista.addEventListener("pointerover", (e) => {
  const globo = vista.querySelector(".globo");
  if (!globo) return;
  const zona = e.target.closest(".zona");
  globo.hidden = !zona;
  if (!zona) return;
  const r = Calculo.resumenMes(estado.datos, +zona.dataset.abrir);
  globo.innerHTML = `<strong>${MESES[r.mes]}</strong><br>Ingresos ${plata(r.ingresos)}<br>Gastos ${plata(r.gastos)}<br>Queda ${plata(r.saldo)}`;
  globo.style.left = Math.max(12, Math.min(88, +zona.dataset.centro)) + "%";
  globo.style.top = "8px";
});
vista.addEventListener("pointerleave", () => {
  const globo = vista.querySelector(".globo");
  if (globo) globo.hidden = true;
});

/* ---------- Mes ---------- */
const selectorMes = () => `
  <div class="selector">
    <button class="paso" id="mes-antes" data-paso="-1" ${estado.mes === 0 ? "disabled" : ""}>Anterior</button>
    <h2 aria-live="polite">${MESES[estado.mes]}</h2>
    <button class="paso" id="mes-despues" data-paso="1" ${estado.mes === 11 ? "disabled" : ""}>Siguiente</button>
  </div>`;

function verMes() {
  const r = Calculo.resumenMes(estado.datos, estado.mes);
  const cats = Calculo.porCategoria(estado.datos, [estado.mes]);
  const mayor = cats[0]?.promedio || 1;
  const proporcional = estado.modo === "proporcional";
  const fila = (t, f) => `<tr><td>${t}</td><td class="num">${f(r.camila)}</td><td class="num">${f(r.diego)}</td></tr>`;
  return `${selectorMes()}
  <dl class="cifras">
    <div><dt>Ingresos</dt><dd class="num">${plata(r.ingresos)}</dd></div>
    <div><dt>Gastos</dt><dd class="num">${plata(r.gastos)}</dd></div>
    <div><dt>Queda</dt><dd class="num ${signo(r.saldo)}">${plata(r.saldo)}</dd></div>
  </dl>
  <section class="bloque">
    <div class="selector" style="justify-content:space-between"><h2 style="text-align:left">Cómo se reparte</h2>
      <div class="segmento" role="group" aria-label="Forma de repartir">
        <button id="modo-p" data-modo="proporcional" aria-pressed="${proporcional}">Proporcional</button>
        <button id="modo-f" data-modo="fondo" aria-pressed="${!proporcional}">Fondo común</button>
      </div></div>
    ${proporcional
      ? `<p class="nota">Cada uno aporta a la casa según lo que gana: Camila ${Math.round(r.parteCamila * 100)} % y Diego ${100 - Math.round(r.parteCamila * 100)} %.</p>
        <div class="tabla"><table><thead><tr><th></th><th>Camila</th><th>Diego</th></tr></thead><tbody>
        ${fila("Ingreso", (p) => plata(p.ingreso))}${fila("Aporte a la casa", (p) => plata(-p.aporte))}${fila("Gastos personales", (p) => plata(-p.personales))}
        ${fila("<strong>Le queda</strong>", (p) => `<strong class="${signo(p.queda)}">${plata(p.queda)}</strong>`)}</tbody></table></div>`
      : `<p class="nota">Todo entra a una sola cuenta y todo sale de ahí.</p>
        <div class="tabla"><table><tbody>
        <tr><td>Entra al fondo</td><td class="num">${plata(r.ingresos)}</td></tr>
        <tr><td>Gastos de la casa</td><td class="num">${plata(-r.casa)}</td></tr>
        <tr><td>Gastos personales de ambos</td><td class="num">${plata(-(r.camila.personales + r.diego.personales))}</td></tr>
        <tr><td><strong>Queda en el fondo</strong></td><td class="num"><strong class="${signo(r.saldo)}">${plata(r.saldo)}</strong></td></tr></tbody></table></div>`}
  </section>
  <section class="bloque">
    <h2>En qué se fue</h2>
    <div class="tabla"><table><tbody>${cats.map((c) => `<tr><td>${seguro(c.nombre)}</td>
      <td style="width:55%"><span class="barra" style="width:${(c.promedio / mayor) * 100}%"></span></td><td class="num">${plata(c.promedio)}</td></tr>`).join("")}</tbody></table></div>
  </section>`;
}

/* ---------- Movimientos ---------- */
function verMovimientos() {
  const { datos } = estado;
  const delMes = datos.movimientos.filter((m) => m.mes === estado.mes).sort((a, b) => a.dia - b.dia);
  const pendientes = delMes.filter((m) => !Calculo.categoriaDe(m, datos.reglas)).length;
  const lista = estado.soloPendientes ? delMes.filter((m) => !Calculo.categoriaDe(m, datos.reglas) || m.id === estado.oferta?.id) : delMes;
  const o = estado.oferta;
  return `${selectorMes()}
  <p class="nota">Cada línea llega como la escribe el banco. Las reglas la clasifican solas; si corriges una, puedes guardar la corrección como regla nueva.</p>
  ${o ? `<div class="regla" role="status"><span>¿Clasificar siempre <strong>${seguro(o.texto)}</strong> como <strong>${seguro(o.categoria)}</strong>?</span>
    <span><button class="principal" data-regla="si">Guardar regla</button><button data-regla="no">Solo esta vez</button></span></div>` : ""}
  <div class="segmento" role="group" aria-label="Filtrar" style="justify-self:start">
    <button id="f-todos" data-filtro="todos" aria-pressed="${!estado.soloPendientes}">Todos (${delMes.length})</button>
    <button id="f-pend" data-filtro="pendientes" aria-pressed="${estado.soloPendientes}">Por clasificar (${pendientes})</button>
  </div>
  <div>${lista.map((m) => {
    const c = Calculo.categoriaDe(m, datos.reglas);
    return `<div class="mov ${c ? "" : "pendiente"}"><span class="num">${String(m.dia).padStart(2, "0")}/${String(m.mes + 1).padStart(2, "0")}</span>
      <span>${seguro(m.texto)}<small>${Datos.PERSONAS[m.quien]}</small></span><span class="num monto">${plata(m.monto)}</span>
      <label><span class="oculto">Categoría de ${seguro(m.texto)}</span><select id="cat-${m.id}" data-mov="${m.id}">
        ${c ? "" : "<option selected disabled value=''>Elige una categoría</option>"}
        ${Object.keys(Datos.CATEGORIAS).map((k) => `<option ${k === c ? "selected" : ""}>${k}</option>`).join("")}</select></label></div>`;
  }).join("") || "<p>No queda nada por clasificar en este mes.</p>"}</div>`;
}

/* ---------- Dónde recortar ---------- */
function verRecortar() {
  const cats = Calculo.porCategoria(estado.datos, TODOS);
  const mayor = cats[0].promedio;
  return `
  <p>Elige cuánto bajar en cada categoría. Es una simulación sobre el promedio mensual del año y no cambia los movimientos.</p>
  <dl class="cifras" aria-live="polite">
    <div><dt>Ahorro al mes</dt><dd class="num" id="ahorro"></dd></div>
    <div><dt>Ahorro en un año</dt><dd class="num" id="ahorro-anual"></dd></div>
  </dl>
  <div>${cats.map((c) => {
    const tipo = Datos.CATEGORIAS[c.nombre];
    const v = estado.recortes[c.nombre] || 0;
    return `<div class="recorte"><span>${seguro(c.nombre)}<small>${tipo ? tipo[0].toUpperCase() + tipo.slice(1) : "Falta clasificar"}</small></span>
      <span class="pista"><span class="barra" style="width:${(c.promedio / mayor) * 100}%"></span></span>
      <span class="num monto">${plata(c.promedio)}</span>
      ${tipo === "ajustable" || tipo === "recortable"
        ? `<label><span class="oculto">Bajar ${seguro(c.nombre)}</span><input type="range" min="0" max="100" step="5" value="${v}" data-recorte="${seguro(c.nombre)}"><output class="num">${v} %</output></label>`
        : `<span class="nota fijo">${tipo ? "No se simula" : "Clasifícalo en Movimientos"}</span>`}</div>`;
  }).join("")}</div>`;
}
function pintarAhorro() {
  const a = Calculo.ahorroMensual(Calculo.porCategoria(estado.datos, TODOS), estado.recortes);
  document.getElementById("ahorro").textContent = plata(a);
  document.getElementById("ahorro-anual").textContent = plata(a * 12);
}

/* ---------- Dibujo y eventos ---------- */
function dibujar() {
  const foco = document.activeElement?.id;
  document.querySelectorAll("[role=tab]").forEach((t) => {
    const activa = t.dataset.vista === estado.vista;
    t.setAttribute("aria-selected", activa);
    t.tabIndex = activa ? 0 : -1;
  });
  vista.setAttribute("aria-labelledby", `tab-${estado.vista}`);
  vista.innerHTML = { anio: verAnio, mes: verMes, movimientos: verMovimientos, recortar: verRecortar }[estado.vista]();
  if (estado.vista === "recortar") pintarAhorro();
  if (foco) document.getElementById(foco)?.focus();
}
function irA(nombre) {
  estado.vista = nombre;
  estado.oferta = null;
  dibujar();
}

document.querySelector("nav").addEventListener("click", (e) => {
  const t = e.target.closest("[data-vista]");
  if (t) irA(t.dataset.vista);
});
document.querySelector("nav").addEventListener("keydown", (e) => {
  const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!paso) return;
  irA(VISTAS[(VISTAS.indexOf(estado.vista) + paso + 4) % 4]);
  document.getElementById(`tab-${estado.vista}`).focus();
});
document.getElementById("reiniciar").addEventListener("click", () => {
  estado = { ...estadoInicial(), vista: estado.vista };
  dibujar();
});
vista.addEventListener("click", (e) => {
  const b = e.target.closest("[data-abrir],[data-paso],[data-modo],[data-filtro],[data-regla]");
  if (!b) return;
  const d = b.dataset;
  if (d.abrir) { estado.mes = +d.abrir; irA("mes"); vista.focus(); window.scrollTo(0, 0); return; }
  if (d.paso) { estado.mes += +d.paso; estado.oferta = null; }
  if (d.modo) estado.modo = d.modo;
  if (d.filtro) { estado.soloPendientes = d.filtro === "pendientes"; estado.oferta = null; }
  if (d.regla) {
    if (d.regla === "si") {
      // La regla nueva va primero para que mande sobre las anteriores
      estado.datos.reglas.unshift({ texto: estado.oferta.texto, categoria: estado.oferta.categoria });
    }
    estado.oferta = null;
  }
  dibujar();
});
vista.addEventListener("change", (e) => {
  const id = e.target.dataset.mov;
  if (!id) return;
  const mov = estado.datos.movimientos.find((m) => m.id === id);
  mov.categoria = e.target.value;
  estado.oferta = { id, texto: Calculo.sugerirTexto(mov.texto), categoria: mov.categoria };
  dibujar();
});
vista.addEventListener("input", (e) => {
  const c = e.target.dataset.recorte;
  if (!c) return;
  estado.recortes[c] = +e.target.value;
  e.target.nextElementSibling.textContent = `${e.target.value} %`;
  pintarAhorro();
});
let ancho = innerWidth;
addEventListener("resize", () => {
  if (innerWidth !== ancho && estado.vista === "anio") dibujar();
  ancho = innerWidth;
});
dibujar();
