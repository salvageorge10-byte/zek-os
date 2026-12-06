/* ==========================================================================
   MAESTROS · Ilustración de pizzas
   Dibuja cada pizza vista desde arriba a partir de sus ingredientes.
   Mismo gusto = mismo dibujo (la ubicación sale de una semilla del id).
   Si el producto tiene "foto", la web usa la foto en lugar del dibujo.
   ========================================================================== */
(function () {
  "use strict";

  let contador = 0;
  const f = (n) => Math.round(n * 10) / 10;

  function semilla(texto) {
    let h = 1779033703 ^ texto.length;
    for (let i = 0; i < texto.length; i++) { h = Math.imul(h ^ texto.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  /* Borde irregular (masa, salsa, queso) */
  function blob(r, rnd, ruido, puntos = 28) {
    const pts = [];
    for (let i = 0; i < puntos; i++) {
      const a = (i / puntos) * Math.PI * 2;
      const rr = r + (rnd() - 0.5) * ruido;
      pts.push([100 + Math.cos(a) * rr, 100 + Math.sin(a) * rr]);
    }
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[(i + 1) % pts.length], q = pts[(i + 2) % pts.length];
      d += ` Q${f(p[0])} ${f(p[1])} ${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2)}`;
    }
    return d + "Z";
  }

  /* Ingredientes: forma, cantidad y separación */
  const FORMAS = {
    aceituna: { n: 8, r: 7, d: (r) => `<ellipse rx="6.2" ry="5.3" fill="#5f6c24"/><ellipse rx="2.6" ry="2.1" fill="#2a300f"/><ellipse cx="-2.2" cy="-2.2" rx="1.7" ry="1" fill="#b4bf62" opacity=".75"/>` },
    jamon: { n: 6, r: 13, d: (r) => `<path d="M-12 -7 Q-2 -12 11 -8 Q14 0 10 8 Q0 12 -11 8 Q-14 0 -12 -7Z" fill="#eaa5a6" stroke="#cf7d84" stroke-width="1.2"/><path d="M-7 -2 Q0 -5 7 -1" stroke="#f8d8d6" stroke-width="2" fill="none" stroke-linecap="round"/>` },
    tomate: { n: 5, r: 13, d: (r) => { let s = `<circle r="12" fill="#c92f22"/><circle r="9.5" fill="#e65a40"/>`; for (let i = 0; i < 5; i++) { const a = i * 1.256 + r() ; s += `<ellipse cx="${f(Math.cos(a) * 5)}" cy="${f(Math.sin(a) * 5)}" rx="2" ry="1.2" transform="rotate(${f(a * 57)} ${f(Math.cos(a) * 5)} ${f(Math.sin(a) * 5)})" fill="#f6c766"/>`; } return s + `<circle r="1.8" fill="#f3a34a"/>`; } },
    morron: { n: 8, r: 10, d: (r) => `<path d="M-12 1 Q0 -7 12 1" stroke="#b72119" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-9 -1 Q0 -6 9 -1" stroke="#e5574a" stroke-width="1.4" fill="none" stroke-linecap="round"/>` },
    salame: { n: 7, r: 11, d: (r) => { let s = `<circle r="10.5" fill="#9b2330" stroke="#6e1520" stroke-width="1.2"/>`; for (let i = 0; i < 7; i++) s += `<circle cx="${f((r() - 0.5) * 13)}" cy="${f((r() - 0.5) * 13)}" r="${f(0.9 + r())}" fill="#f2b9b6"/>`; return s; } },
    huevo: { n: 6, r: 9, d: (r) => `<ellipse rx="8.2" ry="7" fill="#fbf7ee" stroke="#e3d8c2" stroke-width="1"/><circle cx="${f((r() - 0.5) * 3)}" r="4.1" fill="#f2bd34"/>` },
    bondiola: { n: 6, r: 13, d: (r) => `<path d="M-13 -4 Q-6 -11 6 -9 Q14 -5 12 4 Q6 11 -4 9 Q-14 6 -13 -4Z" fill="#9c2e37" stroke="#7a1f28" stroke-width="1"/><path d="M-8 -3 Q-1 -7 7 -4 M-6 3 Q1 0 8 3" stroke="#eaa3a9" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/>` },
    palmitos: { n: 7, r: 8, d: (r) => `<circle r="7.2" fill="#f3ebd2" stroke="#cfbf93" stroke-width="1.4"/><circle r="3.6" fill="none" stroke="#dccfa8" stroke-width="1.1"/>` },
    anana: { n: 8, r: 8, d: (r) => `<path d="M-7 -6 L7 -6 L5 6 L-5 6Z" fill="#f5c63a" stroke="#d8a11c" stroke-width="1.1" stroke-linejoin="round"/><path d="M-3 -5 L-2 5 M2 -5 L1.5 5" stroke="#e6b02a" stroke-width=".9"/>` },
    roquefort: { n: 11, r: 7, d: (r) => { const p = []; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, rr = 4 + r() * 3; p.push(`${f(Math.cos(a) * rr)},${f(Math.sin(a) * rr)}`); } let s = `<polygon points="${p.join(" ")}" fill="#eef0e8" stroke="#d3d8cc" stroke-width=".8"/>`; for (let i = 0; i < 3; i++) s += `<circle cx="${f((r() - 0.5) * 5)}" cy="${f((r() - 0.5) * 5)}" r=".9" fill="#5b7889"/>`; return s; } },
    cebolla: { n: 16, r: 7, d: (r) => `<path d="M-9 2 Q0 -${f(6 + r() * 4)} 9 2" stroke="#f7efe0" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-6 3 Q0 -2 6 3" stroke="#e9c58c" stroke-width="1" fill="none" stroke-linecap="round" opacity=".8"/>` },
    panceta: { n: 6, r: 13, d: (r) => `<rect x="-12" y="-4" width="24" height="8" rx="3" fill="#d27a63"/><path d="M-10 -1 H10 M-10 2 H10" stroke="#f4cdbd" stroke-width="1.5"/>` },
    champinon: { n: 7, r: 10, d: (r) => `<path d="M-9 2 C-9 -9 9 -9 9 2 L3.5 2 L3.5 8 L-3.5 8 L-3.5 2Z" fill="#dcc3a0" stroke="#a6845f" stroke-width="1.1" stroke-linejoin="round"/><path d="M-6 0 Q0 -5 6 0" stroke="#b8976f" stroke-width=".9" fill="none"/>` },
    verdura: { n: 8, r: 10, d: (r) => `<path d="M-9 0 Q-8 -8 0 -9 Q8 -8 9 0 Q8 8 0 9 Q-8 8 -9 0Z" fill="#355f25" transform="scale(${f(0.8 + r() * 0.4)} ${f(0.7 + r() * 0.4)})"/><path d="M-6 1 Q0 -3 6 1" stroke="#6d9a46" stroke-width="1.2" fill="none"/>` },
    pollo: { n: 9, r: 9, d: (r) => `<path d="M-8 -3 Q-2 -7 7 -4 Q10 1 5 5 Q-3 7 -8 3 Q-10 0 -8 -3Z" fill="#edc88d" stroke="#c49451" stroke-width="1"/><path d="M-4 -1 L4 1" stroke="#d6aa69" stroke-width="1"/>` },
    anchoa: { n: 6, r: 12, d: (r) => `<path d="M-11 0 C-6 -6 -1 5 4 -1 S10 -3 12 0" stroke="#6a4430" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M-9 -1 C-5 -5 -1 4 4 -2" stroke="#c3bcae" stroke-width="1" fill="none" stroke-linecap="round"/>` }
  };

  function detectar(texto, nombre) {
    const t = (texto || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/salsa de tomates?/g, "");
    const n = (nombre || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const lista = [];
    const hay = (re) => re.test(t);
    if (hay(/\bverdura/)) lista.push("verdura");
    if (hay(/\bcebolla/)) lista.push("cebolla");
    if (hay(/\btomate\b/)) lista.push("tomate");
    if (hay(/\bjamon/)) lista.push("jamon");
    if (hay(/\bbondiola/)) lista.push("bondiola");
    if (hay(/\bpanceta/)) lista.push("panceta");
    if (hay(/\bpollo/)) lista.push("pollo");
    if (hay(/\bsalame/)) lista.push("salame");
    if (hay(/\bpalmito/)) lista.push("palmitos");
    if (hay(/\banana/)) lista.push("anana");
    if (hay(/\bchampi/)) lista.push("champinon");
    if (hay(/\bhuevo/)) lista.push("huevo");
    if (hay(/\banchoa/)) lista.push("anchoa");
    if (hay(/\broquefort/)) lista.push("roquefort");
    if (hay(/\bmorron/)) lista.push("morron");
    if (hay(/\baceituna/)) lista.push("aceituna");
    return { lista, fugazzeta: /fugazzeta/.test(n), azucar: hay(/azucar/) };
  }

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function dibujar(producto, opciones = {}) {
    const id = "pz" + (++contador);
    const rnd = semilla(producto.id || producto.nombre || id);
    const { lista, fugazzeta, azucar } = detectar(producto.ingredientes, producto.nombre);
    const ocupados = [];

    function lugar(sep) {
      for (let k = 0; k < 60; k++) {
        const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 64;
        const x = 100 + Math.cos(a) * r, y = 100 + Math.sin(a) * r;
        if (ocupados.every((o) => Math.hypot(o[0] - x, o[1] - y) > (o[2] + sep) * 0.82)) { ocupados.push([x, y, sep]); return [x, y]; }
      }
      return null;
    }

    let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" ${opciones.decorativa ? 'aria-hidden="true"' : `aria-label="${esc(opciones.etiqueta || "Pizza " + (producto.nombre || ""))}"`}>
<defs>
<radialGradient id="${id}m" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#e7b45f"/><stop offset=".9" stop-color="#cf8c3a"/><stop offset=".97" stop-color="#a9662a"/><stop offset="1" stop-color="#7d4519"/></radialGradient>
<radialGradient id="${id}q" cx="45%" cy="42%" r="60%"><stop offset="0" stop-color="#fdeab0"/><stop offset=".7" stop-color="#f4cd6e"/><stop offset="1" stop-color="#e9b14f"/></radialGradient>
<radialGradient id="${id}l" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="100" cy="100" r="99" fill="url(#${id}m)"/>`;

    // tostado del borde
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2, r = 88 + rnd() * 8;
      s += `<ellipse cx="${f(100 + Math.cos(a) * r)}" cy="${f(100 + Math.sin(a) * r)}" rx="${f(2 + rnd() * 4)}" ry="${f(1 + rnd() * 2)}" transform="rotate(${f(a * 57 + 90)} ${f(100 + Math.cos(a) * r)} ${f(100 + Math.sin(a) * r)})" fill="#6b3812" opacity="${f(0.2 + rnd() * 0.3)}"/>`;
    }
    s += `<path d="${blob(85, rnd, 4)}" fill="#a82a1b"/>`;
    s += `<path d="${blob(80, rnd, 7, 34)}" fill="url(#${id}q)"/>`;
    // burbujas y gratinado
    for (let i = 0; i < 16; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 70;
      const x = f(100 + Math.cos(a) * r), y = f(100 + Math.sin(a) * r);
      s += rnd() < 0.55
        ? `<ellipse cx="${x}" cy="${y}" rx="${f(3 + rnd() * 6)}" ry="${f(2 + rnd() * 4)}" fill="#fff4cf" opacity=".55"/>`
        : `<circle cx="${x}" cy="${y}" r="${f(1.5 + rnd() * 3)}" fill="#c98a2e" opacity="${f(0.25 + rnd() * 0.3)}"/>`;
    }
    // salsa que asoma
    for (let i = 0; i < 6; i++) {
      const a = rnd() * Math.PI * 2, r = 30 + rnd() * 45;
      s += `<ellipse cx="${f(100 + Math.cos(a) * r)}" cy="${f(100 + Math.sin(a) * r)}" rx="${f(2 + rnd() * 3)}" ry="${f(1.5 + rnd() * 2)}" fill="#c0392b" opacity=".55"/>`;
    }

    // ingredientes (los grandes primero)
    const orden = [...lista].sort((a, b) => FORMAS[b].r - FORMAS[a].r);
    for (const nombre of orden) {
      const forma = FORMAS[nombre];
      let n = forma.n;
      if (nombre === "cebolla" && fugazzeta) n = 24;
      if (nombre === "aceituna" && lista.length > 3) n = 6;
      for (let i = 0; i < n; i++) {
        const p = lugar(nombre === "cebolla" ? 5 : forma.r);
        if (!p) break;
        s += `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(rnd() * 360)})">${forma.d(rnd)}</g>`;
      }
    }
    if (azucar) for (let i = 0; i < 40; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 72;
      s += `<circle cx="${f(100 + Math.cos(a) * r)}" cy="${f(100 + Math.sin(a) * r)}" r="${f(0.6 + rnd() * 0.7)}" fill="#6a3713"/>`;
    }
    // orégano
    for (let i = 0; i < 46; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 74;
      const x = f(100 + Math.cos(a) * r), y = f(100 + Math.sin(a) * r);
      s += `<rect x="${x}" y="${y}" width="${f(1 + rnd() * 1.6)}" height="${f(0.7 + rnd())}" transform="rotate(${f(rnd() * 180)} ${x} ${y})" fill="#4f5f1f" opacity=".85"/>`;
    }
    // cortes en 8
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + 0.2;
      s += `<line x1="${f(100 + Math.cos(a) * 84)}" y1="${f(100 + Math.sin(a) * 84)}" x2="${f(100 - Math.cos(a) * 84)}" y2="${f(100 - Math.sin(a) * 84)}" stroke="#8a4b17" stroke-opacity=".28" stroke-width="1.1"/>`;
    }
    s += `<circle cx="100" cy="100" r="99" fill="url(#${id}l)"/></svg>`;
    return s;
  }

  window.MaestrosPizza = { dibujar };
})();
