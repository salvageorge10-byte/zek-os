/* Dibuja cada hamburguesa por capas, según la lista "capas" de negocio.js.
   Tres tintas (negro, blanco y rojo) sobre el color del papel, como un sello. */
(function () {
  const N = '#000', B = '#fff', R = '#b31a20', M = '#c6a585';

  // azar fijo: el mismo nombre siempre da el mismo dibujo
  function azar(texto) {
    let s = 7;
    for (const c of texto) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    return (a, b) => { s = (s * 1664525 + 1013904223) >>> 0; return a + (s / 4294967296) * (b - a); };
  }
  const f = n => Math.round(n * 10) / 10;
  const p = (d, fill, stroke, w) => `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`;
  const raya = (d, c, w) => p(d, 'none', c, w);

  // borde irregular de izquierda a derecha y vuelta
  function tira(r, x0, x1, y0, y1, paso, salto) {
    let d = `M${f(x0)} ${f((y0 + y1) / 2)}`;
    for (let x = x0 + 5; x < x1; x += paso) d += `L${f(x)} ${f(y0 + r(-salto, salto))}`;
    d += `L${f(x1)} ${f((y0 + y1) / 2)}`;
    for (let x = x1 - 5; x > x0; x -= paso) d += `L${f(x)} ${f(y1 + r(-salto, salto))}`;
    return d + 'Z';
  }
  // capa que chorrea
  function chorreado(r, x0, x1, y, alto, gotas, largo) {
    let d = `M${f(x0)} ${f(y)}L${f(x1)} ${f(y - 1)}Q${f(x1 + 5)} ${f(y + alto)} ${f(x1 - 4)} ${f(y + alto)}`;
    const paso = (x1 - x0 - 8) / gotas;
    for (let i = 0; i < gotas; i++) {
      const x = x1 - 4 - paso * i, l = r(largo * .25, largo), a = paso * r(.3, .5);
      d += `C${f(x - 2)} ${f(y + alto + l)} ${f(x - a - 2)} ${f(y + alto + l)} ${f(x - a)} ${f(y + alto)}L${f(x - paso)} ${f(y + alto - r(0, 2))}`;
    }
    return d + 'Z';
  }
  function marana(r, y, alto, n, tintas, grosor) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = 22 + (156 / n) * i + r(-8, 8), y0 = y + r(2, alto), l = r(20, 40);
      const d = `M${f(x - l / 2)} ${f(y0)}Q${f(x)} ${f(y0 + r(-13, 13))} ${f(x + l / 2)} ${f(y0 + r(-6, 8))}`;
      s += raya(d, N, grosor + 4.4) + raya(d, tintas[i % tintas.length], grosor);
    }
    return s;
  }

  const domo = y => `M17 ${y + 46}C12 ${y + 10} 58 ${y} 101 ${y}C146 ${y} 189 ${y + 12} 183 ${y + 47}Q182 ${y + 54} 171 ${y + 54}L30 ${y + 54}Q18 ${y + 54} 17 ${y + 46}Z`;
  const brillo = y => raya(`M40 ${y + 26}Q56 ${y + 11} 84 ${y + 8}`, B, 5.5);
  const sombra = y => raya(`M142 ${y + 9}Q169 ${y + 18} 173 ${y + 44}`, N, 3) + raya(`M128 ${y + 12}Q158 ${y + 20} 163 ${y + 46}`, N, 2.4) + raya(`M121 ${y + 20}Q148 ${y + 26} 153 ${y + 46}`, N, 1.8);

  const CAPAS = {
    pan: { alto: 50, d: y => p(domo(y), M, N, 4.5) + brillo(y) + sombra(y) },
    panQueso: {
      alto: 50, d: (y, r) => {
        let s = p(domo(y), M, N, 4.5) + sombra(y);
        for (let i = 0; i < 17; i++) {
          const x = r(32, 158), q = Math.sqrt(1 - Math.pow((x - 100) / 86, 2)), yy = r(y + 48 - 40 * q, y + 46);
          s += `<ellipse cx="${f(x)}" cy="${f(yy)}" rx="${f(r(2.4, 5.6))}" ry="${f(r(1.8, 3.6))}" fill="${i % 3 ? N : R}" transform="rotate(${f(r(-40, 40))} ${f(x)} ${f(yy)})"/>`;
        }
        return s + brillo(y);
      }
    },
    base: { alto: 30, d: y => p(`M20 ${y}L181 ${y - 1}Q190 ${y + 26} 164 ${y + 27}L38 ${y + 28}Q11 ${y + 27} 20 ${y}Z`, M, N, 4.5) + raya(`M150 ${y + 19}L172 ${y + 15}`, N, 2.4) + raya(`M128 ${y + 20}L174 ${y + 8}`, N, 1.8) + raya(`M36 ${y + 10}Q60 ${y + 14} 84 ${y + 12}`, B, 4.5) },
    medallon: {
      alto: 23, d: (y, r) => {
        let s = p(tira(r, 14, 187, y, y + 25, 9, 2.6), N);
        for (let i = 0; i < 9; i++) { const x = r(30, 166), yy = r(y + 7, y + 20); s += raya(`M${f(x)} ${f(yy)}l${f(r(4, 10))} ${f(r(-2, 2))}`, B, r(1.4, 2.4)); }
        return s;
      }
    },
    queso: { alto: 6, d: (y, r) => p(chorreado(r, 15, 186, y, 8, 5, 21), B, N, 3.4) },
    provoleta: {
      alto: 11, d: (y, r) => {
        let s = p(chorreado(r, 17, 184, y, 13, 4, 17), B, N, 3.4);
        for (let i = 0; i < 10; i++) s += `<circle cx="${f(r(26, 174))}" cy="${f(r(y + 3, y + 10))}" r="${f(r(1.2, 2.8))}" fill="${N}"/>`;
        return s;
      }
    },
    azul: {
      alto: 9, d: (y, r) => {
        let s = p(chorreado(r, 17, 184, y, 11, 6, 15), B, N, 3.4);
        for (let i = 0; i < 9; i++) { const x = r(26, 170), yy = r(y + 3, y + 10); s += raya(`M${f(x)} ${f(yy)}l${f(r(-4, 5))} ${f(r(1, 4))}`, N, 3); }
        return s;
      }
    },
    crema: { alto: 10, d: (y, r) => p(chorreado(r, 13, 188, y, 13, 7, 12), B, N, 3.4) },
    salsa: { alto: 6, d: (y, r) => p(chorreado(r, 19, 182, y, 7, 6, 20), R, N, 3) },
    chimi: {
      alto: 8, d: (y, r) => {
        let s = p(chorreado(r, 19, 182, y, 9, 6, 15), R, N, 3);
        for (let i = 0; i < 14; i++) s += `<circle cx="${f(r(26, 174))}" cy="${f(r(y + 2, y + 9))}" r="1.7" fill="${i % 2 ? N : B}"/>`;
        return s;
      }
    },
    tomate: {
      alto: 13, d: (y, r) => {
        let s = '';
        for (const [a, b] of [[16, 84], [70, 134], [120, 186]]) { const q = r(-2, 3); s += p(`M${a} ${f(y + 8 + q)}Q${a + 2} ${f(y + q)} ${(a + b) / 2} ${f(y + q)}Q${b} ${f(y + q)} ${b} ${f(y + 9 + q)}Q${b - 4} ${f(y + 16 + q)} ${(a + b) / 2} ${f(y + 16 + q)}Q${a} ${f(y + 16 + q)} ${a} ${f(y + 8 + q)}Z`, R, N, 3.2) + raya(`M${a + 12} ${f(y + 6 + q)}L${a + 34} ${f(y + 5 + q)}`, B, 2.6); }
        return s;
      }
    },
    fetas: {
      alto: 12, d: (y, r) => {
        let s = '';
        for (let i = 0; i < 5; i++) {
          const x = 31 + i * 35, yy = y + 7 + r(-2, 2);
          s += `<ellipse cx="${x}" cy="${f(yy)}" rx="24" ry="7.5" fill="${R}" stroke="${N}" stroke-width="3.2" transform="rotate(${f(r(-9, 9))} ${x} ${f(yy)})"/>`;
          for (let j = 0; j < 4; j++) s += `<circle cx="${f(x + r(-15, 15))}" cy="${f(yy + r(-3.5, 3.5))}" r="1.8" fill="${B}"/>`;
        }
        return s;
      }
    },
    hojas: {
      alto: 10, d: (y, r) => {
        let s = '';
        for (let i = 0; i < 7; i++) {
          const x = 20 + i * 26.5, g = r(-34, 34), l = r(24, 34);
          s += `<g transform="translate(${f(x)} ${f(y + 2)}) rotate(${f(g)})">` + p(`M0 -3C15 2 11 ${f(l * .7)} 0 ${f(l)}C-11 ${f(l * .7)} -15 2 0 -3Z`, N, M, 1.6) + raya(`M0 3L0 ${f(l - 8)}`, B, 2) + '</g>';
        }
        return s;
      }
    },
    lechuga: {
      alto: 13, d: (y, r) => {
        let d = `M10 ${y + 6}`; for (let x = 10; x < 188; x += 14) d += `Q${f(x + 3.5)} ${f(y - r(3, 8))} ${f(x + 7)} ${f(y + 3)}T${f(x + 14)} ${f(y + 4)}`;
        for (let x = 192; x > 12; x -= 14) d += `Q${f(x - 3)} ${f(y + 15 + r(7, 15))} ${f(x - 7)} ${f(y + 13)}T${f(x - 14)} ${f(y + 13)}`;
        let s = p(d + 'Z', B, N, 3.4); for (let x = 22; x < 184; x += 19) s += raya(`M${f(x)} ${y + 5}q${f(r(-4, 4))} 6 ${f(r(-3, 3))} 11`, N, 1.9);
        return s;
      }
    },
    aros: {
      alto: 15, d: (y, r) => {
        let s = '';
        for (const x of [142, 58, 100]) { const g = r(-7, 7); s += `<g transform="rotate(${f(g)} ${x} ${y + 9})"><ellipse cx="${x}" cy="${y + 9}" rx="42" ry="12.5" fill="${M}" stroke="${N}" stroke-width="4"/><ellipse cx="${x}" cy="${y + 8}" rx="23" ry="4.6" fill="${N}"/>` + raya(`M${x - 33} ${y + 7}Q${x - 27} ${y + 1} ${x - 14} ${y}`, B, 3) + '</g>'; }
        return s;
      }
    },
    crispy: { alto: 16, d: (y, r) => marana(r, y, 14, 15, [M, M, B], 4.6) },
    repollo: { alto: 15, d: (y, r) => marana(r, y, 14, 17, [R, B, R], 3.8) },
    cebolla: {
      alto: 10, d: (y, r) => {
        let s = ''; for (let i = 0; i < 5; i++) { const x = 32 + i * 34, q = r(-2, 2), d = `M${x - 21} ${f(y + 8 + q)}Q${x} ${f(y - 7 + q)} ${x + 21} ${f(y + 8 + q)}`; s += raya(d, N, 8.4) + raya(d, B, 4); }
        return s;
      }
    },
    pepinos: {
      alto: 10, d: (y, r) => {
        let s = ''; for (const x of [44, 156, 100]) { const g = r(-8, 8); s += `<g transform="rotate(${f(g)} ${x} ${y + 6})"><ellipse cx="${x}" cy="${y + 6}" rx="29" ry="8.5" fill="${B}" stroke="${N}" stroke-width="4.4"/>`; for (let i = -2; i < 3; i++) s += `<circle cx="${x + i * 8}" cy="${y + 6}" r="1.7" fill="${N}"/>`; s += '</g>'; }
        return s;
      }
    },
    huevo: { alto: 19, d: (y, r) => p(`M8 ${y + 17}Q12 ${y + 8} 48 ${y + 11}Q100 ${y + 5} 152 ${y + 11}Q190 ${y + 8} 193 ${y + 18}Q190 ${y + 31} 172 ${y + 24}Q160 ${y + 22} 152 ${y + 30}Q142 ${y + 38} 134 ${y + 25}Q96 ${y + 22} 60 ${y + 25}Q48 ${y + 36} 38 ${y + 26}Q12 ${y + 28} 8 ${y + 17}Z`, B, N, 3.6) + p(`M68 ${y + 14}Q70 ${y - 4} 100 ${y - 4}Q131 ${y - 4} 133 ${y + 14}Q100 ${y + 21} 68 ${y + 14}Z`, R, N, 3.6) + raya(`M81 ${y + 6}Q86 ${y + 1} 96 ${y + 1}`, B, 3.4) },
    panceta: {
      alto: 11, d: (y, r) => {
        let d = `M10 ${y + 7}`; for (let x = 10; x < 184; x += 30) d += `q7.5 ${f(r(-15, -10))} 15 0t15 0`;
        return raya(d, N, 13) + raya(d, R, 7.6) + raya(d, B, 2);
      }
    },
    criolla: {
      alto: 10, d: (y, r) => {
        let s = ''; for (let i = 0; i < 24; i++) { const x = r(20, 176), yy = r(y, y + 11), g = r(0, 90); s += `<rect x="${f(x)}" y="${f(yy)}" width="${f(r(5, 9))}" height="${f(r(4, 7))}" fill="${[R, B, N][i % 3]}" stroke="${N}" stroke-width="2" transform="rotate(${f(g)} ${f(x)} ${f(yy)})"/>`; }
        return s;
      }
    },
    nachos: {
      alto: 16, d: (y, r) => {
        let s = ''; for (const x of [28, 172, 66, 136, 101]) { const g = r(-28, 28); s += `<g transform="translate(${x} ${y + 9}) rotate(${f(g)})">` + p('M-24 9Q0 13 24 8L2 -17Z', M, N, 3.6); for (let i = 0; i < 6; i++) s += `<circle cx="${f(r(-12, 12))}" cy="${f(r(-3, 7))}" r="1.7" fill="${i % 2 ? R : N}"/>`; s += '</g>'; }
        return s;
      }
    },
    hongos: {
      alto: 14, d: (y, r) => {
        let s = ''; for (const x of [36, 164, 78, 124]) { const g = r(-24, 24); s += `<g transform="translate(${x} ${y + 6}) rotate(${f(g)})">` + p('M-24 3Q-22 -13 0 -13Q22 -13 24 3Q12 7 7 4L8 13Q0 17 -8 13L-7 4Q-13 7 -24 3Z', M, N, 3.6) + raya('M-14 -2Q0 -7 14 -2', N, 1.8) + '</g>'; }
        return s;
      }
    },
    nueces: {
      alto: 9, d: (y, r) => {
        let s = ''; for (let i = 0; i < 8; i++) { const x = 24 + i * 21.5, yy = y + r(1, 8); s += `<g transform="translate(${f(x)} ${f(yy)}) rotate(${f(r(-50, 50))})">` + p('M-10 0Q-10 -7 -3 -6Q1 -9 5 -6Q12 -5 10 1Q10 7 3 6Q-1 9 -5 6Q-11 6 -10 0Z', M, N, 3) + raya('M-5 -1Q-2 -3 0 0T6 0', N, 1.6) + '</g>'; }
        return s;
      }
    }
  };

  window.dibujarBurger = function (id, capas) {
    const r = azar(id); let y = 6; const partes = [];
    for (const c of capas) { const k = CAPAS[c]; partes.push(k.d(y, r)); y += k.alto; }
    return `<svg viewBox="0 0 200 ${f(y + 4)}" aria-hidden="true">${partes.reverse().join('')}</svg>`;
  };
})();
