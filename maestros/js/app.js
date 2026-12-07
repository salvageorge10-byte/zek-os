/* ==========================================================================
   MAESTROS · Carta, promos, reseñas, pedido y envío por WhatsApp
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------- Datos (con borrador local de admin.html si existe) ---------- */
  const CLAVE_BORRADOR = "maestros.borrador";
  const CLAVE_PEDIDO = "maestros.pedido";
  const CLAVE_CLIENTE = "maestros.cliente";
  let D = window.MAESTROS;
  try {
    const b = localStorage.getItem(CLAVE_BORRADOR);
    if (b) { D = JSON.parse(b); document.getElementById("avisoBorrador").hidden = false; }
  } catch (e) { /* borrador ilegible: se usa la carta publicada */ }

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => fmt.format(n).replace(/ /g, " ");
  const soloDigitos = (t) => String(t || "").replace(/\D/g, "");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dibujar = (p, o) => window.MaestrosPizza.dibujar(p, o);

  const disponibles = (lista) => (lista || []).filter((p) => p.disponible !== false);
  const PIZZAS = disponibles(D.pizzas);
  const SABORES = disponibles(D.empanadas.sabores);
  const OTROS = disponibles(D.otros);
  const PROMOS = disponibles(D.promos);
  const EMP = D.empanadas;

  /* Índice de todo lo que se puede pedir: id → producto con su tipo */
  const INDICE = new Map();
  PIZZAS.forEach((p) => INDICE.set(p.id, { ...p, tipo: "pizza" }));
  SABORES.forEach((p) => INDICE.set(p.id, { ...p, tipo: "empanada" }));
  OTROS.forEach((p) => INDICE.set(p.id, { ...p, tipo: "otro" }));
  PROMOS.filter((p) => p.accion === "agregar" && p.precio > 0)
    .forEach((p) => INDICE.set(p.id, { ...p, nombre: "Promo " + p.titulo, tipo: "promo" }));

  /* ---------- Pedido ---------- */
  let pedido = {};
  try { pedido = JSON.parse(localStorage.getItem(CLAVE_PEDIDO)) || {}; } catch (e) { pedido = {}; }
  Object.keys(pedido).forEach((id) => { if (!INDICE.has(id) || !(pedido[id] > 0)) delete pedido[id]; });

  const cantidad = (id) => pedido[id] || 0;
  const totalEmpanadas = () => SABORES.reduce((s, p) => s + cantidad(p.id), 0);

  function calcular() {
    let sueltos = 0, items = 0;
    for (const [id, n] of Object.entries(pedido)) {
      const p = INDICE.get(id);
      items += n;
      if (p.tipo !== "empanada") sueltos += p.precio * n;
    }
    const nEmp = totalEmpanadas();
    const docenas = Math.floor(nEmp / 12);
    const sueltas = nEmp % 12;
    const empanadas = docenas * EMP.precioDocena + sueltas * EMP.precioUnidad;
    return { items, nEmp, docenas, sueltas, empanadas, total: sueltos + empanadas };
  }

  function cambiar(id, delta, silencioso) {
    const n = Math.max(0, cantidad(id) + delta);
    if (n === 0) delete pedido[id]; else pedido[id] = n;
    localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(pedido));
    actualizar();
    if (delta > 0) {
      $$(".btn-carrito").forEach((btn) => { btn.classList.remove("salta"); void btn.offsetWidth; btn.classList.add("salta"); });
    }
  }

  /* ---------- Controles ---------- */
  function control(id, nombre) {
    const n = cantidad(id);
    if (!n) return `<button type="button" class="mas" data-mas="${esc(id)}" aria-label="Agregar ${esc(nombre)}">+</button>`;
    return `<div class="stepper" role="group" aria-label="Cantidad de ${esc(nombre)}">
      <button type="button" data-menos="${esc(id)}" aria-label="Quitar uno">−</button>
      <output>${n}</output>
      <button type="button" data-mas="${esc(id)}" aria-label="Agregar uno">+</button>
    </div>`;
  }
  /* Pizzas: el precio es el botón; cuando ya está en el pedido, pasa a stepper */
  const PRECIO_DE = (p) => p.tipo === "empanada" ? EMP.precioUnidad : p.precio;
  const ROTULO = (p) => p.tipo === "pizza" ? "Grande · 8 porciones" : "Por unidad";
  const NOMBRE = (p) => (p.tipo === "pizza" ? "pizza " : p.tipo === "empanada" ? "empanada de " : "") + p.nombre;
  function controlPrecio(id) {
    const p = INDICE.get(id), n = cantidad(id), precio = PRECIO_DE(p);
    if (!n) return `<button type="button" class="precio-btn" data-mas="${esc(id)}" aria-label="Agregar ${esc(NOMBRE(p))}, ${plata(precio)}">
      <span class="precio-txt"><span>${esc(ROTULO(p))}</span><b>${plata(precio)}</b></span><i aria-hidden="true">+</i></button>`;
    return `<div class="stepper ancho" role="group" aria-label="Cantidad de ${esc(NOMBRE(p))}">
      <button type="button" data-menos="${esc(id)}" aria-label="Quitar una">−</button>
      <output>${n}</output><small>${plata(precio * n)}</small>
      <button type="button" data-mas="${esc(id)}" aria-label="Agregar una">+</button>
    </div>`;
  }
  function pintarControl(el) {
    const id = el.dataset.control, p = INDICE.get(id);
    if (!p) return;
    el.innerHTML = el.dataset.estilo === "precio" ? controlPrecio(id) : control(id, p.tipo === "empanada" ? "empanada de " + p.nombre : p.nombre);
  }

  /* ---------- Pizzas ---------- */
  let filtro = "todas";
  const sinBase = (t) => {
    const r = String(t || "").replace(/^salsa de tomates?,\s*mozzarella(,\s*| y )/i, "");
    return r.charAt(0).toUpperCase() + r.slice(1);
  };
  const disco = (p) => p.foto
    ? `<div class="pizza-foto"><img src="${esc(p.foto)}" alt="Pizza ${esc(p.nombre)}" loading="lazy" width="640" height="560"></div>`
    : `<div class="disco">${dibujar(p)}</div>`;

  function renderPizzas() {
    const lista = filtro === "todas" ? PIZZAS : PIZZAS.filter((p) => (p.etiquetas || []).includes(filtro));
    $("#listaPizzas").innerHTML = lista.length ? lista.map((p, i) => {
      const casa = p.id === "pz-maestro";
      return `<li class="pizza${casa ? " destacada" : ""}" data-ficha="${esc(p.id)}" style="--i:${i}">
        ${casa ? `<span class="pizza-sello">La de la casa</span>` : (p.etiquetas || []).includes("casa") ? `<span class="pizza-sello">De la casa</span>` : ""}
        ${disco(p)}
        <div class="pizza-cuerpo">
          <h3>${esc(p.nombre)}</h3>
          <p>${esc(sinBase(p.ingredientes))}</p>
          <div data-control="${esc(p.id)}" data-estilo="precio">${controlPrecio(p.id)}</div>
        </div>
      </li>`;
    }).join("") : `<li class="vacio-filtro">No hay pizzas con ese filtro.</li>`;
  }

  $("#filtrosPizza").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filtro]");
    if (!b) return;
    filtro = b.dataset.filtro;
    $$("#filtrosPizza .chip").forEach((c) => { c.classList.toggle("activo", c === b); c.setAttribute("aria-pressed", c === b); });
    renderPizzas();
  });

  /* ---------- Ficha: tocar un producto muestra más info ---------- */
  const ficha = $("#ficha");
  const ETIQ = { clasica: "Clásica", veggie: "Sin carne", roquefort: "Con roquefort", casa: "De la casa" };
  function abrirFicha(id) {
    const p = INDICE.get(id);
    if (!p || !ficha.showModal) return;
    const pizza = p.tipo === "pizza";
    $("#fichaFoto").src = p.foto || "";
    $("#fichaFoto").alt = (pizza ? "Pizza " : p.tipo === "empanada" ? "Empanada de " : "") + p.nombre;
    $("#fichaTipo").textContent = pizza ? "Pizza grande · 8 porciones" : p.tipo === "empanada" ? `Empanada · docena ${plata(EMP.precioDocena)}` : "De la casa, al horno";
    $("#fichaTitulo").textContent = p.nombre;
    $("#fichaEtiquetas").innerHTML = (p.etiquetas || []).map((e) => `<span>${esc(ETIQ[e] || e)}</span>`).join("");
    $("#fichaTexto").textContent = pizza ? p.ingredientes : p.descripcion || "";
    $("#fichaControl").innerHTML = `<div data-control="${esc(id)}" data-estilo="precio">${controlPrecio(id)}</div>`;
    ficha.showModal();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-cerrar-ficha]") || e.target === ficha) { ficha.close(); return; }
    const li = e.target.closest("[data-ficha]");
    if (!li || e.target.closest("button, a, .stepper")) return;
    abrirFicha(li.dataset.ficha);
  });
  ficha.addEventListener("close", () => { $("#fichaControl").innerHTML = ""; });

  /* ---------- Empanadas y fatay ---------- */
  const fotoItem = (p, alt) => p.foto
    ? `<div class="pizza-foto"><img src="${esc(p.foto)}" alt="${esc(alt)}" loading="lazy" width="640" height="560"></div>` : "";
  const tarjeta = (p, alt, texto) => `<li class="pizza" data-ficha="${esc(p.id)}">
        ${fotoItem(p, alt)}
        <div class="pizza-cuerpo">
          <h3>${esc(p.nombre)}</h3>
          <p>${esc(texto)}</p>
          <div data-control="${esc(p.id)}" data-estilo="precio">${controlPrecio(p.id)}</div>
        </div>
      </li>`;
  function renderEmpanadas() {
    $("#listaEmpanadas").innerHTML = SABORES.map((p) => tarjeta(p, "Empanada de " + p.nombre, p.descripcion)).join("");
    $("#listaOtros").innerHTML = OTROS.map((p) => tarjeta(p, p.nombre, p.descripcion)).join("");
  }

  function renderMedidor() {
    const n = totalEmpanadas();
    const enDocena = n % 12, docenas = Math.floor(n / 12);
    const puntos = n > 0 && enDocena === 0 ? 12 : enDocena;
    $("#medidorPuntos").innerHTML = Array.from({ length: 12 }, (_, i) => `<i class="${i < puntos ? "lleno" : ""}"></i>`).join("");
    $("#medidor").classList.toggle("completo", n > 0 && enDocena === 0);
    const t = $("#medidorTitulo"), d = $("#medidorDetalle");
    if (!n) {
      t.textContent = "Empezá tu docena";
      d.textContent = `Mezclá sabores. Cada 12 pagás ${plata(EMP.precioDocena)}.`;
    } else if (enDocena === 0) {
      t.textContent = docenas === 1 ? "¡Docena completa!" : `¡${docenas} docenas completas!`;
      d.textContent = `${n} empanadas · ${plata(docenas * EMP.precioDocena)}`;
    } else {
      const faltan = 12 - enDocena;
      t.textContent = `Llevás ${n} empanada${n > 1 ? "s" : ""}`;
      d.textContent = `Te falta${faltan > 1 ? "n" : ""} ${faltan} para ${docenas ? "otra docena" : "la docena"} a ${plata(EMP.precioDocena)}`;
    }
  }

  /* ---------- Promos ---------- */
  const DECO = {
    rojo: () => `<div class="promo-deco emp" aria-hidden="true"><svg viewBox="0 0 200 120"><use href="#empanada"/></svg></div>`,
    mostaza: () => D.fotos && D.fotos.promoMozzarella ? `<div class="promo-deco foto" aria-hidden="true"><img src="${esc(D.fotos.promoMozzarella)}" alt=""></div>` : `<div class="promo-deco">${dibujar(PIZZAS[0], { decorativa: true })}</div>`,
    tiza: () => D.fotos && D.fotos.promoCombo ? `<div class="promo-deco foto" aria-hidden="true"><img src="${esc(D.fotos.promoCombo)}" alt=""></div>` : `<div class="promo-deco">${dibujar(PIZZAS[1] || PIZZAS[0], { decorativa: true })}</div>`,
    vino: () => `<div class="promo-deco porcion" aria-hidden="true"><svg viewBox="0 0 120 110"><use href="#porcion"/></svg></div>`,
    madera: () => `<div class="promo-deco doodles" aria-hidden="true"><svg viewBox="0 0 60 60"><use href="#hoja"/></svg></div>`
  };

  function botonPromo(p) {
    if (p.accion === "agregar" && INDICE.has(p.id)) {
      const n = cantidad(p.id);
      return `<button type="button" class="pastilla${n ? " sumada" : ""}" data-mas="${esc(p.id)}">${n ? `En tu pedido · ${n} <span aria-hidden="true">+</span>` : esc(p.boton || "Sumar promo")}</button>`;
    }
    const destino = { empanadas: "#empanadas", catering: "#catering" }[p.accion];
    if (destino) return `<a class="pastilla" href="${destino}">${esc(p.boton || "Ver")}</a>`;
    return `<button type="button" class="pastilla" data-promo-wa="${esc(p.id)}">${esc(p.boton || "Consultar")}</button>`;
  }

  function renderPromos() {
    const pista = $("#promosPista");
    pista.innerHTML = PROMOS.map((p) => {
      const precio = p.precio === null ? EMP.precioDocena : p.precio;
      return `<article class="promo promo-${esc(p.tema || "rojo")}" aria-label="${esc(p.titulo)}">
        ${(DECO[p.tema] || DECO.rojo)()}
        <div>
          <p class="promo-kicker">${esc(p.kicker)}</p>
          <div class="promo-cabeza"><span class="promo-num">${esc(p.numero)}</span><h3 class="promo-titulo">${esc(p.titulo)}</h3></div>
          <p class="promo-detalle">${esc(p.detalle)}</p>
        </div>
        <div class="promo-pie">
          ${precio > 0 ? `<div class="promo-precio"><small>${p.precio === null ? "La docena" : "Precio promo"}</small>${plata(precio)}</div>` : ""}
          <div data-promo-boton="${esc(p.id)}">${botonPromo(p)}</div>
        </div>
      </article>`;
    }).join("");
    $("#promosPuntos").innerHTML = PROMOS.map((_, i) => `<i class="${i ? "" : "activo"}"></i>`).join("");
  }

  function iniciarCarrusel() {
    const pista = $("#promosPista");
    const tarjetas = () => $$(".promo", pista);
    const paso = () => { const t = tarjetas(); return t.length > 1 ? t[1].offsetLeft - t[0].offsetLeft : pista.clientWidth; };
    $("#promoAnt").addEventListener("click", () => pista.scrollBy({ left: -paso() }));
    $("#promoSig").addEventListener("click", () => pista.scrollBy({ left: paso() }));
    pista.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); pista.scrollBy({ left: paso() }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); pista.scrollBy({ left: -paso() }); }
    });
    let raf;
    pista.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(pista.scrollLeft / paso());
        $$("#promosPuntos i").forEach((p, k) => p.classList.toggle("activo", k === Math.min(i, PROMOS.length - 1)));
      });
    }, { passive: true });

    // pasa solo, rápido; se frena mientras el mouse o el dedo están encima
    let pausa = false, visible = false;
    const avanzar = () => {
      if (pausa || !visible || document.hidden) return;
      const fin = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8;
      pista.scrollTo({ left: fin ? 0 : pista.scrollLeft + paso() });
    };
    setInterval(avanzar, 2600);
    pista.addEventListener("mouseenter", () => { pausa = true; });
    pista.addEventListener("mouseleave", () => { pausa = false; });
    pista.addEventListener("touchstart", () => { pausa = true; }, { passive: true });
    pista.addEventListener("touchend", () => { setTimeout(() => { pausa = false; }, 3000); }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(pista);

    // arrastrar con el mouse
    let x0 = 0, s0 = 0, movio = false, apretado = false;
    pista.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.target.closest("button, a")) return;
      apretado = true; movio = false; x0 = e.clientX; s0 = pista.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!apretado) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4) { movio = true; pista.classList.add("arrastrando"); }
      pista.scrollLeft = s0 - dx;
    });
    addEventListener("pointerup", () => {
      if (!apretado) return;
      apretado = false;
      if (movio) {
        pista.classList.remove("arrastrando");
        const i = Math.round(pista.scrollLeft / paso());
        pista.scrollTo({ left: i * paso() });
      }
    });
  }

  /* ---------- Reseñas ---------- */
  const iniciales = (n) => String(n).split(/\s+/).map((x) => x[0] || "").join("").slice(0, 2).toUpperCase();
  const estrellas = (n) => "★".repeat(Math.round(n || 5)) + "☆".repeat(5 - Math.round(n || 5));

  function renderResenas() {
    const R = D.resenas;
    if (!R || !R.items || !R.items.length) { $("#resenas").remove(); return; }
    const items = R.items;
    const nota = R.nota || items.reduce((s, r) => s + (r.estrellas || 5), 0) / items.length;
    const notaTxt = nota.toLocaleString("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    $("#notaGeneral").innerHTML = `
      <div class="anillo-nota"><svg viewBox="0 0 104 104" aria-hidden="true"><circle class="fondo" cx="52" cy="52" r="44"/><circle class="valor" cx="52" cy="52" r="44" data-valor="${nota / 5}"/></svg><b>${notaTxt}</b></div>
      <div><span class="estrellas" aria-hidden="true">${estrellas(nota)}</span>
        <p>Puntaje en ${esc(R.fuente || "Google")}</p>
        <small>${R.cantidad ? `${R.cantidad} reseñas` : "De quienes ya pidieron"}</small></div>`;
    $("#notaGeneral").setAttribute("aria-label", `${notaTxt} de 5 en ${R.fuente || "Google"}`);

    // Destacada que rota
    const dest = $("#resenaDestacada");
    dest.innerHTML = `
      <blockquote class="cita" id="cita" aria-live="polite"></blockquote>
      <div class="avatares">
        <div class="avatares-fila" role="group" aria-label="Elegir reseña">${items.map((r, i) => `<button type="button" class="avatar" data-resena="${i}" aria-label="Reseña de ${esc(r.nombre)}" aria-pressed="false">${esc(iniciales(r.nombre))}</button>`).join("")}</div>
        <div class="progreso" aria-hidden="true"><i id="progreso"></i></div>
      </div>`;
    let actual = 0, timer;
    function mostrar(i) {
      actual = (i + items.length) % items.length;
      const r = items[actual];
      const partes = String(r.texto).match(/^(.+?[.!?])(\s.*)?$/);
      const html = partes ? `<mark>${esc(partes[1])}</mark>${esc(partes[2] || "")}` : esc(r.texto);
      const cita = $("#cita");
      cita.innerHTML = `<p>${html}</p><footer><span class="avatar" aria-hidden="true">${esc(iniciales(r.nombre))}</span><div><cite>${esc(r.nombre)}</cite><br><span>${esc(r.pedido || "")}${r.sucursal ? " · " + esc(r.sucursal) : ""}</span></div></footer>`;
      cita.classList.remove("cambia"); void cita.offsetWidth; cita.classList.add("cambia");
      $$("[data-resena]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.resena === actual)));
      const pr = $("#progreso"); pr.classList.remove("corre"); void pr.offsetWidth;
      if (!reducido) pr.classList.add("corre");
      clearTimeout(timer);
    }
    dest.addEventListener("click", (e) => { const b = e.target.closest("[data-resena]"); if (b) mostrar(+b.dataset.resena); });
    mostrar(0);

    // Comandas en dos filas
    const ticket = (r, i) => `<figure class="ticket">
      <div class="ticket-cab"><span>Comanda Nº ${String(140 + i * 7).padStart(4, "0")}</span><span>${esc(r.sucursal || "Maestros")}</span></div>
      <span class="estrellas" aria-label="${r.estrellas || 5} de 5">${estrellas(r.estrellas)}</span>
      <blockquote>${esc(r.texto)}</blockquote>
      <figcaption class="ticket-pie"><span class="avatar" aria-hidden="true">${esc(iniciales(r.nombre))}</span>
        <div><b>${esc(r.nombre)}</b>${r.pedido ? `<small>pidió: ${esc(r.pedido)}</small>` : ""}</div>
        ${r.sucursal ? `<span class="ticket-sucursal">${esc(r.sucursal)}</span>` : ""}</figcaption>
    </figure>`;
    $("#comandas").innerHTML = items.map(ticket).join("");
  }

  /* ---------- Carrito ---------- */
  function renderCarrito() {
    const c = calcular();
    $("#carrito").classList.toggle("vacio", c.items === 0);
    const orden = [...PROMOS, ...PIZZAS, ...SABORES, ...OTROS].filter((p) => INDICE.has(p.id) && cantidad(p.id));
    $("#carritoItems").innerHTML = orden.map((x) => {
      const p = INDICE.get(x.id), n = cantidad(x.id);
      const emp = p.tipo === "empanada";
      const nombre = p.tipo === "pizza" ? "Pizza " + p.nombre : emp ? "Empanada de " + p.nombre.toLowerCase() : p.nombre;
      return `<li class="c-item">
        <h4>${esc(nombre)}</h4>
        ${control(p.id, nombre)}
        <span class="c-precio">${emp ? "" : plata(p.precio * n)}</span>
      </li>`;
    }).join("");

    let resumen = "";
    if (c.nEmp) {
      const partes = [];
      if (c.docenas) partes.push(`${c.docenas} docena${c.docenas > 1 ? "s" : ""} (${plata(c.docenas * EMP.precioDocena)})`);
      if (c.sueltas) partes.push(`${c.sueltas} suelta${c.sueltas > 1 ? "s" : ""} (${plata(c.sueltas * EMP.precioUnidad)})`);
      resumen = `<strong>${c.nEmp} empanada${c.nEmp > 1 ? "s" : ""} · ${plata(c.empanadas)}</strong>`;
    }
    $("#carritoResumen").innerHTML = resumen;
    $$("[data-total]").forEach((el) => (el.textContent = plata(c.total)));
    $$("[data-contador]").forEach((el) => (el.textContent = c.items));
    $$("[data-palabra-productos]").forEach((el) => (el.textContent = c.items === 1 ? "producto" : "productos"));
    document.body.classList.toggle("con-pedido", c.items > 0);
    $("#barraPedido").hidden = c.items === 0;
  }

  function actualizar() {
    $$("[data-control]").forEach(pintarControl);
    $$("[data-sabor]").forEach((el) => el.classList.toggle("en-pedido", cantidad(el.dataset.sabor) > 0));
    $$("[data-promo-boton]").forEach((el) => { const p = PROMOS.find((x) => x.id === el.dataset.promoBoton); if (p) el.innerHTML = botonPromo(p); });
    renderMedidor();
    renderCarrito();
  }

  /* Delegación: + y − en toda la página */
  document.addEventListener("click", (e) => {
    const mas = e.target.closest("[data-mas]");
    const menos = e.target.closest("[data-menos]");
    const promoWa = e.target.closest("[data-promo-wa]");
    if (promoWa) {
      const p = PROMOS.find((x) => x.id === promoWa.dataset.promoWa);
      abrirWhatsApp(D.negocio.whatsapp, `Hola Maestros! Quería consultar por la promo "${p.titulo}" (${p.detalle})`);
      return;
    }
    if (!mas && !menos) return;
    const enCarrito = !!e.target.closest("#carrito");
    const id = (mas || menos).dataset.mas || (mas || menos).dataset.menos;
    const contenedor = (mas || menos).closest("[data-control], [data-promo-boton]");
    cambiar(id, mas ? 1 : -1, enCarrito);
    // devolver el foco al control re-dibujado
    if (contenedor && document.contains(contenedor)) {
      const f = mas ? $("[data-mas]", contenedor) : ($("[data-menos]", contenedor) || $("[data-mas]", contenedor));
      if (f) f.focus({ preventScroll: true });
    }
  });

  /* ---------- Carrito: abrir / cerrar ---------- */
  const carrito = $("#carrito"), velo = $("#velo");
  let ultimoFoco = null;
  function abrirCarrito() {
    cerrarMenu();
    ultimoFoco = document.activeElement;
    velo.hidden = false;
    requestAnimationFrame(() => velo.classList.add("visible"));
    carrito.classList.add("abierto");
    carrito.removeAttribute("inert");
    carrito.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".cerrar", carrito).focus(), 60);
  }
  function cerrarCarrito() {
    velo.classList.remove("visible");
    carrito.classList.remove("abierto");
    carrito.setAttribute("inert", "");
    carrito.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => (velo.hidden = true), 350);
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  }
  $$("[data-abrir-carrito]").forEach((b) => b.addEventListener("click", abrirCarrito));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar-carrito]")) cerrarCarrito(); });
  velo.addEventListener("click", cerrarCarrito);

  /* ---------- Checkout ---------- */
  const checkout = $("#checkout");
  const sucursal = (id) => D.sucursales.find((s) => s.id === id) || D.sucursales[0];

  $$("[data-select-sucursal]").forEach((sel) => {
    sel.innerHTML = D.sucursales.map((s) => `<option value="${esc(s.id)}">${esc(s.nombre)} · ${esc(s.direccion)}</option>`).join("");
  });
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE_CLIENTE)) || {};
    ["nombre", "telefono", "direccion", "sucursal", "pago"].forEach((k) => { if (g[k] && checkout.elements[k]) checkout.elements[k].value = g[k]; });
    if (g.entrega === "retiro") checkout.querySelector('[name="entrega"][value="retiro"]').checked = true;
  } catch (e) { /* nada */ }
  const sincronizarEntrega = () => checkout.classList.toggle("retiro", checkout.elements.entrega.value === "retiro");
  checkout.addEventListener("change", sincronizarEntrega);
  sincronizarEntrega();

  checkout.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = checkout.elements, err = $("#checkoutError");
    $$(".campo-error", checkout).forEach((el) => el.classList.remove("campo-error"));
    const c = calcular(), entrega = f.entrega.value, faltan = [];
    if (!c.items) faltan.push("agregar algún producto");
    if (!f.nombre.value.trim()) { faltan.push("tu nombre"); f.nombre.classList.add("campo-error"); }
    if (soloDigitos(f.telefono.value).length < 6) { faltan.push("tu número"); f.telefono.classList.add("campo-error"); }
    if (entrega === "delivery" && !f.direccion.value.trim()) { faltan.push("la dirección"); f.direccion.classList.add("campo-error"); }
    if (faltan.length) { err.textContent = "Falta " + faltan.join(", ").replace(/, ([^,]*)$/, " y $1") + "."; const x = $(".campo-error", checkout); if (x) x.focus(); return; }
    err.textContent = "";

    const s = sucursal(f.sucursal.value);
    try { localStorage.setItem(CLAVE_CLIENTE, JSON.stringify({ nombre: f.nombre.value, telefono: f.telefono.value, direccion: f.direccion.value, sucursal: s.id, pago: f.pago.value, entrega })); } catch (e) { /* nada */ }

    // Mensaje corto y fácil de leer en WhatsApp
    const l = ["Hola Maestros! Quiero pedir:", ""];
    PROMOS.filter((p) => INDICE.has(p.id) && cantidad(p.id)).forEach((p) => l.push(`${cantidad(p.id)} × Promo ${/^\d+$/.test(p.numero || "") ? p.numero + " " : ""}${p.titulo}`));
    PIZZAS.filter((p) => cantidad(p.id)).forEach((p) => l.push(`${cantidad(p.id)} × Pizza ${p.nombre}`));
    if (c.nEmp) {
      const sabores = SABORES.filter((p) => cantidad(p.id)).map((p) => `${cantidad(p.id)} ${p.nombre.toLowerCase()}`).join(", ");
      l.push(`${c.nEmp} × Empanadas (${sabores})`);
    }
    OTROS.filter((p) => cantidad(p.id)).forEach((p) => l.push(`${cantidad(p.id)} × ${p.nombre}`));
    l.push("", `*Total: ${plata(c.total)}*${entrega === "delivery" ? " + envío" : ""}`, "");
    l.push(entrega === "delivery" ? `Delivery a ${f.direccion.value.trim()}` : `Retiro en ${s.nombre}`);
    l.push(`Pago: ${f.pago.value}`);
    if (f.notas.value.trim()) l.push(`Nota: ${f.notas.value.trim()}`);
    l.push(`${f.nombre.value.trim()} · ${f.telefono.value.trim()}`);
    abrirWhatsApp(entrega === "retiro" ? s.whatsapp || D.negocio.whatsapp : D.negocio.whatsapp, l.join("\n"));
  });

  function abrirWhatsApp(numero, texto) {
    const url = `https://wa.me/${soloDigitos(numero)}?text=${encodeURIComponent(texto)}`;
    const v = window.open(url, "_blank", "noopener");
    if (!v) location.href = url;
  }

  /* ---------- Horarios ---------- */
  const DIAS = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];
  const NOMBRE_DIA = { lun: "Lunes", mar: "Martes", mie: "Miércoles", jue: "Jueves", vie: "Viernes", sab: "Sábado", dom: "Domingo" };
  const SEMANA = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];
  const hora = (t) => { const [h, m] = t.split(":"); return m === "00" ? `${+h}` : `${+h}:${m}`; };
  const minutos = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const rango = (r) => (r ? `${hora(r[0])} a ${hora(r[1])} h` : "Cerrado");
  // Agrupa días seguidos con el mismo horario: "Martes a domingo · 19 a 23 h"
  function gruposHorario(H) {
    const g = [];
    SEMANA.forEach((d) => {
      const txt = rango(H[d]), ult = g[g.length - 1];
      if (ult && ult.txt === txt) ult.hasta = d; else g.push({ desde: d, hasta: d, txt, cerrado: !H[d] });
    });
    return g.map((x) => ({ ...x, dias: x.desde === x.hasta ? NOMBRE_DIA[x.desde] : `${NOMBRE_DIA[x.desde]} a ${NOMBRE_DIA[x.hasta].toLowerCase()}` }));
  }
  // Abierto / cerrado según la hora de Argentina
  function estadoHorario(H) {
    const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Argentina/Buenos_Aires", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const val = (t) => partes.find((p) => p.type === t).value;
    const dia = { Sun: "dom", Mon: "lun", Tue: "mar", Wed: "mie", Thu: "jue", Fri: "vie", Sat: "sab" }[val("weekday")];
    const ahora = +val("hour") * 60 + +val("minute");
    const hoy = H[dia];
    if (hoy && ahora >= minutos(hoy[0]) && ahora < minutos(hoy[1])) return { abierto: true, txt: `Abierto ahora · cierra a las ${hora(hoy[1])} h` };
    if (hoy && ahora < minutos(hoy[0])) return { abierto: false, txt: `Cerrado · hoy abre a las ${hora(hoy[0])} h` };
    for (let i = 1; i <= 7; i++) {
      const d = DIAS[(DIAS.indexOf(dia) + i) % 7];
      if (H[d]) return { abierto: false, txt: `Cerrado · abre ${i === 1 ? "mañana" : "el " + NOMBRE_DIA[d].toLowerCase()} a las ${hora(H[d][0])} h` };
    }
    return { abierto: false, txt: "Cerrado" };
  }
  function bloqueHorario(s) {
    if (!s.horarios) return `<div class="horarios sin-datos"><span class="hor-titulo">Horarios</span><p>Consultalos por WhatsApp.</p></div>`;
    const e = estadoHorario(s.horarios);
    return `<div class="horarios">
      <p class="hor-estado${e.abierto ? " abierto" : ""}"><i aria-hidden="true"></i>${esc(e.txt)}</p>
      <ul>${gruposHorario(s.horarios).sort((a, b) => a.cerrado - b.cerrado).map((g) => `<li${g.cerrado ? ' class="cerrado"' : ""}><span>${esc(g.dias)}</span><b>${esc(g.txt)}</b></li>`).join("")}</ul>
    </div>`;
  }

  /* ---------- Sucursales y datos fijos ---------- */
  // Mapa de Google embebido; dentro de una vista previa (iframe) que no deja
  // cargar Google Maps se muestra la imagen fija de la zona.
  const enMarco = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const mapaURL = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
  const comoLlegar = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  $("#listaSucursales").innerHTML = D.sucursales.map((s) => `
    <article class="sucursal revela">
      <div class="sucursal-mapa">
        <span class="sucursal-pin">Sucursal</span>
        ${enMarco ? "" : `<iframe title="Mapa de la sucursal ${esc(s.nombre)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${esc(mapaURL(s.mapa))}"></iframe>`}
        <a class="sucursal-img" href="${esc(comoLlegar(s.mapa))}" target="_blank" rel="noopener" aria-label="Ver ${esc(s.nombre)} en Google Maps">
          <img src="img/mapa-${esc(s.id)}.webp" alt="Mapa de la zona de la sucursal ${esc(s.nombre)}" loading="lazy" width="1200" height="750">
          <span class="sucursal-marca" aria-hidden="true"></span>
        </a>
        ${enMarco ? `<small class="osm">© OpenStreetMap</small>` : ""}
      </div>
      <div class="sucursal-info">
        <h3>${esc(s.nombre)}</h3>
        <p class="dir">${esc(s.direccion)}</p>
        <p class="loc">${esc(s.localidad)}</p>
        ${bloqueHorario(s)}
        <div class="sucursal-acciones">
          <a class="btn btn-rojo btn-chico" href="https://wa.me/${soloDigitos(s.whatsapp || D.negocio.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn btn-linea btn-chico" href="${esc(comoLlegar(s.mapa))}" target="_blank" rel="noopener">Cómo llegar</a>
        </div>
      </div>
    </article>`).join("");

  $("#pieSucursales").innerHTML = D.sucursales.map((s) => `<p><strong>${esc(s.nombre)}</strong><br>${esc(s.direccion)}${s.horarios ? `<br><span class="pie-hor">${gruposHorario(s.horarios).filter((g) => !g.cerrado).map((g) => `${esc(g.dias)} · ${esc(g.txt)}`).join("<br>")}</span>` : ""}</p>`).join("");
  $$("[data-wa-link]").forEach((a) => { a.href = `https://wa.me/${soloDigitos(D.negocio.whatsapp)}`; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wa-texto]").forEach((a) => { a.href = `https://wa.me/${soloDigitos(D.negocio.whatsapp)}?text=${encodeURIComponent(a.dataset.waTexto)}`; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wa-visible]").forEach((el) => (el.textContent = D.negocio.whatsappVisible));
  $$("[data-ig]").forEach((el) => (el.textContent = D.negocio.instagram));
  $$("[data-ig-link]").forEach((a) => (a.href = `https://www.instagram.com/${encodeURIComponent(D.negocio.instagram)}/`));
  $$("[data-linktree]").forEach((a) => (a.href = D.negocio.linktree));
  $$("[data-razon]").forEach((el) => (el.textContent = D.negocio.razon));
  $$("[data-envio]").forEach((el) => (el.textContent = D.negocio.envio));
  $$("[data-precio-docena]").forEach((el) => (el.textContent = plata(EMP.precioDocena)));
  $$("[data-precio-unidad]").forEach((el) => (el.textContent = plata(EMP.precioUnidad)));
  $("#anio").textContent = new Date().getFullYear();

  const nombres = [...PIZZAS.map((p) => p.nombre), ...SABORES.map((p) => "Empanada de " + p.nombre.toLowerCase()), ...OTROS.map((p) => p.nombre), "Viandas", "Catering"];

  $$("img[data-foto]").forEach((img) => {
    const src = (D.fotos || {})[img.dataset.foto];
    img.addEventListener("load", () => img.classList.add("cargada"));
    img.addEventListener("error", () => { img.style.visibility = "hidden"; });
    if (!src) img.style.visibility = "hidden";
    else if (img.getAttribute("src") !== src) img.src = src;
    if (img.complete && img.naturalWidth) img.classList.add("cargada");
  });

  /* ---------- Header: compacto al bajar, menú de celular, scrollspy ---------- */
  const barra = $("#barra");

  const menuBtn = $("#menuBtn"), menu = $("#menuMovil");
  function abrirMenu() {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("abierto"));
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Cerrar menú");
    document.body.style.overflow = "hidden";
  }
  function cerrarMenu() {
    if (menu.hidden) return;
    menu.classList.remove("abierto");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menú");
    document.body.style.overflow = "";
    setTimeout(() => { if (!menu.classList.contains("abierto")) menu.hidden = true; }, 350);
  }
  menuBtn.addEventListener("click", () => (menu.hidden ? abrirMenu() : cerrarMenu()));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) cerrarMenu(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (carrito.classList.contains("abierto")) cerrarCarrito();
    else if (!menu.hidden) { cerrarMenu(); menuBtn.focus(); }
  });

  const enlaces = $$(".nav a");
  const spy = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) enlaces.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach((s) => spy.observe(s));

  /* ---------- Revelado al hacer scroll ---------- */
  function observarRevelado() {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("visible");
        const iframe = el.querySelector("iframe[data-src]");
        if (iframe) { iframe.src = iframe.dataset.src; iframe.removeAttribute("data-src"); }
        const anillo = el.querySelector(".anillo-nota .valor");
        if (anillo) { const c = 2 * Math.PI * 44; anillo.style.strokeDasharray = `${c * anillo.dataset.valor} ${c}`; }
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".revela:not(.visible), .catering").forEach((el, i) => {
      if (el.classList.contains("sabor")) el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  }

  $("#descartarBorrador").addEventListener("click", () => { localStorage.removeItem(CLAVE_BORRADOR); location.reload(); });

  /* ---------- Inicio ---------- */
  renderPromos();
  renderPizzas();
  renderEmpanadas();
  actualizar();
  iniciarCarrusel();
  observarRevelado();
})();
