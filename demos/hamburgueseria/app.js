(() => {
'use strict';
const N = window.NEGOCIO, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const plata = n => '$' + Math.round(n).toLocaleString('es-AR'), esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lim = (v, a, b) => Math.min(b, Math.max(a, v)), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, chica = matchMedia('(max-width:940px)');
const foto = f => `fotos/${f}.webp`, prod = id => N.productos.find(p => p.id === id), ic = i => `<svg aria-hidden="true"><use href="#${i}"/></svg>`;
const CLAVE = 'pedido-' + N.nombre, DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const lee = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) } catch { return null } };
const wa = t => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(t)}`;
Object.entries(N.colores).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));

/* ---------- hora del negocio ---------- */
const min = h => { const [a, b] = h.split(':'); return a * 60 + +b };
const ahora = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: N.zona, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => p[x.type] = x.value); return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: p.hour * 60 + +p.minute } };
const franja = ([a, b]) => { a = min(a); b = min(b); return [a, b <= a ? b + 1440 : b] };
function estado() {
  const { d, m } = ahora(), hoy = N.horarios[d], ay = N.horarios[(d + 6) % 7];
  if (ay) { const [, b] = franja(ay); if (m + 1440 < b) return { si: true, t: 'Abierto, cierra a las ' + ay[1] } }
  if (hoy) { const [a, b] = franja(hoy); if (m >= a && m < b) return { si: true, t: 'Abierto, cierra a las ' + hoy[1] }; if (m < a) return { si: false, t: 'Cerrado, abre hoy a las ' + hoy[0] } }
  for (let i = 1; i < 8; i++) { const h = N.horarios[(d + i) % 7]; if (h) return { si: false, t: `Cerrado, abre ${i === 1 ? 'mañana' : 'el ' + DIAS[(d + i) % 7]} a las ${h[0]}` } }
  return { si: false, t: 'Cerrado' };
}
const activa = p => { const { d, m } = ahora(), [a, b] = franja([p.desde, p.hasta]); return (p.dias.includes(d) && m >= a && m < b) || (p.dias.includes((d + 6) % 7) && m + 1440 < b) };

/* ---------- datos fijos en la página ---------- */
document.title = N.nombre + ' hamburguesas';
$$('[data-nombre]').forEach(e => e.textContent = N.nombre);
const redes = ['instagram', 'tiktok', 'facebook'].filter(r => N[r]);
$('[data-redes]').innerHTML = redes.map(r => `<a href="${/^http/.test(N[r]) ? N[r] : `https://www.${r}.com/${r === 'tiktok' ? '@' : ''}${N[r]}`}" target="_blank" rel="noopener" aria-label="${r}">${ic('i-' + r)}</a>`).join('') + `<a href="${wa('Hola ' + N.nombre + ', tengo una consulta.')}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('i-wa')}</a>`;
$('[data-locales]').innerHTML = N.locales.map(l => `<a href="#locales" data-ir-local="${l.id}">${l.nombre}</a>`).join('');
$('[data-horarios]').innerHTML = (() => { const g = []; [1, 2, 3, 4, 5, 6, 0].forEach(d => { const h = N.horarios[d]?.join(' a ') || 'Cerrado', u = g.at(-1); u && u.h === h ? u.b = d : g.push({ a: d, b: d, h }) }); const c = d => DIAS[d].slice(0, 3).replace(/^./, x => x.toUpperCase()); return g.map(x => `<span>${x.a === x.b ? c(x.a) : c(x.a) + ' a ' + c(x.b)}<b>${x.h}</b></span>`).join('') })();
$('[data-legal]').textContent = N.muestra ? `${N.nombre} es una hamburguesería inventada para mostrar cómo trabajamos. Precios, locales y promos son de ejemplo. Fotos de Unsplash.` : `© ${new Date().getFullYear()} ${N.nombre}. Las imágenes son ilustrativas.`;
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa.replace('{nombre}', N.nombre)); a.target = '_blank'; a.rel = 'noopener' });
const pintaEstado = () => { const e = estado(); $$('[data-estado]').forEach(x => { x.textContent = e.t; x.closest('.estado').classList.toggle('si', e.si) }) };

/* ---------- ventanas (el botón atrás las cierra) ---------- */
let enHist = false, ign = false;
function abrir(d, hist = true) { if (!d.open) d.showModal(); if (hist && !enHist) try { history.pushState({ v: 1 }, ''); enHist = true } catch { } }
$$('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close() });
  d.addEventListener('close', () => setTimeout(() => { if (enHist && !$('dialog[open]')) { enHist = false; ign = true; history.back() } }));
});
addEventListener('popstate', () => { if (ign) { ign = false; return } enHist = false; $$('dialog[open]').forEach(d => d.close()) });
let tAviso; const avisar = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('ve'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ve'), 2400) };

/* ---------- pedido ---------- */
const P = Object.assign({ items: [], modo: 'retiro', local: N.locales[0].id, dir: '', nombre: '', pago: 'Efectivo', nota: '' }, lee());
P.items = P.items.filter(i => i.id === 'mia' || prod(i.id));
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(P)) } catch { } };
const AR = N.armador, TAM = AR.tamano; $$("[data-tamano]").forEach(e => e.textContent = TAM.toLowerCase()); const trocha = n => AR.trochas[n - 1];
const unit = i => i.id === 'mia' ? AR.base + i.med * AR.medallon + AR.ingredientes.reduce((s, g) => s + (i.sin.includes(g.nombre) ? 0 : g.precio), 0) + ex(i)
  : prod(i.id).precio + (prod(i.id).medallones ? (i.med - prod(i.id).medallones) * AR.medallon : 0) + ex(i);
