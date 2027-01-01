(function () {
  'use strict';
  const N = window.NEGOCIO;
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const porId = Object.fromEntries(N.carta.map(b => [b.id, b]));
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const plata = n => '$' + n.toLocaleString('es-AR');
  // cada producto tiene un precio, o uno por forma (simple, doble…)
  const formaDe = (b, f) => (b.formas || []).find(x => x.nombre === f);
  const precioDe = (b, f) => { const x = formaDe(b, f); return x ? x.precio : b.precio; };
  const textoPrecio = (b, corto) => {
    if (b.formas && b.formas.every(f => f.precio != null)) return corto ? `Desde ${plata(Math.min(...b.formas.map(f => f.precio)))}` : b.formas.map(f => `<span>${f.nombre} ${plata(f.precio)}</span>`).join(' ');
    return b.precio == null ? 'Precio a confirmar' : plata(b.precio);
  };
  const cruz = '<svg class="cruz" aria-hidden="true"><use href="#cruz"/></svg>';
  const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  if (N.muestra === false) { document.documentElement.removeAttribute('data-muestra'); $$('[data-solo-muestra]').forEach(e => e.remove()); }

  /* ---------- Inicio ---------- */
  const escena = $('.escena'), fijo = $('[data-escenario]'), palabra = $('[data-palabra]'), tela = $('[data-tela]');
  const plato = $('[data-plato]'), burger = $('[data-burger]'), sombra = $('[data-sombra]'), mando = $('[data-mando]');
  const ficha = $('[data-ficha]'), precio = $('[data-precio]'), elegir = $('[data-elegir]');
  const adelante = $('[data-sueltos]'), atras = $('[data-sueltos-atras]');
  let actual = 0, cambiando;

  const fuente = (b, q) => `<img style="--esc:${q.escala || 1}" src="fotos/${b.foto.archivo}-680.webp" srcset="fotos/${b.foto.archivo}-680.webp 680w, fotos/${b.foto.archivo}-1180.webp 1180w" sizes="(min-width: 900px) 46vw, 60vw" width="${b.foto.w}" height="${b.foto.h}" alt="${b.nombre}" draggable="false">`;
  const bloques = q => {
    const r = l => l.map(([t, em]) => `<span class="palabra__renglon" style="--em:${em}">${t}</span>`).join('');
    return `<div class="palabra__bloque palabra__bloque--una" style="color:${q.tinta};--rel:${q.relieve}">${r([q.palabra])}</div><div class="palabra__bloque palabra__bloque--dos" style="color:${q.tinta};--rel:${q.relieve}">${r(q.renglones)}</div>`;
  };
  const pintarSueltos = q => {
    const caja = l => l.map(s => `<div class="suelto" data-v="${s.v || 1}" style="--x:${s.celu[0]}%;--y:${s.celu[1]}%;--s:${s.celu[2]}px;--cx:${s.compu[0]}%;--cy:${s.compu[1]}%;--cs:${s.compu[2]}px;--r:${s.gira || 0}deg;--t:${s.t || 6}s;--d:-${s.d || 0}s"><img src="fotos/${s.i}" alt="" draggable="false"></div>`).join('');
    adelante.innerHTML = caja(q.sueltos.filter(s => !s.atras));
    atras.innerHTML = caja(q.sueltos.filter(s => s.atras));
  };
  const pintarFicha = b => {
    ficha.innerHTML = `<h2>${b.nombre}</h2><p>${b.texto}</p>`;
    precio.textContent = textoPrecio(b, true);
  };

  elegir.innerHTML = N.protagonistas.map((q, i) => `<button class="mini" type="button" data-i="${i}" aria-pressed="${i === 0}" aria-label="${porId[q.id].nombre}" style="--c:${q.pared}"><img src="fotos/${porId[q.id].foto.archivo}-mini.webp" alt="" width="75" height="75"></button>`).join('');

  elegir.hidden = N.protagonistas.length < 2;

  function mostrar(i, sentido = 1) {
    const total = N.protagonistas.length; i = (i + total) % total;
    if (i === actual && burger.firstElementChild) return;
    const q = N.protagonistas[i], b = porId[q.id], anim = !quieto.matches && burger.firstElementChild;
    // si tocan muy rápido, lo que ya estaba saliendo se va de una
    $$('[data-sale]', fijo).forEach(x => x.remove()); clearTimeout(cambiando);
    actual = i;
    $$('.mini', elegir).forEach((m, k) => m.setAttribute('aria-pressed', k === i));
    pintarFicha(b);

    const pared = $('[data-pared]');
    const viejaB = burger.firstElementChild, viejosBloques = $$('.palabra__bloque', palabra);
    [viejaB, ...viejosBloques].forEach(x => x && x.setAttribute('data-sale', ''));
    palabra.insertAdjacentHTML('beforeend', bloques(q));
    burger.insertAdjacentHTML('beforeend', fuente(b, q));
    const nuevaB = burger.lastElementChild;
    document.querySelector('meta[name=theme-color]').content = q.pared; document.documentElement.style.setProperty('--nav', q.tinta);
    if (!anim) {
      viejosBloques.forEach(x => x.remove()); if (viejaB) viejaB.remove();
      pared.style.setProperty('--c', q.pared); pintarSueltos(q); return;
    }

    // la pared nueva entra empujando, como un cartel
    const nuevaPared = pared.cloneNode(); nuevaPared.style.setProperty('--c', q.pared); pared.after(nuevaPared);
    pared.removeAttribute('data-pared');
    const ancho = innerWidth, suave = 'cubic-bezier(.7,0,.2,1)';
    nuevaPared.animate([{ transform: `translateX(${sentido * 130}%) skewX(${sentido * -9}deg)` }, { transform: 'none' }], { duration: 620, easing: suave }).finished.then(() => pared.remove(), () => pared.remove());

    viejosBloques.forEach(bl => {
      $$('.palabra__renglon', bl).forEach((r, k) => r.animate([{ transform: 'none' }, { transform: `translateX(${-sentido * 115}%)` }], { duration: 440, delay: k * 50, easing: 'cubic-bezier(.6,0,.9,.5)', fill: 'both' }));
      setTimeout(() => bl.remove(), 560);
    });
    $$('.palabra__bloque', palabra).filter(x => !viejosBloques.includes(x)).forEach(bl => $$('.palabra__renglon', bl).forEach((r, k) =>
      r.animate([{ transform: `translateX(${sentido * 115}%)` }, { transform: 'none' }], { duration: 680, delay: 130 + k * 80, easing: 'cubic-bezier(.16,.9,.24,1)', fill: 'backwards' })));

    viejaB.animate([{ transform: 'none' }, { transform: 'translateY(3%) scale(1.05,.92)', offset: .22 }, { transform: `translate(${-sentido * ancho * .9}px,-34%) rotate(${-sentido * 26}deg)` }], { duration: 480, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'both' });
    setTimeout(() => viejaB.remove(), 490);
    caer(nuevaB, 230);

    $$('.suelto', fijo).forEach(s => s.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.2)', opacity: 0 }], { duration: 220, fill: 'both' }));
    cambiando = setTimeout(() => { pintarSueltos(q); atarSueltos(); mover(); saltar(); }, 520);
  }

  // cae sobre la mesa y rebota apenas
  function caer(img, demora = 0) {
    const fuera = Math.round(plato.getBoundingClientRect().bottom + 60); // arranca arriba del borde de la pantalla
    img.animate([
      { transform: `translateY(-${fuera}px) rotate(-7deg)`, easing: 'cubic-bezier(.55,0,.9,.55)' },
      { transform: 'none', offset: .5, easing: 'ease-out' },
      { transform: 'scale(1.09,.86)', offset: .62, easing: 'ease-in-out' },
      { transform: 'scale(.97,1.045)', offset: .78, easing: 'ease-in-out' },
      { transform: 'none' }
    ], { duration: 760, delay: demora, fill: 'backwards' });
    sombra.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .5 }, { transform: 'scale(1.1)', opacity: 1, offset: .62 }, { transform: 'none', opacity: 1 }], { duration: 760, delay: demora, fill: 'backwards' });
  }
  function saltar() {
    $$('.suelto', fijo).forEach((s, k) => s.animate([{ transform: 'translateY(90px) scale(0)', opacity: 0 }, { transform: 'translateY(-14px) scale(1.1)', opacity: 1, offset: .62 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: k * 45, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }));
  }

  elegir.addEventListener('click', e => { const m = e.target.closest('.mini'); if (m) mostrar(+m.dataset.i, +m.dataset.i >= actual ? 1 : -1); });
  elegir.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); mostrar(actual + d, d); $$('.mini', elegir)[actual].focus();
  });
  let toque = null;
  fijo.addEventListener('pointerdown', e => { toque = e.target.closest('.mando') ? null : { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', e => {
    if (!toque || N.protagonistas.length < 2) return; const dx = e.clientX - toque.x, dy = e.clientY - toque.y; toque = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) mostrar(actual + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  addEventListener('pointercancel', () => { toque = null; }); // el dedo estaba bajando la página, no pasando hamburguesas
  $('[data-sumar-actual]').addEventListener('click', () => sumar(N.protagonistas[actual].id));

  /* Al bajar, la cámara sube: la mesa se para y queda vista desde arriba. */
  let med = {}, pendiente = false;
  const sonda = document.createElement('div');
  sonda.style.cssText = 'position:absolute;visibility:hidden;width:0;height:var(--alto)'; fijo.append(sonda);
  function medir() {
    const alto = sonda.offsetHeight, corte = mando.offsetTop, apoyo = plato.offsetTop + plato.offsetHeight;
    const antes = med.clave;
    med = { alto, horizonte: corte - (corte - apoyo) / .3, baja: mando.offsetHeight + 20, fondo: escena.offsetHeight, compu: innerWidth >= 900 };
    med.clave = [alto, med.horizonte, med.baja, med.compu, quieto.matches].join();
    if (med.clave !== antes) atar(); // la barra del navegador también avisa "resize": si nada cambió, no se toca
    mover();
  }
  // dónde va cada cosa: t = 0 es el inicio, t = 1 la mesa vista de arriba
  function pose(t) {
    const e = t * t * (3 - 2 * t);
    return {
      tela: `translate3d(0,${(med.horizonte * (1 - e) - med.alto * .06 * e).toFixed(1)}px,0) perspective(${(med.alto * 1.34).toFixed(0)}px) rotateX(${(67 * (1 - e)).toFixed(2)}deg) scale(${(1 + e * (med.compu ? .12 : .3)).toFixed(3)})`,
      fondo: (1 - e).toFixed(2),
      plato: `translate3d(0,${(-Math.pow(t, 1.25) * med.alto * 1.12).toFixed(1)}px,0) rotate(${(-9 * t).toFixed(2)}deg) scale(${(1 + t * .16).toFixed(3)})`,
      sombra: limitar(1 - t * 4.5).toFixed(2),
      palabra: `translate3d(0,${(-med.horizonte * e * 1.05).toFixed(1)}px,0)`,
      mando: `translate3d(0,${(limitar(t * 1.7) * med.baja).toFixed(1)}px,0)`
    };
  }
  const corre = (s, t) => `-50% calc(-50% + ${(-t * med.alto * (.75 + s.dataset.v * .55)).toFixed(1)}px)`;

  /* Donde se puede, el movimiento queda atado al scroll y lo hace el navegador: va pegado al dedo aunque el
     celular le baje los cuadros al JavaScript (el iPhone lo hace dentro de otra página y con ahorro de batería).
     En los navegadores más viejos lo mueve mover(), cuadro por cuadro. */
  const puede = 'ScrollTimeline' in window && CSS.supports('animation-range', '0px 100px');
  const PASOS = Array.from({ length: 33 }, (_, k) => k / 32);
  let nativo = false, atados = [], atadosSueltos = [];
  const atarUno = (el, cuadros, mas) => el.animate(cuadros, { timeline: new ScrollTimeline({ source: document.documentElement, axis: 'block' }), rangeStart: '0px', rangeEnd: `${(med.alto * .82).toFixed(1)}px`, fill: 'both', ...mas });
  const soltar = l => { l.forEach(a => a.cancel()); return []; };
  function atarSueltos() {
    atadosSueltos = soltar(atadosSueltos);
    if (nativo) atadosSueltos = $$('.suelto', fijo).map(s => atarUno(s, [{ translate: corre(s, 0) }, { translate: corre(s, 1) }]));
  }
  function atar() {
    atados = soltar(atados); nativo = puede && !quieto.matches;
    if (nativo) {
      const p = PASOS.map(pose), una = (el, k, prop, mas) => atarUno(el, p.map(x => ({ [prop]: x[k] })), mas);
      try {
        atados = [una(tela, 'tela', 'transform'), una(tela, 'fondo', 'opacity', { pseudoElement: '::after' }), una(plato, 'plato', 'transform'), una(sombra, 'sombra', 'opacity'), una(palabra, 'palabra', 'transform'), una(mando, 'mando', 'transform')];
      } catch (_) { nativo = false; }
    }
    atarSueltos();
  }
  function mover() {
    pendiente = false;
    const y = scrollY;
    if (y > med.fondo + 80) return;
    const crudo = limitar(y / (med.alto * .82)), t = quieto.matches ? (crudo > .5 ? 1 : 0) : crudo;
    if (!nativo) {
      const p = pose(t);
      tela.style.transform = p.tela; tela.style.setProperty('--sombra', p.fondo);
      plato.style.transform = p.plato; sombra.style.opacity = p.sombra;
      palabra.style.transform = p.palabra; mando.style.transform = p.mando;
      for (const s of $$('.suelto', fijo)) s.style.translate = corre(s, t);
    }
    mando.style.visibility = t > .62 ? 'hidden' : '';
    fijo.toggleAttribute('data-lejos', t > .97);
  }
  const pedirCuadro = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mover); } };
  addEventListener('scroll', pedirCuadro, { passive: true });
  let anchoPrevio = innerWidth, espera;
  addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(() => { anchoPrevio = innerWidth; medir(); }, anchoPrevio === innerWidth ? 160 : 60); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { med.fondo = escena.offsetHeight; }).observe(escena);

  /* ---------- Carta ---------- */
  $('[data-lista]').innerHTML = N.carta.map(b => `
    <li class="item" data-item="${b.id}">
      ${b.imagen ? `<div class="item__foto${b.entera ? ' item__foto--entera' : ''}"><img src="fotos/${b.imagen}.webp" alt="Foto de ${b.nombre}" width="440" height="440" loading="lazy" decoding="async"></div>` : '<div class="item__foto item__foto--falta"><span>Foto a confirmar</span></div>'}
      <div class="item__texto">
        <h3>${b.nombre}</h3>
        <p>${b.texto}</p>
        <div class="item__pie"><span class="item__precio">${textoPrecio(b)}</span><button class="mas" type="button" data-sumar="${b.id}" aria-label="Sumar ${b.nombre} al pedido">${cruz}<span data-n></span></button></div>
      </div>
    </li>`).join('');

  /* ---------- Las más pedidas ---------- */
  $('[data-pedidas]').innerHTML = N.masPedidas.map(q => {
    const b = porId[q.id], corte = !q.foto;
    const img = corte ? `<img src="fotos/${b.foto.archivo}-680.webp" srcset="fotos/${b.foto.archivo}-680.webp 680w, fotos/${b.foto.archivo}-1180.webp 1180w" sizes="(min-width: 900px) 52vw, 110vw" alt="${b.nombre}" width="${b.foto.w}" height="${b.foto.h}" loading="lazy" decoding="async">`
      : `<img src="fotos/${q.foto}.webp" alt="${q.alt}" width="${q.w}" height="${q.h}" loading="lazy" decoding="async">`;
    return `<article class="pedida${corte ? ' pedida--corte' : ''}" style="${q.fondo ? `--pf:${q.fondo};` : ''}${q.tinta ? `--pt:${q.tinta};` : ''}${q.letra ? `--pp:${q.letra};` : ''}${q.relieve ? `--rel:${q.relieve};` : ''}">
      ${img}
      <div class="pedida__texto">
        <h3 class="pedida__nombre" aria-label="${b.nombre}">${q.titulo.map(([x, em]) => `<span style="--em:${em}">${x}</span>`).join('')}</h3>
        <p>${q.frase}</p>
      </div>
      <button class="boton boton--claro" type="button" data-sumar="${b.id}">${cruz}Sumar al pedido</button>
    </article>`;
  }).join('');

  document.addEventListener('click', e => {
    const s = e.target.closest('[data-sumar]'); if (s) { sumar(s.dataset.sumar); aplastar(s.dataset.sumar); return; }
    if (e.target.closest('[data-abrir-pedido]')) abrirPedido();
  });
  function aplastar(id) {
    const d = $(`[data-item="${id}"] .item__foto > *`); if (!d || quieto.matches) return;
    d.animate([{ transform: 'none' }, { transform: 'scale(1.1,.78)', offset: .3 }, { transform: 'scale(.95,1.08)', offset: .62 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
  }

  /* ---------- Dónde y contacto ---------- */
  // sin número confirmado, WhatsApp se abre igual con el texto listo y se elige a quién mandarlo
  const chat = texto => `https://wa.me/${N.whatsapp || ''}?text=${encodeURIComponent(texto)}`;
  $$('[data-whatsapp]').forEach(e => { e.href = chat(`¡Hola ${N.nombre}! Quería hacerles una consulta.`); });
  // el día de hoy en Argentina queda marcado en la semana
  const hoy = new Date(Date.now() - 108e5).getUTCDay();
  $$('.semana').forEach(l => { const d = l.children[(hoy + 6) % 7]; if (d) d.setAttribute('data-hoy', ''); });

  /* ---------- Pedido ---------- */
  const CLAVE = `${N.id}-pedido`;
  let pedido = [];
  try { pedido = (JSON.parse(localStorage.getItem(CLAVE)) || []).filter(r => porId[r.id] && (porId[r.id].formas ? !!formaDe(porId[r.id], r.forma) : !r.forma) && r.n > 0); } catch (_) { pedido = []; }
  const dialogo = $('#pedido'), form = $('[data-form]'), aviso = $('[data-aviso]');
  const cantidadTotal = () => pedido.reduce((s, r) => s + r.n, 0);

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch (_) { /* navegación privada: el pedido vive mientras la página esté abierta */ }
    const n = cantidadTotal();
    $$('[data-cuenta]').forEach(c => { c.textContent = n; });
    $('.tope__pedido').toggleAttribute('data-con-algo', n > 0);
    $$('.mas').forEach(m => {
      const q = pedido.filter(r => r.id === m.dataset.sumar).reduce((s, r) => s + r.n, 0);
      $('[data-n]', m).textContent = q || ''; m.toggleAttribute('data-n', q > 0);
    });
    pintarPedido();
  }
  function sumar(id, forma = porId[id].formas ? porId[id].formas[0].nombre : '') {
    const r = pedido.find(x => x.id === id && x.forma === forma);
    if (r) r.n++; else pedido.push({ id, forma, n: 1 });
    guardar();
    avisar(`Sumaste ${porId[id].nombre}`);
    const c = $('.tope__pedido'); if (!quieto.matches) c.animate([{ transform: 'none' }, { transform: 'scale(1.16) rotate(-3deg)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
  }
  let apagar;
  function avisar(t) { aviso.textContent = t; aviso.setAttribute('data-ver', ''); clearTimeout(apagar); apagar = setTimeout(() => aviso.removeAttribute('data-ver'), 1900); }

  function pintarPedido() {
    const hay = pedido.length > 0;
    $('[data-vacio]').hidden = hay; $('[data-lleno]').hidden = !hay;
    $('[data-renglones]').innerHTML = pedido.map((r, i) => {
      const b = porId[r.id];
      return `<li class="renglon" data-r="${i}">
        <div><h3>${b.nombre}</h3><span class="renglon__precio">${precioDe(b, r.forma) == null ? 'Precio a confirmar' : plata(precioDe(b, r.forma) * r.n)}</span></div>
        <div class="cantidad"><button type="button" data-menos aria-label="${r.n === 1 ? 'Sacar' : 'Uno menos de'} ${b.nombre}">−</button><output>${r.n}</output><button type="button" data-otra aria-label="Uno más de ${b.nombre}">+</button></div>
        ${b.formas ? `<div class="formas" role="radiogroup" aria-label="Cómo querés ${b.nombre}">${b.formas.map(({ nombre: o }) => `<label><input type="radio" name="forma-${i}" value="${o}"${o === r.forma ? ' checked' : ''}><span>${o}</span></label>`).join('')}</div>` : ''}
      </li>`;
    }).join('');
    const sinPrecio = pedido.some(r => precioDe(porId[r.id], r.forma) == null);
    $('[data-total]').textContent = sinPrecio ? 'A confirmar' : plata(pedido.reduce((s, r) => s + precioDe(porId[r.id], r.forma) * r.n, 0));
    prepararLink();
  }
  $('[data-renglones]').addEventListener('click', e => {
    const li = e.target.closest('[data-r]'), menos = e.target.closest('[data-menos]'), otra = e.target.closest('[data-otra]'); if (!li || !(menos || otra)) return;
    const i = +li.dataset.r, r = pedido[i]; r.n += otra ? 1 : -1; if (r.n < 1) pedido.splice(i, 1);
    guardar();
    const sig = $(`[data-r="${Math.min(i, pedido.length - 1)}"] ${otra ? '[data-otra]' : '[data-menos]'}`); (sig || $('[data-ir-carta]')).focus();
  });
  $('[data-renglones]').addEventListener('change', e => {
    const li = e.target.closest('[data-r]'); if (!li) return; const i = +li.dataset.r, r = pedido[i], forma = e.target.value;
    const igual = pedido.findIndex((x, k) => k !== i && x.id === r.id && x.forma === forma);
    if (igual > -1) { pedido[igual].n += r.n; pedido.splice(i, 1); } else r.forma = forma;
    guardar();
    const k = pedido.findIndex(x => x.id === r.id && x.forma === forma); const foco = $(`[data-r="${k}"] input:checked`); if (foco) foco.focus();
  });

  function abrirPedido() { if (!dialogo.open) { dialogo.showModal(); if (innerWidth === document.documentElement.clientWidth) document.documentElement.style.overflow = 'hidden'; $('#t-pedido').focus({ preventScroll: true }); dialogo.scrollTop = 0; } }
  const cerrarPedido = () => dialogo.close();
  dialogo.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  dialogo.addEventListener('click', e => { if (e.target === dialogo) cerrarPedido(); });
  $('[data-cerrar]').addEventListener('click', cerrarPedido);
  $('[data-ir-carta]').addEventListener('click', () => { cerrarPedido(); $('#carta').scrollIntoView(); });

  const campoDir = $('[data-campo-direccion]');
  form.addEventListener('change', e => { if (e.target.name === 'entrega') { campoDir.hidden = form.elements.entrega.value !== 'envio'; marcar('direccion', false); } prepararLink(); });
  form.addEventListener('input', e => { if (e.target.name === 'nombre' || e.target.name === 'direccion') marcar(e.target.name, false); prepararLink(); });
  function marcar(n, mal) { const c = form.elements[n], er = $('#e-' + n); er.hidden = !mal; if (mal) { c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', er.id); } else { c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); } }

  function armarMensaje() {
    const d = form.elements, envio = d.entrega.value === 'envio';
    const l = [`¡Hola ${N.nombre}! Quiero hacer este pedido:`, ''];
    pedido.forEach(r => l.push(`• ${r.n} x ${porId[r.id].nombre}${r.forma ? ` (${r.forma.toLowerCase()})` : ''}${precioDe(porId[r.id], r.forma) == null ? '' : ' ' + plata(precioDe(porId[r.id], r.forma) * r.n)}`));
    l.push('', `Nombre: ${d.nombre.value.trim()}`, envio ? `Envío a: ${d.direccion.value.trim()}` : 'Lo paso a buscar');
    if (d.nota.value.trim()) l.push(`Aclaraciones: ${d.nota.value.trim()}`);
    const sinPrecio = pedido.some(r => precioDe(porId[r.id], r.forma) == null);
    l.push('', sinPrecio ? '¿Me pasan el total y cuánto demora?' : `Total según la web: ${$('[data-total]').textContent}. ¿Me lo confirman y me dicen cuánto demora?`);
    return l.join('\n');
  }
  // El botón es un link común con el pedido ya escrito: así abre la app directo, también desde Instagram.
  function faltan() { const d = form.elements; return { nombre: !d.nombre.value.trim(), direccion: d.entrega.value === 'envio' && !d.direccion.value.trim() }; }
  function prepararLink() {
    const f = faltan(), listo = pedido.length > 0 && !f.nombre && !f.direccion;
    $('[data-mandar]').href = listo ? chat(armarMensaje()) : '#pedido';
  }
  $('[data-mandar]').addEventListener('click', e => {
    const f = faltan(); marcar('nombre', f.nombre); marcar('direccion', f.direccion); prepararLink();
    if (pedido.length && !f.nombre && !f.direccion) return;
    e.preventDefault(); if (pedido.length) form.elements[f.nombre ? 'nombre' : 'direccion'].focus();
  });
  form.addEventListener('submit', e => e.preventDefault());
  // "Ir" en el teclado del celular: lo cierra y deja el botón a la vista
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.campo input')) { e.preventDefault(); e.target.blur(); } });

  /* ---------- Barra ---------- */
  const tope = $('.tope'); let ultimo = scrollY;
  const marcarTope = () => {
    const y = scrollY; tope.toggleAttribute('data-abajo', y > 24);
    // en el celular el logo se corre al bajar, así no tapa la carta, y vuelve al subir
    if (Math.abs(y - ultimo) > 6) { tope.toggleAttribute('data-bajando', y > ultimo && y > med.alto * .9); ultimo = y; }
  };
  addEventListener('scroll', marcarTope, { passive: true }); marcarTope();

  /* ---------- Entradas ---------- */
  if ('IntersectionObserver' in window && !quieto.matches) {
    const entrar = (el, margen, alEntrar) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.setAttribute('data-espera', '');
      const o = new IntersectionObserver(([x]) => {
        if (!x.isIntersecting) return;
        o.disconnect(); el.removeAttribute('data-espera');
        if (alEntrar) alEntrar(el);
      }, { rootMargin: `0px 0px -${margen}% 0px` });
      o.observe(el);
    };
    $$('.desliza').forEach(t => entrar(t, 18));
    // el cartel se clava y rebota apenas, el pasacalle se hamaca y la moto llega
    const donde = $('.donde__escena');
    if (donde) entrar(donde, 34, () => {
      $$('.poste,.chinche', donde).forEach((x, k) => x.animate([
        { transform: 'translateY(-70vh) rotate(-8deg)', opacity: 1, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: 'none', offset: .5, easing: 'ease-out' },
        { transform: 'scale(1.06,.9)', offset: .64, easing: 'ease-in-out' },
        { transform: 'none' }
      ], { duration: 640, delay: 90 + k * 110, fill: 'backwards' }));
      $$('.pasacalle', donde).forEach(x => x.animate([{ transform: 'rotate(-3deg) scaleY(.82)' }, { transform: 'rotate(1.8deg) scaleY(1.04)', offset: .35 }, { transform: 'rotate(-.9deg)', offset: .68 }, { transform: 'none' }], { duration: 1100, easing: 'ease-in-out' }));
      $$('.donde__moto', donde).forEach(x => x.animate([{ transform: 'translateX(-105vw)' }, { transform: 'translateX(8px) rotate(2deg)', offset: .82 }, { transform: 'none' }], { duration: 1050, delay: 200, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' }));
      $$('.donde__bolsa', donde).forEach(x => x.animate([{ transform: 'translateY(-60vh) rotate(-16deg)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', offset: .55, easing: 'ease-out' }, { transform: 'translateY(4px) scale(1.1,.86)', offset: .7 }, { transform: 'none' }], { duration: 680, delay: 320, fill: 'backwards' }));
    });
  }

  /* ---------- Arranque ---------- */
  mostrar(0); guardar(); medir();
  if (!quieto.matches && scrollY < 40) {
    const img = burger.firstElementChild, listo = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
    const letras = document.fonts ? document.fonts.ready : 0, limite = ms => new Promise(r => setTimeout(r, ms));
    const sigue = () => burger.lastElementChild === img; // si ya tocaron otra, manda la que eligieron
    for (const x of [burger, sombra, palabra, adelante, atras]) x.style.visibility = 'hidden';
    // la palabra entra apenas está la letra; la hamburguesa cae cuando ya bajó la foto
    Promise.race([letras, limite(1200)]).then(() => {
      palabra.style.visibility = '';
      if (!sigue()) return;
      $$('.palabra__renglon', palabra).forEach((r, k) => r.animate([{ transform: `translateX(${k % 2 ? 110 : -110}%)` }, { transform: 'none' }], { duration: 720, easing: 'cubic-bezier(.16,.9,.24,1)', fill: 'backwards' }));
    });
    Promise.race([Promise.all([listo, letras]), limite(2500)]).then(() => {
      for (const x of [burger, sombra, adelante, atras]) x.style.visibility = '';
      if (sigue()) { caer(img, 120); saltar(); }
    });
  }
  // las otras protagonistas se bajan después, sin frenar la primera carga
  addEventListener('load', () => setTimeout(() => N.protagonistas.slice(1).forEach(q => { const i = new Image(); i.sizes = '(min-width: 900px) 46vw, 60vw'; i.srcset = `fotos/${porId[q.id].foto.archivo}-680.webp 680w, fotos/${porId[q.id].foto.archivo}-1180.webp 1180w`; }), 600));
  addEventListener('load', medir);
})();
