/* Dibujos de cada capa, para mostrar cómo viene armada la hamburguesa. Es ilustrativo. */
(() => {
  const d = (alto, x, ancho = 120) => `<svg viewBox="0 0 ${ancho} ${alto}" aria-hidden="true"><g stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${x}</g></svg>`;
  const pan = '<path fill="#eda245" d="M5 34C5 12 32 3 60 3S115 12 115 34Q115 38 110 38H10Q5 38 5 34Z"/>';
  const carne = (a, b) => d(25, `<path fill="${a}" d="M10 4Q18 1 30 3T58 3T88 3T110 4Q117 7 116 13T108 22Q96 24 84 22T58 23T30 22T11 22Q4 19 4 13T10 4Z"/><path fill="none" stroke="${b}" stroke-width="3" d="M22 10H30M48 14H60M80 9H90"/>`);
  const queso = c => d(27, `<path fill="${c}" d="M4 5Q60 1 116 5L108 11C102 13 102 23 96 23S91 13 84 13S72 18 66 18S58 12 50 12S42 25 35 25S29 13 22 12Q12 12 4 5Z"/>`);
  const salsa = c => d(20, `<path fill="${c}" d="M8 6Q60 1 112 6C117 9 108 14 102 12S92 18 86 17S76 11 68 12S58 18 50 17S40 11 32 12S22 17 16 14S3 10 8 6Z"/>`);
  const aros = (a, b) => d(20, `<g fill="${a}"><ellipse cx="28" cy="10" rx="21" ry="6.500"/><ellipse cx="62" cy="11" rx="21" ry="6.500"/><ellipse cx="94" cy="10" rx="20" ry="6.500"/></g><g fill="none" stroke="${b}" stroke-width="2.500"><ellipse cx="28" cy="10" rx="12" ry="2.500"/><ellipse cx="62" cy="11" rx="12" ry="2.500"/><ellipse cx="94" cy="10" rx="11" ry="2.500"/></g>`);
  const hojas = (a, b) => d(22, `<path fill="${a}" d="M4 7Q32 1 60 3T116 7C118 13 108 12 105 17S95 13 90 18S78 13 72 19S60 13 53 19S42 13 36 18S24 13 18 17S2 14 4 7Z"/><path fill="none" stroke="${b}" stroke-width="2.500" d="M22 8Q40 6 56 8M74 8Q86 8 98 9"/>`);
  const tiras = c => d(20, `<path fill="none" stroke-width="8.500" d="M10 8Q22 17 36 9T62 9T88 10T111 8M22 14Q40 5 54 14T98 13"/><path fill="none" stroke="${c}" stroke-width="4" d="M10 8Q22 17 36 9T62 9T88 10T111 8M22 14Q40 5 54 14T98 13"/>`);
  window.CAPAS = {
    pan: d(40, pan + '<path fill="none" stroke="#ffd68f" d="M24 18Q36 10 52 9.500"/>'),
    semillas: d(40, pan + '<path fill="none" stroke="#fff3d0" stroke-width="4" d="M28 17L31 15M46 10L50 9M50 21L54 20M68 11L72 12M74 22L78 23M90 17L93 19M36 27L40 26M96 28L99 29"/>'),
    gratinado: d(40, pan + '<path fill="#ffd35c" d="M14 20C28 6 92 6 106 20C102 27 96 22 91 26S80 21 74 27S62 21 55 26S42 21 36 26S22 27 14 20Z"/>'),
    base: d(26, '<path fill="#eda245" d="M7 3H113Q116 3 115 9C113 19 106 23 96 23H24C14 23 7 19 5 9Q4 3 7 3Z"/>'),
    carne: carne('#7b3a18', '#a85a2b'), glaseada: carne('#8f2f12', '#e07a3a'), pollo: carne('#dd9a3a', '#ffd88a'),
    crocante: d(26, '<path fill="#d98d2e" d="M7 7L16 3L26 6L38 2L50 6L62 3L74 6L86 2L98 6L108 3L115 9L112 14L116 19L105 23L94 20L82 24L70 20L58 24L46 20L34 24L22 20L11 23L5 18L9 13Z"/><path fill="none" stroke="#ffd88a" stroke-width="3" d="M26 12H33M52 13H60M82 11H90"/>'),
    smash: d(22, '<path fill="#5f2a10" d="M3 9L12 4L26 6L40 3L58 6L76 3L92 6L108 3L117 9L112 13L117 17L102 16L96 20L82 17L66 20L50 17L36 20L22 17L8 19L11 14Z"/><path fill="none" stroke="#a85a2b" stroke-width="3" d="M28 11H38M64 11H76"/>'),
    cheddar: queso('#ffb414'), queso: queso('#ffe08a'),
    cebolla: aros('#fdf6ec', '#c9b79a'), morada: aros('#fbeff5', '#b3578a'), aros: aros('#e0a04a', '#fff0c8'), grillada: tiras('#e3a044'), repollo: tiras('#9a4b9c'), coleslaw: tiras('#dfe8b0'),
    pepinos: d(20, '<g fill="#7fae37"><ellipse cx="94" cy="10" rx="17" ry="7"/><ellipse cx="26" cy="10" rx="17" ry="7"/><ellipse cx="60" cy="11" rx="18" ry="7"/></g><g fill="none" stroke="#dcea9a" stroke-width="2.500"><path d="M17 9H34M51 10H69M86 9H102"/></g>'),
    tomate: d(20, '<g fill="#e23b22"><rect x="6" y="4" width="52" height="12" rx="6"/><rect x="62" y="4" width="52" height="12" rx="6"/></g><g fill="none" stroke="#ffb199" stroke-width="2.500"><path d="M17 10H25M34 10H46M73 10H81M90 10H102"/></g>'),
    lechuga: hojas('#84bb3c', '#d5ea98'), hojas: hojas('#4f8f35', '#a9d27a'),
    panceta: d(20, '<path fill="#b93a22" d="M4 8Q14 2 24 7T44 7T64 7T84 7T104 7L116 5V13Q106 18 96 14T76 14T56 14T36 14T16 14L4 16Z"/><path fill="none" stroke="#ffd0b0" stroke-width="3" d="M10 11Q20 7 30 10.500T50 10.500T70 10.500T90 10.500T110 9"/>'),
    jamon: hojas('#f09aa0', '#ffd3d3'), morrones: tiras('#e23b22'),
    huevo: d(24, '<path fill="#fffaf0" d="M8 13C10 5 30 8 40 6S70 3 84 7S114 8 112 14S92 21 76 19S44 23 30 20S6 20 8 13Z"/><path fill="#ffb81c" d="M46 9C48 1 74 1 76 9C76 14 46 14 46 9Z"/>'),
    salsa: salsa('#f7b98a'), mayonesa: salsa('#fffaf0'), ketchup: salsa('#d7301c'), barbacoa: salsa('#6b2410'), holandesa: salsa('#ffe07a'),
    tres: d(20, '<path fill="#ffc53a" d="M74 5Q100 2 113 6C117 11 106 13 102 12S92 18 87 17S76 13 72 12Z"/><path fill="#fffaf0" d="M7 6Q22 2 46 5L44 12C38 12 34 18 28 17S18 11 13 13S3 10 7 6Z"/><path fill="#d7301c" d="M40 5Q60 2 79 5C82 11 74 12 70 12S62 18 56 17S46 13 42 12S37 7 40 5Z"/>'),
    papas: d(62, '<g fill="#ffc53a"><path d="M14 6L21 4L26 34H17Z"/><path d="M40 4L47 7L43 34H34Z"/><path d="M26 2H34V34H25Z"/><path d="M6 14L12 12L20 36H12Z"/><path d="M49 12L55 15L48 36H40Z"/></g><path fill="#d7301c" d="M6 27Q30 38 54 27L49 56Q48 60 44 60H16Q12 60 11 56Z"/><path fill="none" stroke="#fff3d6" d="M22 46H38"/>', 60)
  };
})();