const ex = i => (i.con || []).reduce((s, c) => s + N.extras.find(e => e.id === c).precio, 0);
const nom = i => i.id === 'mia' ? `Tu ${TAM.toLowerCase()} ` + trocha(i.med).toLowerCase() : prod(i.id).nombre;
const catDe = i => i.id === 'mia' ? 'burgers' : prod(i.id).cat;
const detalle = i => [catDe(i) === 'burgers' && i.med ? (i.med === 1 ? '1 medallón' : i.med + ' medallones') : '', i.sin?.length ? 'sin ' + i.sin.join(', ').toLowerCase() : '', i.con?.length ? 'con ' + i.con.map(c => N.extras.find(e => e.id === c).nombre.toLowerCase()).join(', ') : ''].filter(Boolean).join(', ');
const entra = (p, i) => p.producto ? p.producto.includes(i.id) : p.cat === catDe(i);
function descuento(p) {
  if (p.tipo === 'gratis') return P.items.filter(i => catDe(i) === 'burgers').reduce((s, i) => s + i.cant, 0) >= p.minimo && P.items.some(i => entra(p, i)) ? Math.min(...P.items.filter(i => entra(p, i)).map(unit)) : 0;
  const u = P.items.filter(i => entra(p, i)).flatMap(i => Array(i.cant).fill(unit(i))).sort((a, b) => b - a);
  return p.tipo === 'nxm' ? u.reduce((s, v, k) => s + (k % p.lleva >= p.paga ? v : 0), 0) : u.reduce((s, v) => s + v, 0) * p.valor / 100;
}
function cuentas() {
  const sub = P.items.reduce((s, i) => s + unit(i) * i.cant, 0), pr = N.promos.filter(activa).map(p => ({ p, v: descuento(p) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v)[0];
  const neto = sub - (pr?.v || 0), envio = P.modo === 'envio' ? (neto >= N.envio.gratisDesde ? 0 : N.envio.costo) : 0;
  return { sub, promo: pr, envio, total: neto + envio, n: P.items.reduce((s, i) => s + i.cant, 0) };
}
function cuenta(toca) {
  const c = cuentas(); $$('[data-cuenta]').forEach(e => e.textContent = c.n);
  const b = $('#barra'); b.hidden = !c.n; $('span', b).textContent = `Ver pedido (${c.n})`; $('b', b).textContent = plata(c.total);
  if (toca) $$('.bolsa').forEach(e => { e.classList.remove('toc'); void e.offsetWidth; e.classList.add('toc') });
  guarda();
}
function sumar(item, desde) {
  const k = i => JSON.stringify([i.id, i.med, [...(i.sin || [])].sort(), [...(i.con || [])].sort()]), y = P.items.find(i => k(i) === k(item));
  y ? y.cant += item.cant : P.items.push(item); cuenta(true); avisar(`${nom(item)} está en tu pedido`);
  if (desde && !quieto) {
    const a = desde.getBoundingClientRect(), b = $('.bolsa').getBoundingClientRect(), f = document.createElement('img'); f.src = desde.src; f.className = 'vuela';
    Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: 'none' }, { transform: `translate(${dx * .45}px,${dy * .5 - 90}px) scale(.7) rotate(-14deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.06) rotate(20deg)`, opacity: .5 }], { duration: 650, easing: 'cubic-bezier(.5,0,.6,1)' }).onfinish = () => f.remove();
  }
}
const op = (l, v, k) => l.map(([id, t]) => `<button type="button" data-${k}="${id}" aria-pressed="${v === id}">${t}</button>`).join('');
function pintaPedido() {
  const c = cuentas(), caja = $('#pCaja'); cuenta();
  if (!c.n) { caja.innerHTML = `<div class="vacio"><img src="${foto('papas')}" alt="" width="680" height="492"><h3>Todavía no subió nadie</h3><p>Armá la tuya o elegí una de la carta.</p><a class="b lleno" href="#carta" data-cerrar>Ver la carta</a></div>`; return }
  const falta = N.envio.gratisDesde - (c.sub - (c.promo?.v || 0));
  caja.innerHTML = `<div>${P.items.map((i, k) => `<div class="reng"><img src="${foto(i.id === 'mia' ? 'nivel' : prod(i.id).foto)}" alt="" width="78" height="70"><div><h3><span>${nom(i)}</span><span>${plata(unit(i) * i.cant)}</span></h3><p>${detalle(i)}</p><div class="paso"><button data-q="${k},-1" aria-label="${i.cant === 1 ? 'Sacar' : 'Uno menos de'} ${nom(i)}">−</button><output>${i.cant}</output><button data-q="${k},1" aria-label="Uno más de ${nom(i)}">+</button></div></div></div>`).join('')}</div>
  <form class="datos" novalidate><fieldset><legend>¿Cómo lo querés?</legend><div class="opc">${op([['retiro', 'Lo retiro'], ['envio', 'Envío'], ['salon', 'Como ahí']], P.modo, 'modo')}</div></fieldset>
  <fieldset><legend>${P.modo === 'envio' ? 'Sale desde' : 'Local'}</legend><div class="opc">${op(N.locales.map(l => [l.id, l.nombre]), P.local, 'ploc')}</div></fieldset>
  ${P.modo === 'envio' ? `<label>Dirección<input id="pDir" autocomplete="street-address" placeholder="Calle, número, piso" value="${esc(P.dir)}"></label>` : ''}
  <label>Tu nombre<input id="pNom" autocomplete="name" value="${esc(P.nombre)}"></label>
  <fieldset><legend>Pago</legend><div class="opc">${op([['Efectivo', 'Efectivo'], ['Transferencia', 'Transferencia'], ['Tarjeta', 'Tarjeta']], P.pago, 'pago')}</div></fieldset>
  <label>Aclaraciones<textarea id="pNota" placeholder="Opcional">${esc(P.nota)}</textarea></label></form>
  <div class="tot"><div><span>Subtotal</span><span>${plata(c.sub)}</span></div>${c.promo ? `<div class="des"><span>${c.promo.p.nombre}: ${c.promo.p.beneficio}</span><span>−${plata(c.promo.v)}</span></div>` : ''}${P.modo === 'envio' ? `<div><span>Envío${c.envio ? `, gratis si sumás ${plata(falta)}` : ''}</span><span>${c.envio ? plata(c.envio) : 'Gratis'}</span></div>` : ''}<div class="fin"><span>Total</span><span>${plata(c.total)}</span></div></div>
  <p class="error" id="pErr" role="alert" hidden></p><a class="b lleno" id="pIr" target="_blank" rel="noopener">${ic('i-wa')}Mandar por WhatsApp</a>`;
  enlaza();
}
function enlaza() {
  const c = cuentas(), l = N.locales.find(x => x.id === P.local);
  $('#pIr').href = wa([`Hola ${N.nombre}, quiero hacer este pedido:`, '', ...P.items.map(i => `${i.cant} x ${nom(i)}${detalle(i) ? ` (${detalle(i)})` : ''}: ${plata(unit(i) * i.cant)}`), '', c.promo ? `Promo ${c.promo.p.nombre}: -${plata(c.promo.v)}` : '', P.modo === 'envio' ? `Envío: ${c.envio ? plata(c.envio) : 'gratis'}` : '', `Total: ${plata(c.total)}`, '', P.modo === 'envio' ? `Envío a: ${P.dir}` : `${P.modo === 'retiro' ? 'Lo retiro en' : 'Como en'} ${l.nombre}`, `Nombre: ${P.nombre}`, `Pago: ${P.pago}`, P.nota ? `Aclaración: ${P.nota}` : ''].filter((x, i, a) => x || a[i - 1]).join('\n'));
}
$('#pCaja').addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const s = $('#pCaja').scrollTop, D = b.dataset;
  if (D.q) { const [k, n] = D.q.split(',').map(Number); P.items[k].cant += n; if (P.items[k].cant < 1) P.items.splice(k, 1) }
  else if (D.modo) P.modo = D.modo; else if (D.ploc) P.local = D.ploc; else if (D.pago) P.pago = D.pago;
  else if (b.id === 'pIr') {
    const er = $('#pErr'), f = P.modo === 'envio' && P.dir.trim().length < 5 ? ['Falta la dirección para mandarte el pedido.', '#pDir'] : P.nombre.trim().length < 2 ? ['Falta tu nombre, así sabemos a quién llamar.', '#pNom'] : null;
    if (f) { e.preventDefault(); er.textContent = f[0]; er.hidden = false; $(f[1]).focus() } else { er.hidden = true; avisar('Listo. Envialo en WhatsApp y te confirmamos') } return;
  } else return;
  e.preventDefault(); const q = Object.entries(D)[0]; pintaPedido(); $('#pCaja').scrollTop = s; if (q) $(`#pCaja [data-${q[0]}="${q[1]}"]`)?.focus({ preventScroll: true });
});
$('#pCaja').addEventListener('input', e => { const k = { pDir: 'dir', pNom: 'nombre', pNota: 'nota' }[e.target.id]; if (k) { P[k] = e.target.value; guarda(); enlaza(); $('#pErr').hidden = true } });
$('#pCaja').addEventListener('submit', e => e.preventDefault());
document.addEventListener('click', e => { if (e.target.closest('[data-pedido]')) { pintaPedido(); abrir($('#pedido')) } });

