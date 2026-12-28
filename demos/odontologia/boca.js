/* Boca 3D. Todo se modela acá: 28 dientes, encías, brackets, arco e implante.
   Unidades en milímetros reales. window.Boca(canvas) -> { dibujar(estado), medir(), punto() } */
window.Boca = function (canvas) {
  const T = THREE;
  const mezcla = (a, b, t) => a + (b - a) * t;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  const render = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  render.toneMapping = T.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.12;
  const escena = new T.Scene();
  const camara = new T.PerspectiveCamera(26, 1, 5, 900);

  /* --- Estudio de luz: paneles difusores que se reflejan en el esmalte --- */
  {
    const est = new T.Scene();
    est.background = new T.Color(0.5, 0.45, 0.46);
    const panel = (x, y, z, w, h, f, c = 0xffffff) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); est.add(m);
    };
    panel(-3, 9, 7, 9, 3.2, 6.5); panel(-10, 2, 4, 2, 8, 5); panel(11, 3, 2, 1.4, 9, 4.5);
    panel(0, -9, 5, 14, 5, .7, 0xffb3b3); panel(0, 3, -11, 16, 5, 1.6);
    const pm = new T.PMREMGenerator(render);
    escena.environment = pm.fromScene(est, 0.025).texture;
  }
  const sol = new T.DirectionalLight(0xffffff, 1.5); sol.position.set(-40, 80, 90); escena.add(sol);
  const contra = new T.DirectionalLight(0xffd9d9, .5); contra.position.set(70, -10, 40); escena.add(contra);

  /* --- Medidas promedio de cada pieza: ancho, alto y profundidad --- */
  const SUP = [[8.6, 10.6, 7, 'i'], [6.7, 9.2, 6.2, 'i'], [7.6, 10.2, 7.8, 'c'], [7, 8.6, 9, 'p'], [6.8, 7.8, 9, 'p'], [10.2, 7.4, 11, 'm'], [9.4, 7, 11, 'm']];
  const INF = [[5.4, 9, 6, 'i'], [5.9, 9.4, 6.3, 'i'], [6.9, 10.6, 7.6, 'c'], [7, 8.6, 7.8, 'p'], [7.2, 8, 8.2, 'p'], [11, 7.4, 10.4, 'm'], [10.4, 7, 10.2, 'm']];
  /* Desorden inicial de los dientes de adelante: corrimiento, salida, altura y giros */
  const TORCIDO = {
    s: { '-3': [.3, 1.6, .9, .22, -.1], '-2': [-.2, 2.3, 1.7, -.34, .16], '-1': [.9, -2.1, -.5, .5, -.12], '0': [.3, 1.1, .5, -.24, .07], '1': [-.3, -.7, -.6, .3, -.05], '2': [-.6, -1.1, .5, -.5, .15], '3': [.2, 2.1, 1.5, .26, -.16], '4': [0, -1.1, .3, -.3, .08] },
    i: { '-4': [0, -.9, -.4, .3, .08], '-3': [.2, 2, 1.2, -.34, -.14], '-2': [.5, -1.9, -.7, .55, .1], '-1': [-.2, 1.5, .9, -.36, -.1], '0': [.4, -1.3, -.8, .42, .13], '1': [-.3, 1.4, .7, -.5, -.08], '2': [-.4, -1.6, -1, .4, .16], '3': [0, 2.1, 1.1, -.3, -.12] }
  };

  const perfilFrente = (tipo, yn, d) => tipo === 'i' || tipo === 'c'
    ? d * (.42 + .13 * Math.sin(Math.PI * lim(yn * .85 + .1)) - .09 * yn * yn)
    : d * (.44 + .07 * Math.sin(Math.PI * lim(yn)));

  function geoDiente([w, h, d, tipo], conRaiz = true) {
    const N = 56, raiz = 9, R = 34, pos = [], col = [], idx = [];
    const filas = [];
    for (let j = conRaiz ? 0 : raiz - 1; j < raiz; j++) filas.push({ r: j / raiz, raiz: true });
    for (let j = 0; j <= R; j++) filas.push({ f: (j / R) * Math.PI / 2 });
    for (const fila of filas) {
      let yn, r;
      if (fila.raiz) { yn = -(1 - fila.r); r = mezcla(.22, .97, Math.pow(fila.r, .7)); }
      else {
        const c = Math.max(0, Math.cos(fila.f)), s = Math.sin(fila.f), n = tipo === 'm' || tipo === 'p' ? 4.2 : 5.5;
        const k = Math.pow(c ** n + s ** n, -1 / n); r = c * k; yn = s * k;
      }
      const yc = Math.max(0, yn);
      let W, D;
      if (tipo === 'i') { W = mezcla(.76, 1, suave(0, .7, yc)); D = mezcla(.9, .27, Math.pow(yc, .9)); }
      else if (tipo === 'c') { W = mezcla(.76, 1, suave(0, .55, yc)) - .1 * suave(.65, 1, yc); D = mezcla(.92, .42, Math.pow(yc, 1.2)); }
      else { W = mezcla(.8, 1, suave(0, .6, yc)); D = mezcla(.86, .98, suave(0, .4, yc)) - .16 * suave(.5, 1, yc); }
      const frente = perfilFrente(tipo, yc, d);
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), m = fila.raiz ? 2.2 : 2.7;
        const k = Math.pow(Math.abs(ca) ** m + Math.abs(sa) ** m, -1 / m), cx = ca * k, cz = sa * k;
        let x = cx * r * W * w / 2, z = frente - D * d / 2 + cz * r * D * d / 2;
        let y = fila.raiz ? yn * (conRaiz ? 9.6 : 3) : yn * h;
        if (!fila.raiz) {
          const ax = Math.abs(cx * r);
          if (tipo === 'i') { y -= h * .035 * Math.pow(ax, 3) * suave(.6, 1, yn); if (cz > 0) z += .13 * Math.cos(cx * r * 8.6) * suave(.15, .7, yn) * cz; }
          if (tipo === 'c') { y -= h * .2 * Math.pow(ax, 1.15) * suave(.45, 1, yn); if (cz > 0) z += .45 * (1 - ax) * suave(0, .6, yn) * cz; }
          if (tipo === 'p' || tipo === 'm') {
            const px = cx * r, pz = cz * r, g = (u, v, s) => Math.exp(-((px - u) ** 2 + (pz - v) ** 2) / s);
            const cusp = tipo === 'p' ? g(0, .52, .13) * 1.5 + g(0, -.5, .13) * 1.1 - g(0, 0, .06) * .8
              : (g(-.48, .5, .1) + g(.48, .5, .1)) * 1.35 + (g(-.48, -.5, .1) + g(.48, -.5, .1)) * 1.1 - Math.exp(-(px * px) / .012) * .35 - g(0, 0, .09) * .7;
            y += (cusp - .55) * suave(.7, 1, yn);
          }
        }
        pos.push(x, y, z);
        /* Color: cuello cálido, centro limpio, borde apenas azulado; los costados se oscurecen entre pieza y pieza */
        const cuello = 1 - suave(0, .45, yc), borde = (tipo === 'i' || tipo === 'c') ? suave(.78, 1, yc) : 0;
        const lado = suave(.78, 1.02, Math.abs(cx * r)) * (fila.raiz ? 0 : 1), atras = cz < 0 && (tipo === 'i' || tipo === 'c') ? .1 : 0;
        const raizC = fila.raiz ? 1 : 0;
        const o = 1 - .3 * lado - atras;
        col.push(o * (1 - .05 * cuello - .07 * borde - .04 * raizC), o * (1 - .13 * cuello - .035 * borde - .1 * lado - .09 * raizC), o * (1 - .25 * cuello + .0 * borde - .12 * lado - .22 * raizC));
      }
    }
    const F = filas.length;
    for (let j = 0; j < F - 1; j++) for (let i = 0; i < N; i++) {
      const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, e = b + N;
      idx.push(a, c, b, b, c, e);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }

  const esmalte = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .3, clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: .82 });
  const encia = () => new T.MeshPhysicalMaterial({ color: 0xe4707a, roughness: .42, clearcoat: .8, clearcoatRoughness: .2, envMapIntensity: .6 });
  /* En el filo de las piezas algún pixel sale negro: le ponemos un piso de luz */
  esmalte.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'if (!(outgoingLight.g > diffuseColor.g * .1)) outgoingLight = diffuseColor.rgb * .55;\n#include <opaque_fragment>'); };
  const titanio = new T.MeshStandardMaterial({ color: 0xc3c8d2, metalness: 1, roughness: .3, envMapIntensity: 1.35 });
  const cobalto = new T.MeshPhysicalMaterial({ color: 0x1b36ff, roughness: .35, clearcoat: 1 });

  /* --- Arcada --- */
  function arcada(datos, A, B, clave, esSup) {
    const g = new T.Group(); escena.add(g);
    const tabla = [[0, 0]]; let L = 0, px = 0, pz = 0;
    for (let i = 1; i <= 900; i++) { const t = i / 900 * 1.62, x = A * Math.sin(t), z = B * Math.cos(t) - B; L += Math.hypot(x - px, z - pz); px = x; pz = z; tabla.push([L, t]); }
    const en = s => {
      const q = Math.abs(s); let i = 1; while (i < tabla.length - 1 && tabla[i][0] < q) i++;
      const [l0, t0] = tabla[i - 1], [l1, t1] = tabla[i], t = mezcla(t0, t1, lim((q - l0) / (l1 - l0))) * Math.sign(s || 1);
      const nx = Math.sin(t) / A, nz = Math.cos(t) / B;
      return { x: A * Math.sin(t), z: B * Math.cos(t) - B, ang: Math.atan2(nx, nz) };
    };
    const dientes = []; let acc = 0; const cortes = [];
    datos.forEach((dt, k) => {
      const geo = geoDiente(dt), paso = dt[0] * (k < 3 ? .885 : .95), c = acc + paso / 2;
      for (const lado of [1, -1]) {
        const n = lado > 0 ? k : -k - 1;
        const eje = new T.Group(), m = new T.Mesh(geo, esmalte); eje.add(m); g.add(eje);
        const p = en(c * lado);
        dientes.push({ n, k, lado, eje, malla: m, dt, p, tor: TORCIDO[clave][n] || [0, 0, 0, 0, 0], frente: perfilFrente(dt[3], .5, dt[2]) });
      }
      cortes.push({ c, w: paso, d: dt[2], k }); acc += paso;
    });
    dientes.sort((a, b) => a.n - b.n);

    /* Encía: una sección que recorre la arcada y dibuja la onda de cada cuello */
    {
      const tot = acc + 3, NS = 300, pos = [], idx = []; let NP = 0;
      for (let i = 0; i <= NS; i++) {
        const s = mezcla(-tot, tot, i / NS), q = Math.abs(s);
        let t = cortes.find(c => q <= c.c + c.w / 2) || cortes[cortes.length - 1];
        const u = lim((q - t.c) / (t.w / 2), -1, 1);
        let d = 0, sw = 0; for (const c of cortes) { const e = Math.exp(-((q - c.c) ** 2) / 26); d += c.d * e; sw += e; } d /= sw;
        const fr = t.k < 3 ? 1 : .62, m = -.35 + 2.9 * fr * Math.pow(Math.abs(u), 2.1), b = (.5 + .5 * Math.cos(Math.PI * u)) * .8 * fr;
        const fin = Math.pow(lim((tot - q) / 4), .45);
        const C = [[d * .42 + 1.5, -10.6], [d * .42 + 1.7 + b * .6, -8], [d * .42 + 1.2 + b, -4.4], [d * .42 + .55 + b * .3, m - 1.3], [d * .42 - .55, m - .05], [-d * .3, m - .3], [-d * .5 - .9, m - 1.8], [-d * .5 - 2.2, -6], [-d * .5 - 1.6, -10.4], [0, -12.4]]
          .map(([z, y]) => new T.Vector3(z * fin, mezcla(-9, y, fin), 0));
        const pts = new T.CatmullRomCurve3(C, true, 'centripetal').getPoints(38); pts.pop(); NP = pts.length;
        const o = en(s), nx = Math.sin(o.ang), nz = Math.cos(o.ang);
        for (const p of pts) pos.push(o.x + nx * p.x, p.y, o.z + nz * p.x);
      }
      for (let i = 0; i < NS; i++) for (let j = 0; j < NP; j++) { const a = i * NP + j, b = i * NP + (j + 1) % NP; idx.push(a, a + NP, b, b, a + NP, b + NP); }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      g.encia = new T.Mesh(geo, encia()); g.add(g.encia);
    }
    if (esSup) g.scale.y = -1; /* la de arriba es la misma, espejada */

    /* Brackets con ligadura azul y arco de alambre */
    const taco = (w, h, p, r) => { const f = new T.Shape(), x = w / 2, y = h / 2; f.moveTo(-x + r, -y); f.lineTo(x - r, -y); f.quadraticCurveTo(x, -y, x, -y + r); f.lineTo(x, y - r); f.quadraticCurveTo(x, y, x - r, y); f.lineTo(-x + r, y); f.quadraticCurveTo(-x, y, -x, y - r); f.lineTo(-x, -y + r); f.quadraticCurveTo(-x, -y, -x + r, -y); return new T.ExtrudeGeometry(f, { depth: p, bevelSize: .22, bevelThickness: .22, bevelSegments: 4, curveSegments: 6 }); };
    const cuerpo = taco(2.7, 3.1, .5, .6), ala = taco(.62, .72, .5, .22), liga = new T.TorusGeometry(1.42, .27, 12, 36);
    dientes.forEach(t => {
      if (t.k > 4) return;
      const b = new T.Group(); b.add(new T.Mesh(cuerpo, titanio));
      for (const y of [-1.02, 1.02]) for (const x of [-.85, .85]) { const a = new T.Mesh(ala, titanio); a.position.set(x, y, .8); b.add(a); }
      const l = new T.Mesh(liga, cobalto); l.position.z = 1.2; l.scale.y = 1.06; b.add(l);
      b.position.set(0, t.dt[1] * .52, t.frente + .35); b.rotation.x = -.05;
      t.eje.add(b); t.br = b;
    });
    const alambre = new T.Mesh(new T.BufferGeometry(), titanio); g.add(alambre);
    return { g, dientes, alambre, encia: g.encia };
  }
  const sup = arcada(SUP, 31, 45, 's', true), inf = arcada(INF, 28.4, 42.5, 'i', false);
  inf.g.position.z = -2.4;

  /* --- Implante: rosca helicoidal de verdad, pilar y corona --- */
  const pieza = inf.dientes.find(t => t.n === 3);
  const natural = pieza.malla.geometry, corona = geoDiente(pieza.dt, false);
  const imp = new T.Group(); inf.g.add(imp);
  imp.position.set(pieza.p.x, 0, pieza.p.z); imp.rotation.y = pieza.p.ang;
  const cz = pieza.dt[2] * .02;
  let tornillo, pilar;
  {
    const N = 60, M = 190, L = 11, pos = [], idx = [];
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
      const v = j / M, a = i / N * Math.PI * 2, y = -L * v, base = mezcla(2.05, 1.25, Math.pow(v, 1.6)) * (v > .96 ? Math.sqrt(1 - ((v - .96) / .04) ** 2 * .98) : 1);
      const f = ((-y / 1.15 - a / (Math.PI * 2)) % 1 + 1) % 1, diente = Math.pow(1 - Math.abs(f * 2 - 1), 1.5) * .5 * suave(.09, .16, v) * (1 - suave(.93, 1, v));
      const r = base + diente; pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    tornillo = new T.Group(); tornillo.add(new T.Mesh(g, titanio));
    const tapa = new T.Mesh(new T.CylinderGeometry(2.05, 2.05, .3, 48), titanio); tapa.position.y = .02; tornillo.add(tapa);
    const hex = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, .7, 6), titanio); hex.position.y = .4; tornillo.add(hex);
    pilar = new T.Mesh(new T.LatheGeometry([[0, 0], [1.7, 0], [2, .5], [2.75, 1.7], [2.8, 2.1], [2.35, 2.35], [1.75, 6], [1.55, 6.3], [0, 6.35]].map(p => new T.Vector2(...p)), 56), titanio);
    tornillo.position.z = pilar.position.z = cz; imp.add(tornillo, pilar);
  }

  /* --- Tono del esmalte, de A3.5 a A1 --- */
  const TONOS = [0xd0ac74, 0xdcc193, 0xe9d8b6, 0xf5ecda].map(c => new T.Color(c));
  const tmp = new T.Color();
  const tono = v => { const x = lim(v) * (TONOS.length - 1), i = Math.min(TONOS.length - 2, x | 0); return tmp.copy(TONOS[i]).lerp(TONOS[i + 1], x - i); };

  let W = 1, H = 1, ultArco = -1; const objetivo = new T.Vector3(), v = new T.Vector3();
  function medir() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    render.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75)); render.setSize(W, H, false);
    camara.aspect = W / H; camara.updateProjectionMatrix();
  }

  function acomodar(arc, orden, br) {
    for (const t of arc.dientes) {
      const demora = Math.min(.35, t.k * .07), o = 1 - suave(demora, demora + .65, orden), [dx, dz0, dy0, ry, rz] = t.tor, dz = dz0 * .62, dy = dy0 * .7, c = Math.cos(t.p.ang), s = Math.sin(t.p.ang);
      t.eje.position.set(t.p.x + (c * dx + s * dz) * o, -dy * o * .8, t.p.z + (-s * dx + c * dz) * o);
      t.eje.rotation.set(0, t.p.ang + ry * o, rz * o, 'YXZ');
      if (t.br) { const e = suave(t.k * .1, t.k * .1 + .5, br); t.br.visible = e > .01; t.br.scale.setScalar(Math.max(.001, e)); }
    }
    arc.alambre.visible = br > .85;
    if (arc.alambre.visible) {
      const pts = arc.dientes.filter(t => t.br).map(t => { t.eje.updateMatrix(); return new T.Vector3(0, t.dt[1] * .52, t.frente + 1.5).applyMatrix4(t.eje.matrix); });
      arc.alambre.geometry.dispose(); arc.alambre.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts, false, 'centripetal'), 130, .3, 8);
    }
  }

  function dibujar(e) {
    const llave = e.orden * 1000 + e.brackets * 7;
    if (Math.abs(llave - ultArco) > .0005) { acomodar(sup, e.orden, e.brackets); acomodar(inf, e.orden, e.brackets); ultArco = llave; }
    esmalte.color.copy(tono(e.tono));
    sup.g.position.y = 9.2 + e.abre / 2 + e.sube; inf.g.position.y = -9.4 - e.abre / 2 - e.baja;
    sup.g.visible = e.sube < 60; inf.g.visible = e.baja < 60;

    /* Implante: cada parte baja en su momento */
    const hay = e.implante > .001; imp.visible = hay; pieza.malla.geometry = hay ? corona : natural;
    if (inf.encia.material.transparent !== hay) { inf.encia.material.transparent = hay; inf.encia.material.needsUpdate = true; }
    inf.encia.material.opacity = mezcla(1, .42, e.vidrio); inf.encia.material.depthWrite = !hay || e.vidrio < .02;
    inf.encia.renderOrder = 2;
    if (hay) {
      const a = suave(.06, .42, e.arma), b = suave(.42, .64, e.arma), c = suave(.66, .9, e.arma), y = e.implante;
      tornillo.position.y = mezcla(17, -1.6, a); tornillo.rotation.y = mezcla(-34, 0, a);
      pilar.position.y = mezcla(20.5, -1.5, b);
      pieza.malla.position.y = mezcla(0, mezcla(29.5, 0, c), y);
      tornillo.scale.setScalar(Math.max(.001, y)); pilar.scale.setScalar(Math.max(.001, y));
      tornillo.visible = pilar.visible = y > .02;
    } else pieza.malla.position.y = 0;
    pieza.malla.rotation.y = 0;

    const f = W / H, lej = f < .8 ? mezcla(1.75, 1.2, lim((f - .42) / .38)) : f < 1.5 ? mezcla(1.2, 1, (f - .8) / .7) : 1;
    const d = e.dist * mezcla(1, lej, e.ajuste);
    objetivo.set(e.x, e.y, e.z);
    camara.position.set(e.x + Math.sin(e.az) * Math.cos(e.el) * d, e.y + Math.sin(e.el) * d, e.z + Math.cos(e.az) * Math.cos(e.el) * d);
    camara.lookAt(objetivo);
    camara.setViewOffset(W, H, -e.corrX * W, -e.corrY * H, W, H);
    render.render(escena, camara);
  }
  /* Posición en pantalla de cada parte del implante, para las etiquetas */
  function punto(nombre) {
    const o = nombre === 'corona' ? pieza.malla : nombre === 'pilar' ? pilar : tornillo;
    v.set(0, nombre === 'implante' ? -5 : nombre === 'pilar' ? 3 : 4, 0); o.localToWorld(v); v.project(camara);
    return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H };
  }
  medir();
  return { dibujar, medir, punto };
};
