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
  // de entrada va marcado el tamaño que se ve en la foto. Los ingredientes se ven al tocarla.
  const tamanos = (b, nombre, elegida) => b.formas ? `<div class="tamanos" role="radiogroup" aria-label="Tamaño de ${b.nombre}">${b.formas.map(x => `<label><input type="radio" name="${nombre}" value="${x.nombre}"${x.nombre === elegida ? ' checked' : ''}><span>${x.nombre}${x.precio == null ? '' : `<b>${plata(x.precio)}</b>`}</span></label>`).join('')}</div>` : '';
  const inicial = b => b.formas ? (b.foto_es || b.formas[0].nombre) : '';
  const lista = $('[data-lista]');
  if (N.carta.length < 4) lista.setAttribute('data-pocas', N.carta.length);
  lista.innerHTML = N.carta.map(b => `
    <li class="item" data-item="${b.id}" data-forma="${inicial(b)}">
      ${b.imagen ? `<div class="item__foto${b.entera ? ' item__foto--entera' : ''}"><img src="fotos/${b.imagen}.webp" alt="Foto de ${b.nombre}" width="440" height="440" loading="lazy" decoding="async"></div>` : '<div class="item__foto item__foto--falta"><span>Foto a confirmar</span></div>'}
      <div class="item__texto">
        <h3>${b.nombre}</h3>
        <button class="item__ver" type="button" data-ver="${b.id}" aria-label="Ver qué lleva ${b.nombre}"><span>Ver qué lleva</span></button>
        ${tamanos(b, `tam-${b.id}`, inicial(b)) || (b.viene ? `<p class="item__viene">${b.viene}</p>` : '')}
        <div class="item__pie"><span class="item__precio">${b.formas ? 'Precio a confirmar' : textoPrecio(b)}</span><button class="mas" type="button" data-sumar="${b.id}" aria-label="Sumar ${b.nombre} al pedido">${cruz}<span data-n></span></button></div>
      </div>
    </li>`).join('');
  lista.addEventListener('change', e => { const c = e.target.closest('[data-item]'); c.dataset.forma = e.target.value; aplastar(c.dataset.item); });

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
    const s = e.target.closest('[data-sumar]'); if (s) { const c = s.closest('[data-item]'); sumar(s.dataset.sumar, c ? c.dataset.forma : undefined); aplastar(s.dataset.sumar); return; }
    const v = e.target.closest('[data-ver]'); if (v) { avanzar('ver', v.dataset.ver); return; }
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
  try { pedido = (JSON.parse(localStorage.getItem(CLAVE)) || []).filter(r => porId[r.id] && (porId[r.id].formas ? !!formaDe(porId[r.id], r.forma) : !r.forma) && r.n > 0).map(r => ({ ...r, sin: (Array.isArray(r.sin) ? r.sin : []).filter(x => (porId[r.id].sacar || []).includes(x)) })); } catch (_) { pedido = []; }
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
  // si una palabra larga no entra, el nombre se achica hasta que entre
  const ajustar = l => l.forEach(x => { x.style.fontSize = ''; for (let k = 0, t = parseFloat(getComputedStyle(x).fontSize); k < 12 && x.scrollWidth > x.clientWidth + 1; k++) x.style.fontSize = `${t *= .94}px`; });
  const ajustarTodo = () => { ajustar($$('.item h3')); if (dialogo.open) ajustar($$('#t-pedido,.renglon h3', dialogo)); };
  if (document.fonts) document.fonts.ready.then(ajustarTodo);
  addEventListener('resize', ajustarTodo);
  const clave = r => [r.id, r.forma, ...r.sin].join('|');
  function sumar(id, forma = inicial(porId[id]), sin = []) {
    const nuevo = { id, forma, n: 1, sin }, r = pedido.find(x => clave(x) === clave(nuevo));
    if (r) r.n++; else pedido.push(nuevo);
    guardar();
    avisar(`Sumaste ${porId[id].nombre}${forma ? ` ${forma.toLowerCase()}` : ''}`);
    const c = $('.tope__pedido'); if (!quieto.matches) c.animate([{ transform: 'none' }, { transform: 'scale(1.16) rotate(-3deg)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
  }
  // dos renglones que quedaron iguales se juntan
  function juntarIguales(r) { const k = pedido.findIndex(x => x !== r && clave(x) === clave(r)); if (k < 0) return r; const q = pedido[k]; q.n += r.n; pedido.splice(pedido.indexOf(r), 1); return q; }
  let apagar;
  function avisar(t) { aviso.textContent = t; aviso.setAttribute('data-ver', ''); clearTimeout(apagar); apagar = setTimeout(() => aviso.removeAttribute('data-ver'), 1900); }

  const menos = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
  const mas = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14M8 2V14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
  let vistos = null, abierto = null;
  const pared = id => { const q = N.protagonistas.find(x => x.id === id) || N.masPedidas.find(x => x.id === id); return (q && (q.pared || q.fondo)) || (N.carta.findIndex(b => b.id === id) % 2 ? 'var(--k-p2)' : 'var(--k-p1)'); };
  // si el nombre ya lo dice, no se repite
  const vieneEs = b => b.viene && b.viene !== 'Única' && !b.nombre.toLowerCase().includes(b.viene.toLowerCase()) ? `Viene ${b.viene.toLowerCase()}` : '';
  const mini = b => b.imagen ? `<img src="fotos/${b.imagen}.webp" alt="" width="440" height="440"${b.entera ? ' class="entera"' : ''}>` : '<small class="sin-foto">Foto a confirmar</small>';
  const quitables = (b, nombre, sin) => b.sacar.map(x => `<label><input type="checkbox" name="${nombre}" value="${x}"${sin.includes(x) ? ' checked' : ''}><span>${x}</span></label>`).join('');
  const juntar = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ni ${l[l.length - 1]}`;
  function pintarPedido() {
    const hay = pedido.length > 0;
    $('[data-vacio]').hidden = hay; $$('[data-lleno]').forEach(x => { x.hidden = !hay; });
    const nuevos = vistos && pedido.filter(r => !vistos.some(v => v.split('|')[0] === r.id)).map(clave);
    $('[data-renglones]').innerHTML = pedido.map((r, i) => {
      const b = porId[r.id], valor = precioDe(b, r.forma);
      return `<li class="renglon" data-r="${i}" style="--pared:${pared(r.id)}"${nuevos && nuevos.includes(clave(r)) ? ' data-entra' : ''}>
        <div class="renglon__foto">${mini(b)}</div>
        <div class="renglon__datos">
          <h3>${b.nombre}</h3>
          ${b.formas ? `<div class="formas" role="radiogroup" aria-label="Tamaño de ${b.nombre}">${b.formas.map(({ nombre: o }) => `<label><input type="radio" name="forma-${i}" value="${o}"${o === r.forma ? ' checked' : ''}><span>${o}</span></label>`).join('')}</div>` : (vieneEs(b) ? `<p class="renglon__viene">${vieneEs(b)}</p>` : '')}
          <div class="renglon__fila">
            <span class="renglon__precio"${valor == null ? ' data-falta' : ''}>${valor == null ? 'Precio a confirmar' : plata(valor * r.n)}</span>
            <div class="cantidad"><button type="button" data-menos aria-label="${r.n === 1 ? 'Sacar' : 'Uno menos de'} ${b.nombre}">${menos}</button><output>${r.n}</output><button type="button" data-otra aria-label="Uno más de ${b.nombre}">${mas}</button></div>
          </div>
          ${b.sacar ? `<button class="sacar" type="button" data-sacar aria-expanded="${abierto === r}">${r.sin.length ? `Sin ${juntar(r.sin)}` : 'Sacarle algo'}</button>` : ''}
          ${b.sacar && abierto === r ? `<div class="fichas" role="group" aria-label="Sacarle a ${b.nombre}">${quitables(b, `sin-${i}`, r.sin)}</div>` : ''}
        </div>
      </li>`;
    }).join('');
    vistos = pedido.map(clave);
    if (dialogo.open) ajustar($$('.renglon h3', dialogo));
    // las que todavía no pidió, para sumarlas sin volver a la carta
    const orden = [...new Set([...N.masPedidas.map(q => q.id), ...N.carta.map(b => b.id)])].map(id => porId[id]);
    const otras = orden.filter(b => b && !pedido.some(r => r.id === b.id)).slice(0, 4);
    $('[data-otras]').hidden = !otras.length; $('[data-otras-titulo]').hidden = !hay;
    $('[data-otras-lista]').innerHTML = otras.map(b => {
      const f = inicial(b), valor = precioDe(b, f);
      return `<li><button class="otra" type="button" data-sumar="${b.id}" style="--pared:${pared(b.id)}"><span class="otra__foto">${mini(b)}</span><span><b>${b.nombre}</b><small>${[f || vieneEs(b), valor == null ? 'precio a confirmar' : plata(valor)].filter(Boolean).join(', ').replace(/^p/, 'P')}</small></span><i>${mas}</i></button></li>`;
    }).join('');
    const sinPrecio = pedido.some(r => precioDe(porId[r.id], r.forma) == null), total = $('[data-total]'), antes = total.textContent;
    total.textContent = sinPrecio ? 'A confirmar' : plata(pedido.reduce((s, r) => s + precioDe(porId[r.id], r.forma) * r.n, 0));
    if (antes && antes !== total.textContent) { total.removeAttribute('data-salta'); void total.offsetWidth; total.setAttribute('data-salta', ''); }
    if (!hay && form.dataset.paso === '2') irPaso(1);
    $('[data-sin-envio]').dataset.sinPrecio = sinPrecio ? '1' : '';
    $('[data-resumen]').textContent = pedido.map(r => `${r.n}\u00a0${porId[r.id].nombre}${r.forma ? ` ${r.forma.toLowerCase()}` : ''}`).join(', ');
    pintarBilletes(); acomodar(); total.toggleAttribute('data-falta', sinPrecio); prepararLink();
  }
  $('[data-renglones]').addEventListener('click', e => {
    const saca = e.target.closest('[data-sacar]');
    if (saca) { const i = saca.closest('[data-r]').dataset.r; abierto = abierto === pedido[i] ? null : pedido[i]; pintarPedido(); $(`[data-r="${i}"] [data-sacar]`).focus({ preventScroll: true }); return; }
    const li = e.target.closest('[data-r]'), menos = e.target.closest('[data-menos]'), otra = e.target.closest('[data-otra]'); if (!li || !(menos || otra)) return;
    const i = +li.dataset.r, r = pedido[i]; r.n += otra ? 1 : -1; if (r.n < 1) pedido.splice(i, 1);
    guardar();
    const sig = $(`[data-r="${Math.min(i, pedido.length - 1)}"] ${otra ? '[data-otra]' : '[data-menos]'}`); (sig || $('#t-pedido')).focus({ preventScroll: !sig });
  });
  $('[data-renglones]').addEventListener('change', e => {
    const li = e.target.closest('[data-r]'); if (!li) return; const valor = e.target.value, saco = e.target.type === 'checkbox', estaba = abierto;
    let r = pedido[+li.dataset.r];
    if (saco) r.sin = porId[r.id].sacar.filter(x => x === valor ? e.target.checked : r.sin.includes(x)); else r.forma = valor;
    const q = juntarIguales(r); if (estaba === r) abierto = q;
    guardar();
    const foco = $(`[data-r="${pedido.indexOf(q)}"] [value="${valor}"]`); if (foco) foco.focus({ preventScroll: true });
  });

  /* Una pantalla aparte: 'ver' muestra una hamburguesa, 1 es qué pide y 2 cómo lo quiere. El "atrás" del celular también vuelve. */
  function mostrarPaso(e) {
    if (!e || !e.paso || (e.paso === 'ver' && !porId[e.id])) { if (dialogo.open) dialogo.close(); return; }
    if (e.paso === 'ver') pintarVista(e.id);
    irPaso(e.paso, e.id);
    if (!dialogo.open) { dialogo.showModal(); document.documentElement.style.overflow = 'hidden'; }
    ajustar($$('#t-pedido,.renglon h3', dialogo));
    dialogo.scrollTop = $('[data-cuerpo]').scrollTop = 0; $('#t-pedido').focus({ preventScroll: true });
  }
  const enHistorial = () => (history.state && history.state.paso ? history.state : null);
  function avanzar(paso, id) { try { history.pushState({ paso, id }, ''); } catch (_) { /* sin historial, los botones andan igual */ } mostrarPaso({ paso, id }); }
  const retroceder = () => { if (enHistorial()) history.back(); else mostrarPaso(form.dataset.paso === '2' ? { paso: 1 } : null); };
  const abrirPedido = () => { if (!dialogo.open) avanzar(1); };
  if (enHistorial()) history.replaceState(null, '');
  addEventListener('popstate', () => mostrarPaso(enHistorial()));
  dialogo.addEventListener('cancel', e => { e.preventDefault(); retroceder(); });
  dialogo.addEventListener('close', () => { if (dialogo.open) return; document.documentElement.style.overflow = ''; const h = enHistorial(); if (h) history.go(h.paso === 2 ? -2 : -1); });
  $('[data-atras]').addEventListener('click', retroceder);

  /* Al tocar una hamburguesa: la foto grande, qué lleva y qué sacarle */
  const NIVEL = { Simple: 1, Doble: 2, Triple: 3 };
  let vista = null;
  function pintarVista(id) {
    const b = porId[id], item = $(`[data-item="${id}"]`), forma = (item && item.dataset.forma) || inicial(b);
    vista = { id, forma, sin: [] };
    const grande = b.foto && (N.protagonistas.some(q => q.id === id) || N.masPedidas.some(q => q.id === id && !q.foto)); // las demás tienen solo la foto de la carta
    const foto = grande ? `<img src="fotos/${b.foto.archivo}-680.webp" alt="Foto de ${b.nombre}" width="${b.foto.w}" height="${b.foto.h}">` : mini(b);
    $('[data-hamburguesa]').innerHTML = `
      <div class="ver__foto${grande || b.imagen ? '' : ' ver__foto--falta'}" style="--pared:${pared(id)}">${foto}${b.formas ? `<p class="ver__aviso" data-aviso-foto>La de la foto es ${inicial(b).toLowerCase()}</p>` : ''}</div>
      <div class="ver__datos">
        ${b.formas ? tamanos(b, 'ver-tam', forma) : (vieneEs(b) ? `<p class="ver__viene">${vieneEs(b)}</p>` : '')}
        ${b.capas ? `<h3>Qué lleva</h3><ul class="capas">${b.capas.map(([tipo, que, desde], i) => `<li class="capa capa--${tipo}" style="--i:${i}"${desde ? ` data-desde="${desde}"` : ''}${que ? '' : ' aria-hidden="true"'}>${CAPAS[tipo]}<span>${que}</span></li>`).join('')}</ul>` : ''}
        ${b.nota || !b.capas ? `<p class="ver__nota">${b.nota || b.texto}</p>` : ''}
        ${b.sacar ? `<h3>Sacarle algo</h3><div class="fichas" role="group" aria-label="Sacarle a ${b.nombre}">${quitables(b, 'ver-sin', [])}</div>` : ''}
      </div>`;
    acomodarVista();
  }
  function acomodarVista() {
    const b = porId[vista.id], valor = precioDe(b, vista.forma), nivel = NIVEL[vista.forma] || 3, av = $('[data-aviso-foto]');
    $$('.capa[data-desde]', $('[data-hamburguesa]')).forEach(c => { const no = +c.dataset.desde > nivel; c.toggleAttribute('data-fuera', no); c.setAttribute('aria-hidden', no); });
    if (av) av.toggleAttribute('data-ver', vista.forma !== inicial(b));
    const p = $('[data-precio-ver]'); p.textContent = valor == null ? 'A confirmar' : plata(valor); p.toggleAttribute('data-falta', valor == null);
  }
  $('[data-hamburguesa]').addEventListener('change', e => {
    if (e.target.name === 'ver-tam') {
      vista.forma = e.target.value; acomodarVista();
      const r = $(`[data-item="${vista.id}"] input[value="${vista.forma}"]`); if (r) { r.checked = true; r.closest('[data-item]').dataset.forma = vista.forma; }
    } else vista.sin = $$('[name=ver-sin]', form).filter(x => x.checked).map(x => x.value);
  });
  $('[data-sumar-ver]').addEventListener('click', () => { const { id, forma, sin } = vista; retroceder(); sumar(id, forma, sin); aplastar(id); });

  // al sumar desde el pedido, el botón desaparece de la lista: el foco vuelve al título
  $('[data-otras-lista]').addEventListener('click', e => { if (e.target.closest('[data-sumar]')) setTimeout(() => $('#t-pedido').focus({ preventScroll: true })); });

  /* primero qué pide, después cómo lo quiere */
  function irPaso(n, id) { form.dataset.paso = n; $('#t-pedido').textContent = n === 'ver' ? porId[id].nombre : n === 2 ? 'Último paso' : 'Tu pedido'; }
  $('[data-seguir]').addEventListener('click', () => avanzar(2));
  $('[data-volver]').addEventListener('click', retroceder);

  const pastilla = (nombre, valor, texto, marcada) => `<label><input type="radio" name="${nombre}" value="${valor}"${marcada ? ' checked' : ''}><span>${texto}</span></label>`;
  const E = N.entrega, maneras = [E.envio && 'envio', E.retiro && 'retiro'].filter(Boolean);
  $('[data-maneras]').innerHTML = maneras.length > 1 ? $('[data-maneras]').innerHTML : `<input type="hidden" name="entrega" value="${maneras[0]}">`;
  $('[data-maneras]').toggleAttribute('data-una', maneras.length < 2);
  $('[data-retiro]').textContent = E.retiro;
  if (N.zonas) $('[data-zonas]').innerHTML = N.zonas.map(z => pastilla('zona', z, z)).join(''); else { $('[data-zonas]').remove(); form.elements.direccion.placeholder = 'Calle, número y barrio'; }
  const sumaTotal = () => pedido.some(r => precioDe(porId[r.id], r.forma) == null) ? null : pedido.reduce((s, r) => s + precioDe(porId[r.id], r.forma) * r.n, 0);
  // "justo" y los dos redondeos que siguen al total
  function pintarBilletes() {
    const t = sumaTotal(), antes = form.elements.billete ? form.elements.billete.value : '';
    const l = t == null ? [] : [...new Set([5000, 10000, 20000].map(b => (Math.floor(t / b) + 1) * b))].slice(0, 2).map(String);
    $('[data-billetes]').innerHTML = pastilla('billete', 'justo', 'Justo', antes === 'justo') + l.map(x => pastilla('billete', x, plata(+x), antes === x)).join('');
  }
  function acomodar() {
    const d = form.elements, elegido = [d.entrega.value, d.cuando.value, d.pago.value];
    $$('[data-si]').forEach(x => { x.hidden = !elegido.includes(x.dataset.si) || (x.dataset.si === 'efectivo' && sumaTotal() == null); });
    const s = $('[data-sin-envio]'), sinPrecio = s.dataset.sinPrecio === '1', envio = d.entrega.value === 'envio';
    s.hidden = !sinPrecio && !envio; s.textContent = sinPrecio ? 'El local te pasa los precios' : 'El envío lo confirma el local';
  }
  form.addEventListener('change', () => { acomodar(); prepararLink(); });
  form.addEventListener('input', prepararLink);

  function armarMensaje() {
    const d = form.elements, v = n => (d[n] ? d[n].value.trim() : ''), t = sumaTotal(), envio = v('entrega') === 'envio';
    const l = [`¡Hola ${N.nombre}! Quiero hacer este pedido:`, ''];
    pedido.forEach(r => l.push(`• ${r.n} x ${porId[r.id].nombre}${r.forma ? ` (${r.forma.toLowerCase()})` : ''}${r.sin.length ? `, sin ${juntar(r.sin)}` : ''}${precioDe(porId[r.id], r.forma) == null ? '' : ' ' + plata(precioDe(porId[r.id], r.forma) * r.n)}`));
    l.push('', t == null ? 'Total: a confirmar' : `Total${envio ? ' sin envío' : ''}: ${plata(t)}`, '');
    const donde = [v('direccion'), v('zona')].filter(Boolean).join(', ');
    l.push(envio ? `Entrega: envío a ${donde || 'domicilio, ahora les paso la dirección'}` : 'Entrega: lo paso a buscar');
    l.push(`Para: ${v('cuando') === 'hora' && v('hora') ? `las ${v('hora')}` : 'lo antes posible'}`);
    const con = v('billete');
    if (v('pago')) l.push(`Pago: ${v('pago')}${v('pago') === 'efectivo' && con ? (con === 'justo' ? ', justo' : `, con ${plata(+con)}`) : ''}`);
    if (v('nota')) l.push(`Aclaración: ${v('nota')}`);
    l.push('', envio ? `¿Me ${t == null ? 'pasan' : 'confirman'} el total con el envío y cuánto demora?` : t == null ? '¿Me pasan el total y cuándo lo puedo retirar?' : '¿Me confirman el total y cuándo lo puedo retirar?');
    return l.join('\n');
  }
  // El botón es un link común con el pedido ya escrito: así abre la app directo, también desde Instagram.
  function prepararLink() { $('[data-mandar]').href = pedido.length ? chat(armarMensaje()) : '#pedido'; }
  acomodar();
  form.addEventListener('submit', e => e.preventDefault());
  // "Ir" en el teclado del celular: lo cierra y deja el botón a la vista
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.caja')) { e.preventDefault(); e.target.blur(); } });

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