/* ---------- encabezado: la hamburguesa ---------- */
const A = { med: 2, sin: new Set(), cerrada: false }, mesa = $('#mesa'), hero = $('#armala'), esc0 = $('#escena');
const PZ = { base: ['c-base', 352, 100], lechuga: ['c-lechuga', 452, 207], carne: ['c-carne', 384, 198], tomate1: ['c-tomate1', 205, 176], tomate2: ['c-tomate2', 205, 154], cebolla1: ['c-cebolla1', 178, 66], cebolla2: ['c-cebolla2', 172, 113], pan: ['c-pan', 366, 168] };
const piezas = [['base', 'base'], ['lechuga', 'lechuga'], ['carne', 'carne', 1], ['carne', 'carne', 2], ['carne', 'carne', 3], ['tomate1', 'tomate'], ['tomate2', 'tomate'], ['cebolla1', 'cebolla'], ['cebolla2', 'cebolla'], ['pan', 'pan']].map(([k, g, n], i) => {
  const [f, w, h] = PZ[k], el = document.createElement('div'); el.className = 'capa'; el.dataset.g = g; el.style.zIndex = i; el.innerHTML = `<img src="${foto(f)}" alt="" width="${w}" height="${h}" draggable="false">`; mesa.append(el);
  return { k, g, n, el, w, h, i, lado: i % 2 ? 1 : -1, x: 0, y: 1100 + i * 90, r: 0, sy: 1, o: 1, e: 1, vx: 0, vy: 0, vr: 0, vsy: 0, vo: 0, ve: 0, espera: quieto ? 0 : 250 + i * 85 };
});
let medio = .585, esc1 = 1, altoMesa = 700, px = 0, py = 0, pxs = 0, pys = 0, hp = 0, abierta = 1, sobre = null, veEsc = true;
const hay = p => p.g === 'carne' ? p.n <= A.med : !A.sin.has(p.g);
function metas() {
  const filas = [['base', 84], ['lechuga', 130], ['carne', 146, 1], ['carne', 146, 2], ['carne', 146, 3], ['tomate', 152], ['cebolla', 98], ['pan', 118]].filter(([g, , n]) => hay({ g, n }));
  const tot = filas.reduce((s, f) => s + f[1], 0), k = Math.min(1, (altoMesa - 96) / tot); let y = 58 + (altoMesa - 96 - tot * k) * .5, pl = 124; const M = {};
  filas.forEach(([g, h, n]) => { const id = g + (n || ''), a = y + h * k / 2; y += h * k; const c = { base: [112, 1, 0], lechuga: [pl + 6, .66, 8], carne: [pl + 36, .86, 47], tomate: [pl + 9, .36, 13], cebolla: [pl + 6, .4, 6], pan: [pl + 58, 1, 0] }[g]; pl += c[2]; M[id] = { a, c: c[0], sy: c[1] } });
  piezas.forEach(p => {
    const m = M[p.g + (p.n || '')], par = /1$/.test(p.k) ? -1 : /2$/.test(p.k) ? 1 : 0, ap = p.g === 'tomate' ? 112 : 96;
    if (!m) { p.m = { x: p.lado * 760, y: p.y, r: p.lado * 70, sy: 1, o: 0, e: .8 }; return }
    p.m = { x: par * (ap - (1 - abierta) * (p.g === 'tomate' ? 34 : 26)), y: m.c + (m.a - m.c) * abierta, r: (p.g === 'tomate' ? (par < 0 ? -24 : 16) : p.g === 'cebolla' ? (par < 0 ? -10 : 22) : 0) * (1 - abierta), sy: m.sy + (1 - m.sy) * abierta, o: 1, e: 1 };
  });
}
function mide() { const r = mesa.getBoundingClientRect(); esc1 = Math.min(r.width / (chica.matches ? 480 : 520), r.height / 690); altoMesa = r.height / esc1; piezas.forEach(p => { p.el.style.width = p.w * esc1 + 'px'; p.el.style.height = p.h * esc1 + 'px' }); const q = esc0.getBoundingClientRect(); medio = (r.left + r.width / 2 - q.left) / q.width; hero.style.setProperty('--fx', medio * 100 + '%'); hero.style.setProperty('--fy', r.top - q.top + r.height * (chica.matches ? .5 : .52) + 'px'); const d = Math.min(2, devicePixelRatio || 1); esc0.width = esc0.clientWidth * d; esc0.height = esc0.clientHeight * d }
const cx = esc0.getContext('2d'); const TR = [.2, .32, .45]; let ancho = TR[A.med - 1], vAncho = 0, corre = 0; const brasas = [];
function chispas(n) { if (quieto) return; for (let i = 0; i < n; i++) brasas.push({ x: medio + (Math.random() - .5) * .22, y: .86 + Math.random() * .06, vx: (Math.random() - .5) * .3, vy: -.25 - Math.random() * .5, v: 1, r: 1 + Math.random() * 2.4 }) }
function escena(dt) {
  const W = esc0.width, H = esc0.height, d = W / esc0.clientWidth, vx = W * medio - pxs * 10 * d; let hy = H * .6, H2 = H;
  if (chica.matches) { const r = mesa.getBoundingClientRect(), q = esc0.getBoundingClientRect(); hy = (r.top - q.top + r.height * .56) * d; H2 = (r.bottom - q.top + 60) * d }
  const alto = H2 - hy, G = Math.max(H2, W * .55) * .9; cx.clearRect(0, 0, W, H);
  vAncho += ((TR[A.med - 1] - ancho) * 90 - vAncho * 13) * dt; ancho += vAncho * dt; corre = (corre + dt * (.35 + hp * 1.6)) % 1;
  const Y = z => hy + alto / z, X = (l, z) => vx + l * G / z;
  for (let i = 22; i >= 0; i--) { const z = .98 + (i - corre) * .27 * (1 + i * .05); if (z < .8) continue; const z2 = z * 1.085, a = lim(1.2 - z / 9, 0, 1), k = lim((z - 1) / 4, 0, 1); cx.fillStyle = `rgba(${88 + k * 110 | 0},${44 + k * 62 | 0},${22 + k * 10 | 0},${a})`; cx.beginPath(); const q = ancho + .1; cx.moveTo(X(-q, z), Y(z)); cx.lineTo(X(q, z), Y(z)); cx.lineTo(X(q, z2), Y(z2)); cx.lineTo(X(-q, z2), Y(z2)); cx.fill() }
  const g = cx.createLinearGradient(0, hy, 0, H2); g.addColorStop(0, '#fff1c4'); g.addColorStop(.25, '#ffb21c'); g.addColorStop(1, '#a8937c'); cx.fillStyle = g;
  [-1, 1].forEach(s => { cx.beginPath(); cx.moveTo(X(s * ancho - .013, .7), Y(.7)); cx.lineTo(X(s * ancho + .013, .7), Y(.7)); cx.lineTo(X(s * ancho + .013, 14), Y(14)); cx.lineTo(X(s * ancho - .013, 14), Y(14)); cx.fill() });
  if (!quieto && brasas.length < 46 && Math.random() < .35) brasas.push({ x: Math.random(), y: 1.02, vx: (Math.random() - .5) * .04, vy: -.05 - Math.random() * .13, v: 1, r: .7 + Math.random() * 1.7 });
  cx.globalCompositeOperation = 'lighter';
  for (let i = brasas.length; i--;) { const b = brasas[i]; b.v -= dt * .24; b.x += (b.vx + Math.sin(b.y * 14 + i) * .012) * dt; b.y += b.vy * dt; b.vy *= .995; if (b.v <= 0) { brasas.splice(i, 1); continue } cx.fillStyle = `rgba(255,${130 + b.v * 90 | 0},40,${b.v * .9})`; cx.beginPath(); cx.arc(b.x * W, b.y * H, b.r * d, 0, 7); cx.fill() }
  cx.globalCompositeOperation = 'source-over';
}
let t0 = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); const dt = Math.min(.033, (t - t0) / 1000 || .016); t0 = t; if (!veEsc) return;
  const ob = A.cerrada ? 0 : 1 - lim((hp - .12) / .6, 0, 1); abierta += (ob - abierta) * Math.min(1, dt * 9); pxs += (px - pxs) * dt * 5; pys += (py - pys) * dt * 5; metas();
  piezas.forEach(p => {
    if (p.espera > 0) { p.espera -= dt * 1000; p.el.style.opacity = 0; return }
    const f = quieto ? 0 : abierta, m = p.m, s = p.g === sobre ? 1.07 : 1, K = 130, D = 15;
    for (const [a, v, q] of [['x', 'vx', m.x], ['y', 'vy', m.y], ['r', 'vr', m.r], ['sy', 'vsy', m.sy], ['e', 've', m.e * s]]) { if (quieto) p[a] = q; else { p[v] += ((q - p[a]) * K - p[v] * D) * dt; p[a] += p[v] * dt } }
    p.o += (m.o - p.o) * Math.min(1, dt * (m.o ? 14 : 5));
    const h = (p.i - 4) * f, x = p.x + pxs * h * 5, y = p.y + Math.sin(t / 900 + p.i * 1.1) * 5 * f - pys * h * 2.5, r = p.r + pxs * h * .7 + Math.sin(t / 1300 + p.i) * 1.3 * f;
    p.el.style.transform = `translate(-50%,50%) translate(${(x * esc1).toFixed(1)}px,${(-y * esc1).toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${p.e.toFixed(3)},${(p.e * p.sy).toFixed(3)})`;
    p.el.style.opacity = p.o.toFixed(2); p.el.style.visibility = p.o < .02 ? 'hidden' : '';
  });
  escena(dt);
}
const precioA = () => unit({ id: 'mia', med: A.med, sin: AR.ingredientes.filter(g => A.sin.has(g.id)).map(g => g.nombre), con: [] });
function giro(el, txt) { const v = [...el.children].map(x => x.textContent), n = [...txt]; el.setAttribute('aria-label', txt); el.innerHTML = n.map(c => `<i aria-hidden="true">${c}</i>`).join(''); if (!quieto) [...el.children].forEach((x, i) => { if (v.length && v[i] !== n[i]) x.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 260 + i * 45, easing: 'cubic-bezier(.3,1.4,.5,1)' }) }) }
$('.trochas').insertAdjacentHTML('beforeend', AR.trochas.map((t, i) => `<button type="button" data-med="${i + 1}"><i style="width:${[18, 30, 46][i]}px"></i><span>${t}<small>${i ? i + 1 + ' medallones' : '1 medallón'}</small></span></button>`).join(''));
$('.ings').innerHTML = `<button type="button" class="ing" data-mas><img src="${foto('c-carne')}" alt="" width="46" height="38"><span>Medallón</span><em></em><b class="xn"></b></button>` + AR.ingredientes.map(g => `<button type="button" class="ing" data-ing="${g.id}"><img src="${foto('c-' + g.id + (g.id === 'lechuga' ? '' : 1))}" alt="" width="46" height="38"><span>${g.nombre}</span><em>${plata(g.precio)}</em><u></u></button>`).join('');
function pintaA() {
  $$('[data-med]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.med === A.med)); $$('[data-ing]').forEach(b => b.setAttribute('aria-pressed', !A.sin.has(b.dataset.ing)));
  const m = $('[data-mas]'); m.setAttribute('aria-pressed', true); m.setAttribute('aria-label', `Medallón con cheddar, llevás ${A.med}. Tocá para cambiar`); $('em', m).textContent = plata(AR.medallon); $('.xn', m).textContent = 'x' + A.med;
  $('#aNombre').textContent = TAM + ' ' + trocha(A.med).toLowerCase(); giro($('#aPrecio'), plata(precioA()));
  const c = $('#apretar'); c.textContent = A.cerrada ? 'Abrila' : 'Cerrala'; c.setAttribute('aria-pressed', A.cerrada); if (sobre) rotula();
}
function toca(g) {
  if (g === 'pan' || g === 'base') { A.cerrada = !A.cerrada; if (A.cerrada) setTimeout(chispas, 230, 34) }
  else if (g === 'carne') { A.med = A.med % 3 + 1; A.cerrada = false } else { A.sin.has(g) ? A.sin.delete(g) : A.sin.add(g); A.cerrada = false }
  chispas(5); pintaA();
}
const rot = $('.cartelito'); function rotula() { rot.textContent = sobre === 'pan' || sobre === 'base' ? (A.cerrada ? 'Abrir' : 'Cerrar') : sobre === 'carne' ? (A.med < 3 ? 'Sumar un medallón' : 'Volver a uno') : (A.sin.has(sobre) ? 'Poner ' : 'Sacar ') + sobre; if (A.sin.has(sobre)) { sobre = null; rot.hidden = true } }
mesa.addEventListener('click', e => { const c = e.target.closest('.capa'); if (c) toca(c.dataset.g) });
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); px = (e.clientX / innerWidth - .5) * 2; py = ((e.clientY - Math.max(0, r.top)) / innerHeight - .5) * 2; const c = e.target.closest?.('.capa'); sobre = c ? c.dataset.g : null; rot.hidden = !c; if (c) { rotula(); const q = mesa.getBoundingClientRect(); rot.style.transform = `translate(${e.clientX - q.left + 18}px,${e.clientY - q.top - 44}px)` } });
  hero.addEventListener('pointerleave', () => { px = py = 0; sobre = null; rot.hidden = true });
}
$('#apretar').addEventListener('click', () => toca('pan'));
$('#armador').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.med) { A.med = +b.dataset.med; A.cerrada = false; chispas(10); pintaA() } else if (b.dataset.ing) toca(b.dataset.ing); else if ('mas' in b.dataset) toca('carne') });
$('#armador').addEventListener('submit', e => { e.preventDefault(); A.cerrada = true; chispas(34); pintaA(); sumar({ id: 'mia', med: A.med, sin: AR.ingredientes.filter(g => A.sin.has(g.id)).map(g => g.nombre), con: [], cant: 1 }); setTimeout(() => { A.cerrada = false; pintaA() }, 1700) });
new IntersectionObserver(e => veEsc = e[0].isIntersecting).observe(hero);

