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
    return `<div class="palabra__bloque palabra__bloque--una" style="color:${q.tinta}">${r([q.palabra])}</div><div class="palabra__bloque palabra__bloque--dos" style="color:${q.tinta}">${r(q.renglones)}</div>`;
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
  const B = 'stroke="#451407" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const dibujo = (alto, d, ancho = 120) => `<svg viewBox="0 0 ${ancho} ${alto}" aria-hidden="true"><g ${B}>${d}</g></svg>`;
  const CAPAS = {
    pan: dibujo(40, '<path fill="#eda245" d="M5 34C5 12 32 3 60 3S115 12 115 34Q115 38 110 38H10Q5 38 5 34Z"/><path fill="none" stroke="#ffd68f" d="M24 18Q36 10 52 9.500"/>'),
    base: dibujo(26, '<path fill="#eda245" d="M7 3H113Q116 3 115 9C113 19 106 23 96 23H24C14 23 7 19 5 9Q4 3 7 3Z"/>'),
    carne: dibujo(25, '<path fill="#7b3a18" d="M10 4Q18 1 30 3T58 3T88 3T110 4Q117 7 116 13T108 22Q96 24 84 22T58 23T30 22T11 22Q4 19 4 13T10 4Z"/><path fill="none" stroke="#a85a2b" stroke-width="3" d="M22 10H30M48 14H60M80 9H90"/>'),
    smash: dibujo(22, '<path fill="#5f2a10" d="M3 9L12 4L26 6L40 3L58 6L76 3L92 6L108 3L117 9L112 13L117 17L102 16L96 20L82 17L66 20L50 17L36 20L22 17L8 19L11 14Z"/><path fill="none" stroke="#a85a2b" stroke-width="3" d="M28 11H38M64 11H76"/>'),
    cheddar: dibujo(27, '<path fill="#ffb414" d="M4 5Q60 1 116 5L108 11C102 13 102 23 96 23S91 13 84 13S72 18 66 18S58 12 50 12S42 25 35 25S29 13 22 12Q12 12 4 5Z"/>'),
    cebolla: dibujo(20, '<g fill="#fbeff5"><ellipse cx="28" cy="10" rx="21" ry="6.500"/><ellipse cx="62" cy="11" rx="21" ry="6.500"/><ellipse cx="94" cy="10" rx="20" ry="6.500"/></g><g fill="none" stroke="#b3578a" stroke-width="2.500"><ellipse cx="28" cy="10" rx="12" ry="2.500"/><ellipse cx="62" cy="11" rx="12" ry="2.500"/><ellipse cx="94" cy="10" rx="11" ry="2.500"/></g>'),
    grillada: dibujo(20, '<path fill="none" stroke-width="8.500" d="M10 8Q22 17 36 9T62 9T88 10T111 8M22 14Q40 5 54 14T98 13"/><path fill="none" stroke="#e3a044" stroke-width="4" d="M10 8Q22 17 36 9T62 9T88 10T111 8M22 14Q40 5 54 14T98 13"/>'),
    pepinos: dibujo(20, '<g fill="#7fae37"><ellipse cx="94" cy="10" rx="17" ry="7"/><ellipse cx="26" cy="10" rx="17" ry="7"/><ellipse cx="60" cy="11" rx="18" ry="7"/></g><g fill="none" stroke="#dcea9a" stroke-width="2.500"><path d="M17 9H34M51 10H69M86 9H102"/></g>'),
    lechuga: dibujo(22, '<path fill="#84bb3c" d="M4 7Q32 1 60 3T116 7C118 13 108 12 105 17S95 13 90 18S78 13 72 19S60 13 53 19S42 13 36 18S24 13 18 17S2 14 4 7Z"/><path fill="none" stroke="#d5ea98" stroke-width="2.500" d="M22 8Q40 6 56 8M74 8Q86 8 98 9"/>'),
    salsa: dibujo(20, '<path fill="#f7b98a" d="M8 6Q60 1 112 6C117 9 108 14 102 12S92 18 86 17S76 11 68 12S58 18 50 17S40 11 32 12S22 17 16 14S3 10 8 6Z"/>'),
    tres: dibujo(20, '<path fill="#ffc53a" d="M74 5Q100 2 113 6C117 11 106 13 102 12S92 18 87 17S76 13 72 12Z"/><path fill="#fffaf0" d="M7 6Q22 2 46 5L44 12C38 12 34 18 28 17S18 11 13 13S3 10 7 6Z"/><path fill="#d7301c" d="M40 5Q60 2 79 5C82 11 74 12 70 12S62 18 56 17S46 13 42 12S37 7 40 5Z"/>'),
    papas: dibujo(62, '<g fill="#ffc53a"><path d="M14 6L21 4L26 34H17Z"/><path d="M40 4L47 7L43 34H34Z"/><path d="M26 2H34V34H25Z"/><path d="M6 14L12 12L20 36H12Z"/><path d="M49 12L55 15L48 36H40Z"/></g><path fill="#d7301c" d="M6 27Q30 38 54 27L49 56Q48 60 44 60H16Q12 60 11 56Z"/><path fill="none" stroke="#fff3d6" d="M22 46H38"/>', 60)
  };
  const color = Object.fromEntries(N.protagonistas.map(q => [q.id, q]));
  const lista = $('[data-lista]');
  // de entrada va marcada la doble, que es la de la foto
  lista.innerHTML = N.carta.map(b => {
    const q = color[b.id], f = b.formas && b.formas[b.formas.length - 1].nombre;
    return `<li class="cartel" data-item="${b.id}"${f ? ` data-forma="${f}"` : ''} style="--pared:${q.pared};--tinta:${q.tinta}">
      <div class="cartel__cara">
        <h3 style="--em:${q.palabra[1]}">${b.nombre}</h3>
        <div class="cartel__foto"><img src="fotos/${b.foto.archivo}-680.webp" srcset="fotos/${b.foto.archivo}-680.webp 680w, fotos/${b.foto.archivo}-1180.webp 1180w" sizes="(min-width: 980px) 30vw, 92vw" alt="${b.texto}" width="${b.foto.w}" height="${b.foto.h}" loading="lazy" decoding="async"></div>
        ${f ? '<p class="cartel__aviso">La de la foto es doble</p>' : ''}
      </div>
      <div class="cartel__datos">
        <ul class="capas" aria-label="Qué lleva">${b.capas.map(([tipo, que, solo], i) => `<li class="capa capa--${tipo}" style="--i:${i}"${solo ? ` data-solo="${solo}"` : ''}${que ? '' : ' aria-hidden="true"'}>${CAPAS[tipo]}<span>${que}</span></li>`).join('')}</ul>
        <div class="cartel__compra">
          ${f ? `<div class="tamanos" role="radiogroup" aria-label="Tamaño de ${b.nombre}">${b.formas.map(x => `<label><input type="radio" name="tam-${b.id}" value="${x.nombre}"${x.nombre === f ? ' checked' : ''}><span>${x.nombre}<b>${x.precio == null ? 'A confirmar' : plata(x.precio)}</b></span></label>`).join('')}</div>`
            : `<p class="cartel__unico">Viene doble<b>${textoPrecio(b)}</b></p>`}
          <button class="mas" type="button" data-sumar="${b.id}" aria-label="Sumar ${b.nombre} al pedido">${cruz}Sumar al pedido<span data-n></span></button>
        </div>
      </div>
    </li>`;
  }).join('');
  const marcarForma = c => $$('[data-solo]', c).forEach(x => x.setAttribute('aria-hidden', x.dataset.solo !== c.dataset.forma));
  lista.addEventListener('change', e => { const c = e.target.closest('.cartel'); c.dataset.forma = e.target.value; marcarForma(c); aplastar(c.dataset.item); });

  /* ---------- Las más pedidas ---------- */
  $('[data-pedidas]').innerHTML = N.masPedidas.map(q => {
    const b = porId[q.id], corte = !q.foto;
    const img = corte ? `<img src="fotos/${b.foto.archivo}-680.webp" srcset="fotos/${b.foto.archivo}-680.webp 680w, fotos/${b.foto.archivo}-1180.webp 1180w" sizes="(min-width: 900px) 52vw, 110vw" alt="${b.nombre}" width="${b.foto.w}" height="${b.foto.h}" loading="lazy" decoding="async">`
      : `<img src="fotos/${q.foto}.webp" alt="${q.alt}" width="${q.w}" height="${q.h}" loading="lazy" decoding="async">`;
    return `<article class="pedida${corte ? ' pedida--corte' : ''}" style="${q.fondo ? `--pf:${q.fondo};` : ''}${q.tinta ? `--pt:${q.tinta};` : ''}">
      ${img}
      <div class="pedida__texto">
        <h3 class="pedida__nombre" aria-label="${b.nombre}">${q.titulo.map(([x, em]) => `<span style="--em:${em}">${x}</span>`).join('')}</h3>
        <p>${q.frase}</p>
      </div>
      <button class="boton boton--claro" type="button" data-sumar="${b.id}">${cruz}Sumar al pedido</button>
    </article>`;
  }).join('');

  document.addEventListener('click', e => {
    const s = e.target.closest('[data-sumar]'); if (s) { const c = s.closest('.cartel'); sumar(s.dataset.sumar, c ? c.dataset.forma || '' : undefined); aplastar(s.dataset.sumar); return; }
    if (e.target.closest('[data-abrir-pedido]')) abrirPedido();
  });
  function aplastar(id) {
    const d = $(`[data-item="${id}"] .cartel__foto > *`); if (!d || quieto.matches) return;
    d.animate([{ transform: 'none' }, { transform: 'scale(1.1,.78)', offset: .3 }, { transform: 'scale(.95,1.08)', offset: .62 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
  }

  /* ---------- Dónde y contacto ---------- */
  // sin número confirmado, WhatsApp se abre igual con el texto listo y se elige a quién mandarlo
  const chat = texto => `https://wa.me/${N.whatsapp || ''}?text=${encodeURIComponent(texto)}`;
  $$('[data-whatsapp]').forEach(e => { e.href = chat(`¡Hola ${N.nombre}! Quería hacerles una consulta.`); });
  // si hay más de un local, se elige cuál mirar en el mapa
  $$('[data-lugar]').forEach(x => x.addEventListener('click', () => {
    const l = N.lugares[+x.dataset.lugar], plano = $('.donde__plano');
    $$('[data-lugar]').forEach(o => o.setAttribute('aria-pressed', o === x));
    plano.src = `fotos/${l.plano}.webp`; plano.alt = l.alt; $('[data-direccion]').textContent = l.direccion; $('[data-como-llegar]').href = l.comoLlegar;
    if (!quieto.matches) $('.donde__pin').animate([{ transform: 'translateY(-60vh)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', offset: .55, easing: 'ease-out' }, { transform: 'scale(1.12,.84)', offset: .7 }, { transform: 'none' }], { duration: 560 });
  }));

  /* ---------- Pedido ---------- */
  const CLAVE = `${N.id}-pedido`;
  let pedido = [];
  try { pedido = (JSON.parse(localStorage.getItem(CLAVE)) || []).filter(r => porId[r.id] && (porId[r.id].formas ? !!formaDe(porId[r.id], r.forma) : !r.forma) && r.n > 0).map(r => ({ ...r, sin: (Array.isArray(r.sin) ? r.sin : []).filter(x => porId[r.id].sacar.includes(x)) })); } catch (_) { pedido = []; }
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
    if (r) r.n++; else pedido.push({ id, forma, n: 1, sin: [] });
    guardar();
    avisar(`Sumaste ${porId[id].nombre}${forma ? ` ${forma.toLowerCase()}` : ''}`);
    const c = $('.tope__pedido'); if (!quieto.matches) c.animate([{ transform: 'none' }, { transform: 'scale(1.16) rotate(-3deg)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
  }
  let apagar;
  function avisar(t) { aviso.textContent = t; aviso.setAttribute('data-ver', ''); clearTimeout(apagar); apagar = setTimeout(() => aviso.removeAttribute('data-ver'), 1900); }

  const menos = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
  const mas = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14M8 2V14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
  let vistos = null, abierto = '';
  const juntar = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ni ${l[l.length - 1]}`;
  function pintarPedido() {
    const hay = pedido.length > 0;
    $('[data-vacio]').hidden = hay; $$('[data-lleno]').forEach(x => { x.hidden = !hay; });
    const clave = r => r.id + r.forma, nuevos = vistos && pedido.filter(r => !vistos.some(v => v.startsWith(r.id))).map(clave);
    $('[data-renglones]').innerHTML = pedido.map((r, i) => {
      const b = porId[r.id], valor = precioDe(b, r.forma);
      return `<li class="renglon" data-r="${i}" style="--pared:${color[r.id].pared}"${nuevos && nuevos.includes(clave(r)) ? ' data-entra' : ''}>
        <div class="renglon__foto"><img src="fotos/${b.foto.archivo}-680.webp" alt="" width="${b.foto.w}" height="${b.foto.h}"></div>
        <div class="renglon__datos">
          <h3>${b.nombre}</h3>
          ${b.formas ? `<div class="formas" role="radiogroup" aria-label="Tamaño de ${b.nombre}">${b.formas.map(({ nombre: o }) => `<label><input type="radio" name="forma-${i}" value="${o}"${o === r.forma ? ' checked' : ''}><span>${o}</span></label>`).join('')}</div>` : '<p class="renglon__viene">Viene doble</p>'}
          <div class="renglon__fila">
            <span class="renglon__precio">${valor == null ? 'A confirmar' : plata(valor * r.n)}</span>
            <div class="cantidad"><button type="button" data-menos aria-label="${r.n === 1 ? 'Sacar' : 'Uno menos de'} ${b.nombre}">${menos}</button><output>${r.n}</output><button type="button" data-otra aria-label="Uno más de ${b.nombre}">${mas}</button></div>
          </div>
          <button class="sacar" type="button" data-sacar aria-expanded="${abierto === clave(r)}">${r.sin.length ? `Sin ${juntar(r.sin)}` : 'Sacarle algo'}</button>
          ${abierto === clave(r) ? `<div class="fichas" role="group" aria-label="Sacarle a ${b.nombre}">${b.sacar.map(x => `<label><input type="checkbox" name="sin-${i}" value="${x}"${r.sin.includes(x) ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div>` : ''}
        </div>
      </li>`;
    }).join('');
    vistos = pedido.map(clave);
    // las que todavía no pidió, para sumarlas sin volver a la carta
    const otras = N.carta.filter(b => !pedido.some(r => r.id === b.id));
    $('[data-otras]').hidden = !otras.length; $('[data-otras-titulo]').hidden = !hay;
    $('[data-otras-lista]').innerHTML = otras.map(b => {
      const f = b.formas && b.formas[0], valor = f ? f.precio : b.precio;
      return `<li><button class="otra" type="button" data-sumar="${b.id}" style="--pared:${color[b.id].pared}"><span class="otra__foto"><img src="fotos/${b.foto.archivo}-mini.webp" alt="" width="75" height="75"></span><span><b>${b.nombre}</b><small>${f ? f.nombre : 'Viene doble'}, ${valor == null ? 'precio a confirmar' : plata(valor)}</small></span><i>${mas}</i></button></li>`;
    }).join('');
    const sinPrecio = pedido.some(r => precioDe(porId[r.id], r.forma) == null), total = $('[data-total]'), antes = total.textContent;
    total.textContent = sinPrecio ? 'A confirmar' : plata(pedido.reduce((s, r) => s + precioDe(porId[r.id], r.forma) * r.n, 0));
    if (antes && antes !== total.textContent) { total.removeAttribute('data-salta'); void total.offsetWidth; total.setAttribute('data-salta', ''); }
    if (!hay) irPaso(1);
    $('[data-resumen]').textContent = pedido.map(r => `${r.n}\u00a0${porId[r.id].nombre}${r.forma ? ` ${r.forma.toLowerCase()}` : ''}`).join(', ');
    pintarBilletes(); prepararLink();
  }
  $('[data-renglones]').addEventListener('click', e => {
    const saca = e.target.closest('[data-sacar]');
    if (saca) { const i = saca.closest('[data-r]').dataset.r, c = pedido[i].id + pedido[i].forma; abierto = abierto === c ? '' : c; pintarPedido(); $(`[data-r="${i}"] [data-sacar]`).focus({ preventScroll: true }); return; }
    const li = e.target.closest('[data-r]'), menos = e.target.closest('[data-menos]'), otra = e.target.closest('[data-otra]'); if (!li || !(menos || otra)) return;
    const i = +li.dataset.r, r = pedido[i]; r.n += otra ? 1 : -1; if (r.n < 1) pedido.splice(i, 1);
    guardar();
    const sig = $(`[data-r="${Math.min(i, pedido.length - 1)}"] ${otra ? '[data-otra]' : '[data-menos]'}`); (sig || $('#t-pedido')).focus({ preventScroll: !sig });
  });
  $('[data-renglones]').addEventListener('change', e => {
    const li = e.target.closest('[data-r]'); if (!li) return; const i = +li.dataset.r, r = pedido[i], forma = e.target.value;
    if (e.target.type === 'checkbox') { r.sin = porId[r.id].sacar.filter(x => x === forma ? e.target.checked : r.sin.includes(x)); guardar(); $(`[data-r="${i}"] [value="${forma}"]`).focus({ preventScroll: true }); return; }
    if (abierto === r.id + r.forma) abierto = r.id + forma;
    const igual = pedido.findIndex((x, k) => k !== i && x.id === r.id && x.forma === forma);
    if (igual > -1) { pedido[igual].n += r.n; pedido.splice(i, 1); } else r.forma = forma;
    guardar();
    const k = pedido.findIndex(x => x.id === r.id && x.forma === forma); const foco = $(`[data-r="${k}"] input:checked`); if (foco) foco.focus();
  });

  /* El pedido es una pantalla aparte: 1 qué pide, 2 cómo lo quiere. El "atrás" del celular también vuelve. */
  function verPaso(n) {
    if (!n) { if (dialogo.open) dialogo.close(); return; }
    irPaso(n);
    if (!dialogo.open) { dialogo.showModal(); document.documentElement.style.overflow = 'hidden'; }
    dialogo.scrollTop = $('[data-cuerpo]').scrollTop = 0; $('#t-pedido').focus({ preventScroll: true });
  }
  const pasoEnHistorial = () => (history.state && history.state.paso) || 0;
  function avanzar(n) { try { history.pushState({ paso: n }, ''); } catch (_) { /* sin historial, los botones andan igual */ } verPaso(n); }
  const retroceder = () => { if (pasoEnHistorial()) history.back(); else verPaso(+form.dataset.paso - 1); };
  const abrirPedido = () => { if (!dialogo.open) avanzar(1); };
  if (pasoEnHistorial()) history.replaceState(null, '');
  addEventListener('popstate', () => verPaso(pasoEnHistorial()));
  dialogo.addEventListener('cancel', e => { e.preventDefault(); retroceder(); });
  dialogo.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (pasoEnHistorial()) history.go(-pasoEnHistorial()); });
  $('[data-atras]').addEventListener('click', retroceder);
  // al sumar desde el pedido, el botón desaparece de la lista: el foco vuelve al título
  $('[data-otras-lista]').addEventListener('click', e => { if (e.target.closest('[data-sumar]')) setTimeout(() => $('#t-pedido').focus({ preventScroll: true })); });

  /* primero qué pide, después cómo lo quiere */
  function irPaso(n) { form.dataset.paso = n; $('#t-pedido').textContent = n === 2 ? 'Último paso' : 'Tu pedido'; }
  $('[data-seguir]').addEventListener('click', () => avanzar(2));
  $('[data-volver]').addEventListener('click', retroceder);

  const pastilla = (nombre, valor, texto, marcada) => `<label><input type="radio" name="${nombre}" value="${valor}"${marcada ? ' checked' : ''}><span>${texto}</span></label>`;
  $('[data-zonas]').innerHTML = N.zonas.map(z => pastilla('zona', z, z)).join('');
  const sumaTotal = () => pedido.some(r => precioDe(porId[r.id], r.forma) == null) ? null : pedido.reduce((s, r) => s + precioDe(porId[r.id], r.forma) * r.n, 0);
  // "justo" y los dos redondeos que siguen al total
  function pintarBilletes() {
    const t = sumaTotal(), antes = form.elements.billete ? form.elements.billete.value : '';
    const l = t == null ? [] : [...new Set([5000, 10000, 20000].map(b => (Math.floor(t / b) + 1) * b))].slice(0, 2).map(String);
    $('[data-billetes]').innerHTML = pastilla('billete', 'justo', 'Justo', antes === 'justo') + l.map(x => pastilla('billete', x, plata(+x), antes === x)).join('');
  }
  function acomodar() {
    const d = form.elements, elegido = [d.entrega.value, d.cuando.value, d.pago.value];
    $$('[data-si]').forEach(x => { x.hidden = !elegido.includes(x.dataset.si); });
    $('[data-sin-envio]').hidden = d.entrega.value !== 'envio';
  }
  form.addEventListener('change', () => { acomodar(); prepararLink(); });
  form.addEventListener('input', prepararLink);

  function armarMensaje() {
    const d = form.elements, v = n => d[n].value.trim(), t = sumaTotal(), envio = v('entrega') === 'envio';
    const l = [`¡Hola ${N.nombre}! Quiero hacer este pedido:`, ''];
    pedido.forEach(r => l.push(`• ${r.n} x ${porId[r.id].nombre}${r.forma ? ` (${r.forma.toLowerCase()})` : ''}${r.sin.length ? `, sin ${juntar(r.sin)}` : ''}${precioDe(porId[r.id], r.forma) == null ? '' : ' ' + plata(precioDe(porId[r.id], r.forma) * r.n)}`));
    l.push('', t == null ? 'Total: a confirmar' : `Total${envio ? ' sin envío' : ''}: ${plata(t)}`, '');
    const donde = [v('direccion'), v('zona')].filter(Boolean).join(', ');
    l.push(envio ? `Entrega: envío a ${donde || 'domicilio, ahora les paso la dirección'}` : 'Entrega: lo paso a buscar');
    l.push(`Para: ${v('cuando') === 'hora' && v('hora') ? `las ${v('hora')}` : 'lo antes posible'}`);
    const con = v('billete');
    if (v('pago')) l.push(`Pago: ${v('pago')}${v('pago') === 'efectivo' && con ? (con === 'justo' ? ', justo' : `, con ${plata(+con)}`) : ''}`);
    if (v('nota')) l.push(`Aclaración: ${v('nota')}`);
    l.push('', envio ? '¿Me confirman el total con el envío y cuánto demora?' : '¿Me confirman si puedo retirar, por dónde y cuándo está?');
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
    // cae el pin y rebota apenas
    const mapa = $('.donde__mapa'), pin = $('.donde__pin');
    if (pin) entrar(mapa, 30, () => pin.animate([
      { transform: 'translateY(-75vh) rotate(-14deg)', easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: 'none', offset: .5, easing: 'ease-out' },
      { transform: 'translateY(6px) scale(1.12,.84)', offset: .64, easing: 'ease-in-out' },
      { transform: 'none' }
    ], { duration: 640, delay: 120, fill: 'backwards' }));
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
