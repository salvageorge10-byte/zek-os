{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t;
  const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Contenido ---------- */
  const LISTA = [
    ['Limpieza y control', 'Sacamos el sarro, pulimos y revisamos encías, arreglos viejos y caries que todavía no duelen.', '1 visita', 'Una o dos veces por año'],
    ['Arreglos', 'Limpiamos la caries y reconstruimos el diente con resina del mismo color.', '1 visita por diente', 'Salís masticando'],
    ['Conducto', 'Cuando la caries llegó al nervio, limpiamos el diente por dentro para no tener que sacarlo.', '1 a 3 visitas', 'Con anestesia'],
    ['Ortodoncia', 'Brackets o alineadores transparentes para corregir la posición de los dientes y la mordida.', 'Un control por mes', 'Según el caso'],
    ['Blanqueamiento', 'Aclaramos el esmalte en el consultorio o con cubetas para usar en casa, midiendo el tono en cada etapa.', '1 a 3 visitas', 'Con control de sensibilidad'],
    ['Carillas', 'Láminas finas que cambian la forma o el color de los dientes de adelante. Primero te probás el diseño.', '2 a 4 visitas', 'Con prueba previa'],
    ['Implantes', 'Reemplazamos un diente perdido desde la raíz, sin tocar los de al lado.', 'Varias visitas', 'Meses entre la colocación y la corona'],
    ['Chicos', 'Primeras visitas para acostumbrarse, selladores y control de cómo salen los dientes definitivos.', '1 visita', 'Cada seis meses']
  ];
  $('#lista').innerHTML = LISTA.map(([n, d, v, x], i) => `<details name="trat"${i ? '' : ' open'}><summary>${n}</summary><div><p>${d}</p><p><b>${v}</b>${x}</p></div></details>`).join('');

  /* Guía clásica de 16 tonos, ordenada de claro a oscuro */
  const GUIA = [['B1', 'f7f0df'], ['A1', 'f4ead6'], ['B2', 'f0e3c6'], ['D2', 'ebdcc4'], ['A2', 'ecdabb'], ['C1', 'e3d5bb'], ['C2', 'ddcaa8'], ['D4', 'dac7a2'], ['A3', 'e2c79c'], ['D3', 'd9c09a'], ['B3', 'dfc08c'], ['A3,5', 'd6b47f'], ['B4', 'd3ae76'], ['C3', 'c9ad82'], ['A4', 'c49d69'], ['C4', 'b5935f']];
  $('#guia').innerHTML = GUIA.map(g => `<s style="--c:#${g[1]}"></s>`).join('');
  const tabs = $$('#guia s'), partes = $$('#partes li'), marcas = $$('#marcas span');

  /* ---------- Pedido de turno ---------- */
  const MOT = [['t-ctrl', 'Control y limpieza', 'un control y limpieza'], ['t-dolor', 'Tengo dolor', 'una urgencia, porque tengo dolor'], ['t-orto', 'Ortodoncia', 'una consulta por ortodoncia'], ['t-est', 'Blanqueamiento o carillas', 'una consulta por estética dental'], ['t-imp', 'Implantes', 'una consulta por implantes'], ['t-chi', 'Es para un chico', 'un control para un chico']];
  const HOR = [['h-man', 'A la mañana', 'a la mañana'], ['h-tar', 'A la tarde', 'a la tarde'], ['h-sab', 'El sábado', 'un sábado'], ['h-pri', 'Lo antes posible', 'lo antes posible']];
  const fichas = (l, n) => l.map(([id, t], i) => `<input type="radio" name="${n}" id="${id}" value="${id}"${i ? '' : ' checked'}><label for="${id}">${t}</label>`).join('');
  $('#motivos').innerHTML = fichas(MOT, 'motivo'); $('#horas').innerHTML = fichas(HOR, 'hora');
  const redactar = () => {
    const f = $('#form'), m = MOT.find(x => x[0] === f.motivo.value), h = HOR.find(x => x[0] === f.hora.value), n = $('#nombre').value.trim();
    $('#mensaje').textContent = `Hola, ${n ? `soy ${n} y ` : ''}quiero pedir ${m[2]}. Me queda bien ${h[2]}.${$('#miedoso').checked ? ' Aviso que me da un poco de miedo ir al dentista.' : ''} ¿Qué turno tienen?`;
    $('#aviso').textContent = '';
  };
  $('#form').addEventListener('input', redactar);
  $('#form').addEventListener('submit', e => { e.preventDefault(); $('#aviso').textContent = 'Esta es una web de muestra y no envía nada. En la web real, este botón abre WhatsApp con el mensaje ya escrito.'; });
  $$('[data-elige]').forEach(a => a.addEventListener('click', () => { $('#' + a.dataset.elige).checked = true; redactar(); }));
  redactar();

  /* ---------- Boca 3D ---------- */
  let boca = null;
  try { boca = window.Boca($('#boca')); } catch (e) { document.body.classList.add('sin3d'); }

  const ROSA = [247, 169, 167], VINO = [60, 10, 27], AZUL = [27, 54, 255];
  const base = { orden: 0, brackets: 0, tono: .62, abre: 2.5, sube: 0, baja: 0, implante: 0, vidrio: 0, arma: 0, x: 0, y: 0, z: -12, az: 0, el: .03, dist: 118, ajuste: 1, corrX: 0, corrY: 0, fondo: ROSA };
  /* Una pose por escena; "alta" es la pantalla de celular */
  const poses = (alta, ancha) => ({
    inicio: { ...base, az: -.2, el: .06, dist: alta ? 104 : 121, corrY: alta ? .335 + ancha : .335, abre: 3.5 },
    orto: { ...base, az: .34, el: .05, dist: alta ? 108 : 128, corrX: alta ? 0 : .245, corrY: alta ? .24 : .02 },
    est: { ...base, az: -.12, el: -.02, y: 2, dist: alta ? 92 : 106, corrX: alta ? 0 : .36, corrY: alta ? .36 + ancha : .09, abre: 5, fondo: VINO, orden: 1 },
    imp: { ...base, az: .98, el: .2, x: 17, y: alta ? 11 : 8, z: -12, dist: alta ? 140 : 120, corrX: alta ? .02 : .19, corrY: alta ? .14 : .05, sube: 75, fondo: AZUL, orden: 1, tono: 1, abre: 5, ajuste: alta ? .55 : 1 },
    fin: { ...base, az: .16, el: .05, dist: alta ? 100 : 108, corrY: alta ? .345 : .4, orden: 1, tono: 1, abre: 1.5 }
  });
  const unir = (a, b, t) => { const o = {}; for (const k in a) o[k] = k === 'fondo' ? a[k].map((v, i) => mez(v, b[k][i], t)) : mez(a[k], b[k], t); return o; };

  const sec = { orto: $('#ortodoncia'), est: $('#estetica'), imp: $('#implantes'), trat: $('#tratamientos'), fin: $('#final') };
  const barra = $('#barra'), ventana = $('#ventana'), marco = $('.marco img'), mins = $$('#minutos li'), minBox = $('#minutos');
  let top = {}, vh = 1, vw = 0, P, s = scrollY, mx = 0, my = 0, rx = 0, ry = 0, ultimo = '', pedir = true;
  const medir = () => {
    vh = innerHeight; const y = scrollY;
    for (const k in sec) top[k] = [sec[k].getBoundingClientRect().top + y, sec[k].offsetHeight];
    top.ven = [ventana.getBoundingClientRect().top + y, ventana.offsetHeight];
    if (boca) boca.medir(); vw = innerWidth; P = poses(vw <= 760, vw / vh > .62 ? .07 : 0); ultimo = '';
  };
  const avance = k => lim((s - top[k][0]) / (top[k][1] - vh));
  const opaco = (k, el) => { el.style.opacity = suave(top[k][0] - vh * .45, top[k][0] - vh * .05, s) * (1 - suave(top[k][0] + top[k][1] - vh, top[k][0] + top[k][1] - vh * .6, s)); };
  const fijos = { orto: $('#ortodoncia .fijo'), est: $('#estetica .fijo'), imp: $('#implantes .fijo') };

  function cuadro() {
    requestAnimationFrame(cuadro);
    const y = scrollY; s = quieto || Math.abs(y - s) > vh * 3 ? y : Math.abs(y - s) < .3 ? y : mez(s, y, .16);
    rx = mez(rx, mx, .06); ry = mez(ry, my, .06);
    const llave = s.toFixed(1) + rx.toFixed(3) + ry.toFixed(3);
    if (llave === ultimo) return; ultimo = llave;

    /* Barra */
    const enHist = s < top.trat[0] - 40, enFin = s > top.fin[0] - 40;
    barra.classList.toggle('lisa', !enHist && !enFin);
    const enAzul = enHist && s > top.imp[0] - vh * .3; barra.classList.toggle('azul', enAzul);
    barra.style.setProperty('--tinta', enHist && s > top.est[0] - vh * .3 ? '#fff' : 'var(--vino)');

    /* Foto que se abre y minutos que se llenan */
    const v = lim((s - top.ven[0] + vh * .7) / (vh * 1.1));
    if (!quieto) { marco.style.setProperty('--v', mez(16, 0, suave(0, 1, v)) + '%'); marco.style.setProperty('--z', mez(1.22, 1, lim((s - top.ven[0] + vh) / (top.ven[1])))); 
      const r = minBox.getBoundingClientRect(), q = lim((vh * .92 - r.top) / (vh * .62)) * 50; let ac = 0;
      for (const li of mins) { const m = +li.style.getPropertyValue('--m'); li.style.setProperty('--p', lim((q - ac) / m)); ac += m; } }

    if (!boca) return;
    const verHist = s < top.trat[0], verFin = s > top.fin[0] - vh;
    $('#boca').style.visibility = verHist || verFin ? '' : 'hidden';
    let e;
    if (verFin && !verHist) e = { ...P.fin, corrY: P.fin.corrY + Math.max(0, top.fin[0] - y) / vh };
    else {
      const a = suave(0, vh * .95, s), b = suave(top.est[0] - vh * .75, top.est[0] - vh * .02, s), c = suave(top.imp[0] - vh * .75, top.imp[0] - vh * .02, s);
      e = unir(unir(unir(P.inicio, P.orto, a), P.est, b), P.imp, c);
      const qo = avance('orto'), qe = avance('est'), qi = avance('imp');
      if (b < 1) {
        const total = lim((s - vh * .12) / (top.orto[0] + top.orto[1] - vh * 1.35 - vh * .12));
        e.orden = Math.max(e.orden * b, total);
        e.brackets = suave(vh * .1, vh * .8, s) * (1 - suave(.93, 1, qo)) * (1 - b);
        e.az += Math.sin(qo * Math.PI) * -.42 * (1 - b);
        const mes = Math.round(mez(1, 18, lim((total - .28) / .72))); $('#mes').textContent = 'Mes ' + mes; $('#mesBarra').style.transform = `scaleX(${mes / 18})`;
      }
      if (b > 0) {
        const t = suave(.08, .85, qe); e.tono = mez(mez(.62, 0, b), 1, Math.max(t, c)); e.az += (qe - .5) * .34 * b * (1 - c);
        const i = Math.round(mez(11, 1, t)); $('#tono').textContent = 'Tono ' + GUIA[i][0]; tabs.forEach((x, k) => x.classList.toggle('va', k === i));
      }
      e.sube = 75 * suave(.05, .8, c);
      e.implante = suave(.35, .9, c); e.vidrio = suave(.6, 1, c) * (1 - suave(.93, 1, qi)); e.arma = Math.min(1, qi * 1.12);
      e.az += -.5 * qi * c; const cerca = suave(.55, .84, qi) * c; e.y -= 9 * cerca; e.dist -= 22 * cerca; e.corrX += (vw <= 760 ? 0 : .13) * cerca;
      const paso = qi < .38 ? 0 : qi < .58 ? 1 : 2; partes.forEach((x, k) => x.classList.toggle('va', k === paso));
    }
    e.az += rx * .16; e.el += ry * .07;
    document.documentElement.style.setProperty('--fondo', `rgb(${e.fondo.map(Math.round)})`);
    boca.dibujar(e);
    for (const k in fijos) opaco(k, fijos[k]);
    const qi = avance('imp'), ver = suave(top.imp[0] - vh * .15, top.imp[0] + vh * .05, s) * (1 - suave(.8, .87, qi)) * (verHist ? 1 : 0);
    for (const m of marcas) { m.style.opacity = ver; m.style.visibility = ver ? '' : 'hidden'; if (ver) { const p = boca.punto(m.dataset.p); if (p.y > vh - 34) m.style.opacity = 0; m.style.transform = `translate(${p.x + (vw <= 760 ? 48 : 76)}px,${p.y}px) translateY(-50%)`; } }
  }
  addEventListener('resize', () => { if (innerWidth !== vw || Math.abs(innerHeight - vh) > 130) medir(); });
  addEventListener('load', medir); document.fonts?.ready.then(medir);
  new ResizeObserver(() => { const y = scrollY; for (const k in sec) top[k] = [sec[k].getBoundingClientRect().top + y, sec[k].offsetHeight]; top.ven = [ventana.getBoundingClientRect().top + y, ventana.offsetHeight]; ultimo = ''; }).observe(document.querySelector('main'));
  if (!quieto && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  medir(); cuadro();
}