/* ---------- tablero de promos ---------- */
const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', tab = $('#tablero'), FILAS = 4; let dia = ahora().d;
$('.dias').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<button data-dia="${d}" aria-label="${DIAS[d]}">${DIAS[d][0].toUpperCase()}</button>`).join('');
const COL = [['h', 5], ['n', 20], ['p', 16], ['e', 11]];
tab.innerHTML = Array(FILAS).fill(`<li><button class="fila">${COL.map(([c, n]) => `<span class="${c}" aria-hidden="true">${'<i> </i>'.repeat(n)}</span>`).join('')}</button></li>`).join('');
let relojT = 0;
function flap(i, c, paso) {
  clearTimeout(i._t); if (i.textContent === c) return; if (quieto || document.hidden) { i.textContent = c; return }
  let n = 2 + Math.random() * (chica.matches ? 3 : 6) | 0; const f = () => { i.textContent = n ? LET[Math.random() * 36 | 0] : c; i.animate([{ transform: 'rotateX(-85deg)' }, { transform: 'none' }], 70); if (n--) i._t = setTimeout(f, 62) }; i._t = setTimeout(f, paso);
}
function sit(p) {
  const { d, m } = ahora(), [a, b] = franja([p.desde, p.hasta]); if (activa(p) && dia === d) return ['En andén', 'va']; if (dia !== d) return ['Desde ' + p.desde, ''];
  if (m >= b) return ['Ya salió', 'fue']; const f = a - m; return [f <= 0 ? 'En andén' : f < 60 ? `En ${f} min` : 'A horario', f <= 0 ? 'va' : ''];
}
function tablero(anim = true) {
  $$('.dias button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.dia === dia)); $('#promos h2').textContent = dia === ahora().d ? 'Salidas de hoy' : 'Salidas del ' + DIAS[dia];
  const L = N.promos.filter(p => p.dias.includes(dia)).sort((a, b) => min(a.desde) - min(b.desde)).slice(0, FILAS);
  $$('.fila', tab).forEach((f, r) => {
    const p = L[r], [e, cl] = p ? sit(p) : ['', '']; f.className = 'fila ' + cl; f.disabled = !p; f.dataset.p = p ? N.promos.indexOf(p) : ''; f.setAttribute('aria-label', p ? `${p.nombre}, ${p.beneficio}, de ${p.desde} a ${p.hasta}. ${e}. Ver en la carta` : 'Sin salida');
    COL.forEach(([c, n], k) => { const t = (p ? [p.desde, p.nombre, p.beneficio, e][k] : '').toUpperCase().padEnd(n).slice(0, n); $$(`.${c} i`, f).forEach((i, j) => anim ? flap(i, t[j], r * 90 + (k * 5 + j) * 13) : i.textContent = t[j]) });
  });
}
$('.dias').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { dia = +b.dataset.dia; tablero() } });
tab.addEventListener('click', e => { const f = e.target.closest('.fila'); if (!f || f.dataset.p === '') return; const p = N.promos[f.dataset.p]; F.promo = p; F.cat = ''; F.q = ''; $('#busca').value = ''; pintaCarta(); $('#carta').scrollIntoView() });
$('.linea a[href="#promos"]').dataset.txt = (() => { const p = N.promos.find(activa); return p ? `Ahora: ${p.nombre}, ${p.beneficio.toLowerCase()}.` : 'Una distinta según el día y la hora.' })();

/* ---------- el tren ---------- */
const enTren = N.productos.filter(p => p.tren), form = $('#formacion');
form.innerHTML = `<svg class="maq" viewBox="0 0 520 330" aria-hidden="true"><g fill="#fff"><circle class="humo" cx="118" cy="22" r="22"/><circle class="humo" style="animation-delay:-.65s" cx="118" cy="22" r="22"/><circle class="humo" style="animation-delay:-1.3s" cx="118" cy="22" r="22"/><circle class="humo" style="animation-delay:-1.95s" cx="118" cy="22" r="22"/></g><g fill="var(--negro)"><path d="M96 108 100 52H88V34h60v18h-12l4 56zM186 106c0-26 12-36 28-36s28 10 28 36zM268 106c0-18 9-26 22-26s22 8 22 26z"/><rect x="52" y="100" width="310" height="122" rx="20"/><path d="M338 62h148v176H338z"/><path d="M322 44h178v20H322z"/><path d="M26 218h482v24H26zM36 240 0 304h84l20-64z"/><path d="M496 262h24v12h-24z"/></g><path d="M40 98h34v34H40z" fill="var(--negro)"/><circle cx="46" cy="115" r="14" fill="var(--papel)"/><path d="M130 100h12v122h-12zM170 100h8v122h-8zM250 100h8v122h-8zM320 100h8v122h-8z" fill="var(--naranja)"/><path d="M362 86h46v52h-46zM420 86h46v52h-46z" fill="var(--ambar)"/><path d="M26 218h482v6H26z" fill="var(--papel)"/><svg x="378" y="158" width="66" height="60" viewBox="0 0 64 60" fill="var(--naranja)"><use href="#marca"/></svg>${[[110, 292, 32], [212, 272, 52], [326, 272, 52], [446, 288, 36]].map(([x, y, r]) => `<g class="r"><circle cx="${x}" cy="${y}" r="${r}" fill="var(--negro)"/><circle cx="${x}" cy="${y}" r="${r - 7}" fill="none" stroke="var(--papel)" stroke-width="4"/><path d="M${x - r + 7} ${y}h${2 * r - 14}M${x} ${y - r + 7}v${2 * r - 14}" stroke="var(--papel)" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * .24}" fill="var(--naranja)"/></g>`).join('')}<path d="M206 292h126" stroke="var(--naranja)" stroke-width="10" stroke-linecap="round"/></svg>` +
  enTren.map(p => `<button class="vagon" data-plato="${p.id}" aria-label="${p.nombre}, ${plata(p.precio)}"><img src="${foto(p.foto)}" alt="" width="340" height="300" loading="lazy"><span class="caja"><strong>${p.nombre}</strong><span>${plata(p.precio)}</span></span><span class="ruedas"><span><i></i><i></i></span><span><i></i><i></i></span></span></button>`).join('');

/* ---------- carta ---------- */
const F = { cat: '', q: '', promo: null }, llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pintaCarta() {
  const cs = [['', 'Todo'], ...N.categorias.map(c => [c.id, c.nombre]), ['verde', 'Sin carne']];
  $('#filtros').innerHTML = (F.promo ? `<button data-cat="promo" aria-pressed="true">${F.promo.nombre}</button>` : '') + cs.map(([i, t]) => `<button data-cat="${i}" aria-pressed="${!F.promo && F.cat === i}">${t}</button>`).join('');
  const act = N.promos.filter(activa), L = N.productos.filter(p => F.promo ? entra(F.promo, p) || (F.promo.minimo && p.cat === 'burgers') : (!F.cat || (F.cat === 'verde' ? p.sinCarne : p.cat === F.cat))).filter(p => llano([p.nombre, p.texto, ...(p.trae || [])].join(' ')).includes(llano(F.q.trim())));
  $('#platos').innerHTML = L.map(p => { const pr = act.find(x => entra(x, p)); return `<article class="plato${p.borde ? ' borde' : ''}"><div class="im"><img src="${foto(p.foto)}" alt="" width="340" height="300" loading="lazy"></div><h3><button data-plato="${p.id}">${p.nombre}</button></h3><p>${p.texto}</p><div class="pie"><b>${plata(p.precio)}</b>${pr ? `<span class="etq">Ahora ${pr.beneficio.toLowerCase()}</span>` : p.sinCarne && p.cat === 'burgers' ? '<span class="etq">Sin carne</span>' : p.pica ? '<span class="etq">Pica</span>' : ''}<button class="sumar" data-suma="${p.id}" aria-label="Sumar ${p.nombre} al pedido">${ic('i-mas')}</button></div></article>` }).join('') + (!F.cat && !F.q && !F.promo ? `<a class="plato tuya" href="#armala"><h3>¿Ninguna te cierra?</h3><p>Volvé al principio y armala con lo que te gusta.</p><span class="b lleno">Armar la mía</span><img src="${foto('nivel')}" alt="" width="680" height="525" loading="lazy"></a>` : '');
  $('#nada').hidden = L.length > 0;
}
$('#filtros').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.cat === 'promo') return; F.cat = b.dataset.cat; F.promo = null; pintaCarta(); $(`#filtros [data-cat="${F.cat}"]`).focus({ preventScroll: true }) });
$('#busca').addEventListener('input', e => { F.q = e.target.value; F.promo = null; if (F.q) F.cat = ''; pintaCarta() });
$('#limpiar').addEventListener('click', () => { F.q = F.cat = ''; F.promo = null; $('#busca').value = ''; pintaCarta() });
const nuevo = p => ({ id: p.id, med: p.medallones || 0, sin: [], con: [], cant: 1 });

/* ---------- ficha de cada producto ---------- */
let I = null;
function pintaFicha(todo) {
  const p = prod(I.id), b = p.cat === 'burgers'; $('#fPrecio') && giro($('#fPrecio'), plata(unit(I) * I.cant));
  if (!todo) { $$('#fCaja [data-k]').forEach(x => { const [k, v] = [x.dataset.k, x.dataset.v]; x.setAttribute('aria-pressed', k === 'med' ? I.med === +v : I[k].includes(v)) }); $('#fCaja output').textContent = I.cant; return }
  $('#fCaja').innerHTML = `<div class="fimg${/pinta|frutilla|chocolate|aros/.test(p.foto) ? ' alto' : ''}"><img src="${foto(p.foto)}" alt="${p.nombre}" width="680" height="560"></div><div class="fdat"><div><h2 id="fNombre">${p.nombre}</h2><p style="margin-top:12px">${p.texto}</p></div>
  ${p.medallones ? `<fieldset><legend>${TAM}</legend><div class="opc">${AR.trochas.map((t, i) => `<button type="button" data-k="med" data-v="${i + 1}" aria-pressed="${I.med === i + 1}">${t}, ${i + 1}</button>`).join('')}</div></fieldset>` : ''}
  ${p.trae ? `<fieldset><legend>Tocá lo que no querés</legend><div class="opc sac">${p.trae.map(t => `<button type="button" data-k="sin" data-v="${t}" aria-pressed="false">${t}</button>`).join('')}</div></fieldset>` : ''}
  ${b ? `<fieldset><legend>Sumale</legend><div class="opc">${N.extras.map(x => `<button type="button" data-k="con" data-v="${x.id}" aria-pressed="false">${x.nombre} <em>+${plata(x.precio)}</em></button>`).join('')}</div></fieldset>` : ''}
  <div class="fpie"><div class="paso"><button type="button" data-n="-1" aria-label="Uno menos">−</button><output>1</output><button type="button" data-n="1" aria-label="Uno más">+</button></div><button class="b lleno" data-listo>Sumar <b class="giro" id="fPrecio" style="font-size:27px"></b></button></div></div>`;
  giro($('#fPrecio'), plata(unit(I)));
}
$('#fCaja').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const { k, v, n } = b.dataset;
  if (k === 'med') I.med = +v; else if (k) I[k] = I[k].includes(v) ? I[k].filter(x => x !== v) : [...I[k], v]; else if (n) I.cant = lim(I.cant + +n, 1, 20); else if ('listo' in b.dataset) { const i = I; $('#ficha').close(); sumar(i); return } pintaFicha();
});
document.addEventListener('click', e => {
  const s = e.target.closest('[data-suma]'); if (s) { sumar(nuevo(prod(s.dataset.suma)), $('img', s.closest('.plato'))); return }
  const b = e.target.closest('[data-plato]') || e.target.closest('.plato .im')?.parentNode.querySelector('[data-plato]'); if (b) { I = nuevo(prod(b.dataset.plato)); pintaFicha(true); abrir($('#ficha')); $('#ficha .fdat').scrollTop = 0 }
});

/* ---------- itinerario, locales, reseñas ---------- */
$('#itinerario').innerHTML = N.itinerario.map(x => `<li><b>${x.t}</b><h3>${x.titulo}</h3><p>${x.texto}</p></li>`).join('');
$('#carteles').innerHTML = N.locales.map(l => `<button class="cartel" data-local="${l.id}">${l.nombre}</button>`).join('');
function pintaLocal() {
  const l = N.locales.find(x => x.id === P.local), e = estado(); $$('[data-local]').forEach(b => b.setAttribute('aria-pressed', b.dataset.local === l.id));
  $('#fichaLocal').innerHTML = `<div><h3>${l.nombre}</h3><p>${l.direccion}. ${l.dato}.</p></div><p class="estado${e.si ? ' si' : ''}"><i></i><span>${e.t}</span></p><div><a class="b negro" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapa)}">Cómo llegar</a><button class="b hueco" data-mesa="${l.id}">Reservar acá</button></div>`;
}
const elige = id => { P.local = R.local = id; guarda(); pintaLocal(); pintaR() };
document.addEventListener('click', e => { const b = e.target.closest('[data-local],[data-ir-local],[data-mesa]'); if (!b) return; elige(b.dataset.local || b.dataset.irLocal || b.dataset.mesa); if (b.dataset.mesa) $('#reserva').scrollIntoView() });
const RS = N.resenas.length ? N.resenas : [{ nombre: 'Reseña de ejemplo', texto: 'Le saqué la cebolla desde el celular y vino tal cual. El cheddar, un escándalo.' }, { nombre: 'Reseña de ejemplo', texto: 'Llegué sobre la hora y todavía salían con las papas gratis. Vuelvo el jueves.' }, { nombre: 'Reseña de ejemplo', texto: 'Reservé, mostré el boleto y la mesa estaba lista. Los chicos, fascinados con el tablero.' }];
$('#resNota').textContent = N.resenas.length ? '' : 'Estas tres son de ejemplo. Acá van las reseñas reales del negocio.';
$('#resenas').innerHTML = RS.map(r => `<blockquote class="resena" style="margin:0"><p>${esc(r.texto)}</p><footer>${esc(r.nombre)}</footer></blockquote>`).join('');

/* ---------- reserva ---------- */
const R = { local: P.local, dia: null, hora: null, gente: 2, nombre: P.nombre };
const fechas = (() => { const h = ahora(), b = new Date(); b.setDate(b.getDate() + ((h.d - b.getDay() + 7) % 7 > 3 ? -1 : (h.d - b.getDay() + 7) % 7)); return Array.from({ length: 12 }, (_, i) => { const f = new Date(b); f.setDate(b.getDate() + i); return { i, d: f.getDay(), n: f.getDate(), m: f.getMonth() } }).filter(f => N.horarios[f.d]) })();
const horas = f => { const [a, b] = franja(N.horarios[f.d]), { m } = ahora(), L = []; for (let t = a; t <= b - 60; t += 30) if (f.i || t >= m + 30) L.push(`${String((t / 60 | 0) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`); return L };
if (!horas(fechas[0]).length) fechas.shift();
let antes = {};
function pintaR() {
  const f = fechas[R.dia], l = N.locales.find(x => x.id === R.local);
  $('#rLocal').innerHTML = op(N.locales.map(x => [x.id, x.nombre]), R.local, 'rl');
  $('#rDia').children.length || ($('#rDia').innerHTML = fechas.map((x, k) => `<button type="button" data-rd="${k}"><small>${x.i ? DIAS[x.d].slice(0, 3) : 'hoy'}</small><b>${x.n}</b></button>`).join(''));
  $$('[data-rd]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.rd === R.dia));
  const hs = horas(f || fechas[1] || fechas[0]); if (!hs.includes(R.hora)) R.hora = null; const hk = hs.join(); if ($('#rHora').dataset.h !== hk) { $('#rHora').dataset.h = hk; $('#rHora').innerHTML = hs.map(h => `<button type="button" data-rh="${h}">${h}</button>`).join('') } $$('[data-rh]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rh === R.hora));
  $('#rGente output').textContent = R.gente;
  const V = { Destino: l.nombre, 'A nombre de': R.nombre.trim(), Día: f ? `${DIAS[f.d].slice(0, 3)} ${f.n} ${MESES[f.m]}` : '', Hora: R.hora || '', Mesa: `Para ${R.gente}`, Sale: 'Desde ' + N.horarios[f ? f.d : ahora().d]?.[0] }; delete V.Sale;
  const va = { 'A nombre de': 'Tu nombre', Día: 'Qué día', Hora: 'Qué hora' }, listo = f && R.hora && R.nombre.trim().length > 1;
  $('#pasaje').innerHTML = `<span class="pico"></span><span class="logo">${ic('marca')}<b>${N.nombre}</b></span><dl>${Object.entries(V).map(([k, v]) => `<div><dt>${k}</dt><dd class="${v ? '' : 'f '}${v !== antes[k] && antes.Destino ? 'cambia' : ''}">${esc(v || va[k])}</dd></div>`).join('')}</dl><a class="b lleno" id="rIr" role="button" tabindex="0" ${listo ? `target="_blank" rel="noopener" href="${esc(wa(`Hola ${N.nombre}, quiero reservar en ${l.nombre}.\nDía: ${DIAS[f.d]} ${f.n} de ${MESES[f.m]}\nHora: ${R.hora}\nPersonas: ${R.gente}\nA nombre de: ${R.nombre.trim()}`))}"` : ''}>${ic('i-wa')}Reservar por WhatsApp</a>`;
  antes = V; $('#pasaje').classList.remove('ok'); if (listo) $('#rErr').hidden = true;
}
$('#fReserva').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset; if (D.rl) { elige(D.rl); $(`[data-rl="${D.rl}"]`).focus({ preventScroll: true }); return } if (D.rd) R.dia = +D.rd; else if (D.rh) R.hora = D.rh; else if (D.n) R.gente = lim(R.gente + +D.n, 1, 14); pintaR() });
$('#rNombre').value = R.nombre; $('#rNombre').addEventListener('input', e => { R.nombre = P.nombre = e.target.value; guarda(); antes['A nombre de'] = R.nombre.trim(); pintaR() });
$('#fReserva').addEventListener('submit', e => e.preventDefault());
const confirma = e => {
  if (!e.target.closest('#rIr')) return; const f = R.dia === null ? ['Elegí el día.', '#rDia button'] : !R.hora ? ['Elegí la hora.', '#rHora button'] : R.nombre.trim().length < 2 ? ['Poné a nombre de quién va la mesa.', '#rNombre'] : null;
  if (f) { e.preventDefault(); $('#rErr').textContent = f[0]; $('#rErr').hidden = false; $(f[1]).focus() } else { $('#pasaje').classList.add('ok'); avisar('Boleto picado. Envialo en WhatsApp y te confirmamos') }
};
$('#pasaje').addEventListener('click', confirma); $('#pasaje').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('[href]')) confirma(e) });

/* ---------- cabecera: línea con estaciones, y todo lo que se mueve al bajar ---------- */
const cab = $('#cab'), sts = $$('.linea>a'), tr = $('.tren'), via = $('.via'), vista = $('.vista'), paradas = $$('[data-parada]'), tren = $('#tren'), iti = $('#itinerario');
$('#menu nav').innerHTML = sts.map(a => `<a href="${a.getAttribute('href')}" data-cerrar>${a.textContent}</a>`).join('');
$('#abre').addEventListener('click', () => abrir($('#menu'), false));
let tops = [], viaje = 0, encima = null, pos = 0;
const topDe = e => e.getBoundingClientRect().top + scrollY;
function medir() {
  mide(); viaje = Math.max(0, form.scrollWidth - innerWidth + 24); if (!quieto) tren.style.setProperty('--alto', innerHeight + viaje * (chica.matches ? .8 : .72) + 'px'); tops = paradas.map(topDe); alBajar();
}
function via_() { const n = sts.length - 1, t = encima ?? pos, c = chica.matches; tr.style.left = c ? t / n * 100 + '%' : `calc(${(t + .5) / (n + 1) * 100}%)`; tr.style.transition = encima === null ? 'left .18s linear' : 'left .4s cubic-bezier(.3,1.2,.5,1)'; via.style.setProperty('--t', pos / n); sts.forEach((a, i) => { a.classList.toggle('pasada', i <= pos + .02); i === Math.floor(pos + .02) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current') }) }
function alBajar() {
  const y = scrollY, h = innerHeight; cab.classList.toggle('chico', y > 60); document.documentElement.style.setProperty('--h2', '76px');
  hp = quieto || chica.matches ? 0 : lim(y / Math.max(1, hero.offsetHeight - h), 0, 1); hero.style.setProperty('--luz', hp);
  const r = y + h * .42; let i = 0; while (i < tops.length - 1 && r >= tops[i + 1]) i++; const fin = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight; pos = Math.min(sts.length - 1, i + lim((r - tops[i]) / (fin - tops[i]), 0, .999) * (i < tops.length - 1 ? 1 : 0)); if (y < 8) pos = 0; via_();
  $$('#menu nav a').forEach((a, k) => k === Math.floor(pos + .02) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (!quieto) { const b = tren.getBoundingClientRect(); if (b.top < h && b.bottom > 0) { const q = lim(-b.top / Math.max(1, b.height - h), 0, 1), x = innerWidth * (chica.matches ? .03 : .05) + lim(b.top / h, 0, 1) * innerWidth * .8 - q * (viaje + innerWidth * .05); form.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; form.style.setProperty('--g', (x * 2.4).toFixed(1) + 'deg') } }
  const c = iti.getBoundingClientRect(), p = quieto ? 1 : lim((h * .86 - c.top) / (chica.matches ? c.height * .9 : h * .5), 0, 1); iti.style.setProperty('--p', p); [...iti.children].forEach((l, k, a) => l.classList.toggle('ya', p >= k / (a.length - (innerWidth > 640 ? 0 : 1)) - .001 && p > 0));
}
sts.forEach((a, i) => { const ve = () => { encima = i; via_(); $('img', vista).src = foto(a.dataset.foto); $('p', vista).textContent = a.dataset.txt; vista.style.left = `clamp(145px,${(i + .5) / sts.length * 100}%,calc(100% - 145px))`; vista.classList.add('ve') }, no = () => { encima = null; via_(); vista.classList.remove('ve') }; a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && ve()); a.addEventListener('pointerleave', no); a.addEventListener('focus', () => a.matches(':focus-visible') && ve()); a.addEventListener('blur', no); a.addEventListener('click', no) });
let pend = false; addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; alBajar() }) } }, { passive: true });
let anchoV = 0; addEventListener('resize', () => { if (chica.matches && innerWidth === anchoV) return; anchoV = innerWidth; medir() }); addEventListener('load', medir); document.fonts?.ready.then(medir);
new ResizeObserver(() => { tops = paradas.map(topDe) }).observe($('main'));

/* ---------- arranque ---------- */
pintaEstado(); pintaA(); pintaCarta(); pintaLocal(); pintaR(); cuenta(); medir(); anchoV = innerWidth; metas(); if (quieto) piezas.forEach(p => Object.assign(p, p.m));
tablero(false); let visto = false; new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !visto) { visto = true; o.disconnect(); $$('.fila i').forEach(i => i.textContent = ' '); tablero() } }, { threshold: .35 }).observe($('.tablero'));
setInterval(() => { pintaEstado(); if (visto) tablero(); cuenta() }, 30000);
requestAnimationFrame(cuadro);
window.claude?.hot?.snapshot?.(() => ({ med: A.med, sin: [...A.sin], P })); const vuelve = d => { if (!d) return; A.med = d.med || A.med; A.sin = new Set(d.sin || []); if (d.P && !lee()) Object.assign(P, d.P); pintaA(); cuenta() }; const hot = window.claude?.hot; hot?.ready ? hot.ready(vuelve) : vuelve(hot?.data);
})();
