// Cargas de cada calibre que comparten todas las armas. Cada arma conserva las suyas y suma las de aquí que no tenga.
// Pesos, colores y velocidades publicados (fabricantes y Wikipedia), en m/s con el cañón de prueba; `conCargas` los ajusta al arma. Solo información y aspecto.
// tipo: forma de la bala; punta y largoPunta: color de la punta; aro: anillo bajo ella; camisa: bala pintada entera; casco: vaina que no es de latón; presion: +P.
const ROJO = '#a3262b', NARANJA = '#d8691f', NEGRO = '#1b1c1e', NIQ = '#c9c9c4', ACERO = '#8b8c86', SIN = '#b3252b', N = { fulminante: 'niquel' };
const c = (id, nombre, tipo, gr, vel, texto, o = {}) => ({ id, nombre, tipo, gr, vel, texto, ...o });
/** `base`: peso y velocidad publicada de la carga corriente, con la que se comparan las demás. */
export const CARGAS = {
  '9mm': { base: [115, 360], l: [
    c('hp115', '115 gr punta hueca', 'hp', 115, 352, 'Punta hueca ligera, de las primeras que se hicieron para defensa.', { ...N, culote: ['FEDERAL', '9mm LUGER'] }),
    c('gd124', '124 gr punta hueca +P', 'hp', 124, 372, 'Gold Dot de Speer: la camisa va unida al núcleo. El +P indica más presión de la normal.', { ...N, casco: NIQ, culote: ['SPEER', '9mm +P'], presion: true }),
    c('cd135', '135 gr FlexLock', 'fmj', 135, 308, 'Critical Duty de Hornady: el hueco de la punta va relleno de plástico rojo.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.13, culote: ['HORNADY', '9mm LUGER'] }),
    c('ftx115', '115 gr FTX', 'fmj', 115, 347, 'Critical Defense de Hornady, con relleno rojo en la punta y vaina niquelada.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.13, culote: ['HORNADY', '9mm LUGER'] }),
    c('syn124', '124 gr de camisa sintética', 'plana', 124, 350, 'Syntech de Federal: la bala va cubierta de plástico rojo en vez de cobre y ensucia menos el cañón.', { camisa: SIN, culote: ['FEDERAL', '9mm LUGER'] }),
    c('m1152', 'M1152, 115 gr', 'plana', 115, 402, 'Encamisada de punta plana del ejército de EE. UU., creada con las pistolas M17 y M18.', { ...N, cruz: true, culote: ['WIN', '9mm'], presion: true }),
    c('frang', '100 gr frangible', 'plana', 100, 378, 'Bala de polvo de cobre prensado, sin plomo. Se deshace al dar en acero y se usa para entrenar.', { camisa: '#7d5640', culote: ['FRANG', '9mm'] }),
    c('acero', '115 gr con vaina de acero', 'fmj', 115, 350, 'Munición económica: vaina de acero gris en vez de latón.', { casco: ACERO, culote: ['WOLF', '9mm LUGER'] }),
    c('mas115', '115 gr punta hueca +P+', 'hp', 115, 427, 'De las más rápidas del calibre. El +P+ no tiene límite de presión normalizado.', { ...N, casco: NIQ, culote: ['UNDERWOOD', '9mm +P+'], presion: true }),
  ] },
  '40sw': { base: [180, 300], l: [
    c('fmj', '180 gr encamisada', 'fmj', 180, 300, 'La carga clásica del calibre, con punta plana.', { culote: ['BLAZER', '40 S&W'] }),
    c('fmj165', '165 gr encamisada', 'fmj', 165, 344, 'Más ligera y rápida, muy usada para practicar.', { culote: ['FEDERAL', '40 S&W'] }),
    c('hp', '165 gr punta hueca', 'hp', 165, 350, 'Gold Dot de Speer, con la camisa unida al núcleo.', { ...N, casco: NIQ, culote: ['SPEER', '40 S&W'] }),
    c('hst180', '180 gr punta hueca', 'hp', 180, 308, 'HST de Federal, la más pesada de las habituales.', { ...N, casco: NIQ, culote: ['FEDERAL', '40 S&W'] }),
    c('hst155', '155 gr punta hueca', 'hp', 155, 353, 'HST de Federal en peso intermedio.', { ...N, casco: NIQ, culote: ['FEDERAL', '40 S&W'] }),
    c('cd175', '175 gr FlexLock', 'fmj', 175, 308, 'Critical Duty de Hornady, con relleno de plástico rojo en la punta.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.1, culote: ['HORNADY', '40 S&W'] }),
    c('hp135', '135 gr punta hueca', 'hp', 135, 427, 'La más ligera y rápida de la lista, de Underwood.', { ...N, casco: NIQ, culote: ['UNDERWOOD', '40 S&W'] }),
    c('syn165', '165 gr de camisa sintética', 'fmj', 165, 344, 'Syntech de Federal, cubierta de plástico rojo en vez de cobre.', { camisa: SIN, culote: ['FEDERAL', '40 S&W'] }),
    c('acero', '180 gr con vaina de acero', 'fmj', 180, 300, 'Munición económica, con la vaina de acero gris.', { casco: ACERO, culote: ['WOLF', '40 S&W'] }),
  ] },
  '50ae': { base: [300, 450], l: [
    c('gd300', '300 gr punta hueca unida', 'hp', 300, 472, 'Gold Dot de Speer, con la camisa unida al núcleo. La más rápida de la lista.', { ...N, casco: NIQ, culote: ['SPEER', '50 AE'] }),
    c('uchp325', '325 gr punta hueca', 'hp', 325, 442, 'De Speer: camisa de cobre uniforme y algo más de peso.', { culote: ['SPEER', '50 AE'] }),
    c('sp400', '400 gr punta blanda', 'plana', 400, 366, 'Muy pesada, para caza a corta distancia.', { culote: ['50', 'AE'] }),
    c('sub460', '460 gr subsónica', 'plana', 460, 320, 'La más pesada. No pasa de la velocidad del sonido.', { plomo: true, culote: ['50', 'AE'] }),
  ] },
  '44mag': { base: [240, 450], l: [
    c('sjhp240', '240 gr semiencamisada hueca', 'hp', 240, 360, 'Punta de plomo a la vista y presión moderada.', { culote: ['WIN', '44 REM MAG'] }),
    c('gd270', '270 gr punta blanda', 'plana', 270, 472, 'Gold Dot de Speer para caza: pesada y muy rápida.', { ...N, casco: NIQ, culote: ['SPEER', '44 MAG'] }),
    c('sp300', '300 gr punta blanda', 'plana', 300, 381, 'Penetra mucho; se usa en caza mayor.', { culote: ['FEDERAL', '44 REM MAG'] }),
    c('duro340', '340 gr de plomo duro', 'swc', 340, 434, 'Bala maciza de plomo endurecido, la más fuerte del calibre en esta lista.', { ...N, casco: NIQ, camisa: '#6f7274', culote: ['UNDERWOOD', '44 MAG'] }),
  ] },
  '357mag': { base: [158, 378], l: [
    c('fmj158', '158 gr encamisada plana', 'plana', 158, 378, 'La habitual para practicar, con la punta plana.', { culote: ['MAGTECH', '357 MAG'] }),
    c('sp180', '180 gr punta blanda', 'plana', 180, 427, 'Pesada y rápida, para caza.', { culote: ['UNDERWOOD', '357 MAG'] }),
    c('duro200', '200 gr de plomo duro', 'swc', 200, 366, 'La más pesada, de plomo endurecido sin camisa.', { ...N, casco: NIQ, camisa: '#6f7274', culote: ['UNDERWOOD', '357 MAG'] }),
  ] },
  '10mm': { base: [180, 396], l: [
    c('xtp155', '155 gr punta hueca', 'hp', 155, 457, 'XTP de Hornady cargada por Underwood: la más rápida de la lista.', { ...N, casco: NIQ, culote: ['UNDERWOOD', '10mm AUTO'] }),
    c('fmj155', '155 gr encamisada', 'fmj', 155, 457, 'De Underwood, con punta plana. Ligera y muy rápida.', { ...N, casco: NIQ, culote: ['UNDERWOOD', '10mm AUTO'] }),
    c('norma200', '200 gr encamisada', 'fmj', 200, 366, 'Como la primera que fabricó Norma, en 1983, para la pistola Bren Ten.', { culote: ['NORMA', '10mm AUTO'] }),
    c('cd175', '175 gr FlexLock', 'fmj', 175, 354, 'Critical Duty de Hornady, con relleno de plástico rojo en la punta.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.1, culote: ['HORNADY', '10mm AUTO'] }),
    c('gd200', '200 gr punta hueca', 'hp', 200, 335, 'Gold Dot de Speer, con la camisa unida al núcleo.', { ...N, casco: NIQ, culote: ['SPEER', '10mm AUTO'] }),
    c('xtp180', '180 gr punta hueca', 'hp', 180, 389, 'XTP de Hornady, el peso clásico del calibre.', { culote: ['HORNADY', '10mm AUTO'] }),
    c('duro200', '200 gr de plomo duro', 'plana', 200, 381, 'Bala maciza de plomo endurecido, sin camisa, para el campo.', { ...N, casco: NIQ, camisa: '#6f7274', culote: ['UNDERWOOD', '10mm AUTO'] }),
    c('suave180', '180 gr reducida', 'fmj', 180, 314, 'Carga floja para entrenar, con la fuerza de un .40 S&W.', { culote: ['FEDERAL', '10mm AUTO'] }),
  ] },
  '45acp': { base: [230, 255], l: [
    c('hst230', '230 gr punta hueca', 'hp', 230, 271, 'HST de Federal, con el peso clásico del calibre.', { ...N, casco: NIQ, culote: ['FEDERAL', '45 AUTO'] }),
    c('hst230p', '230 gr punta hueca +P', 'hp', 230, 290, 'La misma bala con más presión de la normal.', { ...N, casco: NIQ, culote: ['FEDERAL', '45 AUTO+P'], presion: true }),
    c('xtp200', '200 gr punta hueca', 'hp', 200, 274, 'XTP de Hornady, un peso intermedio.', { culote: ['HORNADY', '45 AUTO'] }),
    c('ftx185', '185 gr FTX', 'fmj', 185, 274, 'Critical Defense de Hornady, con relleno rojo en la punta.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.13, culote: ['HORNADY', '45 AUTO'] }),
    c('swc', '185 gr de competición', 'swc', 185, 235, 'Bala con hombro y punta de cono recortado: deja en el papel un agujero redondo y limpio.', { culote: ['FEDERAL', '45 MATCH'] }),
    c('m26', 'M26 trazadora', 'fmj', 203, 270, 'De la Segunda Guerra Mundial, con la punta roja. Servía para hacer señales de emergencia.', { punta: ROJO, largoPunta: 0.45, culote: ['F A', '43'] }),
    c('syn230', '230 gr de camisa sintética', 'plana', 230, 253, 'Syntech de Federal, cubierta de plástico rojo en vez de cobre.', { camisa: SIN, culote: ['FEDERAL', '45 AUTO'] }),
    c('acero', '230 gr con vaina de acero', 'fmj', 230, 253, 'Munición económica, con la vaina de acero gris.', { casco: ACERO, culote: ['WOLF', '45 AUTO'] }),
  ] },
  '22lr': { base: [40, 384], l: [
    c('mini', 'Mini-Mag, 40 gr', 'fmj', 40, 376, 'De CCI: bala de plomo con baño de cobre.', { cobre: true }),
    c('stinger', 'Stinger, 32 gr', 'hp', 32, 500, 'De CCI, hiperveloz: bala ligera de punta hueca con baño de cobre y vaina niquelada.', { cobre: true, casco: NIQ }),
    c('std', '40 gr de velocidad normal', 'fmj', 40, 326, 'Plomo sin baño. No pasa de la velocidad del sonido y es la preferida para tiro de precisión.', { plomo: true }),
    c('quiet', 'Quiet-22, 40 gr', 'fmj', 40, 216, 'De CCI: muy lenta y poco ruidosa. En un arma real puede no mover el mecanismo automático.', { plomo: true }),
  ] },
  '32acp': { base: [71, 276], l: [
    c('hp65', '65 gr punta hueca', 'hp', 65, 282, 'Hydra-Shok de Federal.', { ...N, casco: NIQ, culote: ['FEDERAL', '32 AUTO'] }),
    c('plomo', '75 gr de plomo +P', 'plana', 75, 350, 'De Buffalo Bore: bala dura de plomo, con más presión de la normal.', { plomo: true, culote: ['BUFFALO', '32 +P'], presion: true }),
  ] },
  380: { base: [95, 299], l: [
    c('ftx90', '90 gr FTX', 'fmj', 90, 305, 'Critical Defense de Hornady, con relleno rojo en la punta.', { ...N, casco: NIQ, punta: ROJO, largoPunta: 0.12, culote: ['HORNADY', '380 AUTO'] }),
    c('hst99', '99 gr punta hueca', 'hp', 99, 314, 'HST de Federal, pensada para pistolas pequeñas.', { ...N, casco: NIQ, culote: ['FEDERAL', '380 AUTO'] }),
    c('acero', '94 gr con vaina de acero', 'fmj', 94, 288, 'Munición económica, con la vaina de acero gris.', { casco: ACERO, culote: ['WOLF', '380 AUTO'] }),
  ] },
  '25acp': { base: [50, 232], l: [
    c('hp22', '22 gr punta hueca +P', 'hp', 22, 533, 'Bala mínima y muy rápida.', { presion: true, culote: ['25 AUTO', '+P'] }),
    c('plomo', '60 gr de plomo', 'plana', 60, 259, 'La más pesada del calibre, de plomo sin camisa.', { plomo: true, culote: ['25', 'AUTO'] }),
  ] },
  '556': { base: [62, 948], l: [
    c('m193', 'M193 de 55 gr', 'fmj', 55, 990, 'La primera del ejército de EE. UU., de 1963. Sin color en la punta.', { recocido: true, cruz: false, culote: ['LC', '67'], bala: { ojiva: 12.4, plano: 1.1 } }),
    c('a1', 'M855A1 de 62 gr', 'pico', 62, 961, 'Sustituyó a la M855: sin plomo, con la punta de acero a la vista.', { recocido: true, cruz: true, culote: ['LC', '15'], punta: '#6f6557', largoPunta: 0.62, bala: { ojiva: 14, plano: 1 } }),
    c('m856', 'M856 trazadora, 64 gr', 'fmj', 64, 875, 'Deja un rastro de luz. Se distingue por la punta naranja.', { recocido: true, cruz: true, culote: ['LC', '08'], punta: NARANJA, largoPunta: 0.5, bala: { ojiva: 14.2, plano: 1 } }),
    c('m196', 'M196 trazadora, 54 gr', 'fmj', 54, 975, 'La pareja de la M193, con la punta roja.', { recocido: true, culote: ['LC', '71'], punta: ROJO, largoPunta: 0.5, bala: { ojiva: 12.4, plano: 1.1 } }),
    c('m995', 'M995 de 52 gr', 'fmj', 52, 1013, 'Carga militar con núcleo de tungsteno y punta negra.', { recocido: true, cruz: true, culote: ['LC', '99'], punta: NEGRO, largoPunta: 0.5, bala: { ojiva: 13.4, plano: 1.1 } }),
    c('mk318', 'Mk 318 de 62 gr', 'hp', 62, 892, 'De los Marines: punta abierta, con la mitad trasera de cobre macizo.', { recocido: true, cruz: true, culote: ['FC', '11'], bala: { ojiva: 12.6, plano: 1.7 } }),
    c('vmax', '55 gr V-Max', 'pico', 55, 988, 'De Hornady, para alimañas y blancos: punta de plástico rojo.', { culote: ['HORNADY', '223 REM'], punta: ROJO, largoPunta: 0.3, bala: { ojiva: 12.8, plano: 1.5 } }),
  ] },
  '762': { base: [147, 853], l: [
    c('a1', 'M80A1 de 130 gr', 'pico', 130, 930, 'La M80 sin plomo, con la punta de acero a la vista.', { recocido: true, cruz: true, culote: ['LC', '15'], punta: '#6f6557', largoPunta: 0.72, bala: { total: 71.1, ojiva: 18.6, plano: 1.1 } }),
    c('m62', 'M62 trazadora, 142 gr', 'fmj', 142, 856, 'Deja un rastro de luz. Lleva la punta naranja.', { recocido: true, cruz: true, culote: ['LC', '95'], punta: NARANJA, largoPunta: 0.62, bala: { total: 71.1, ojiva: 18.6, plano: 1.3 } }),
    c('m276', 'M276 trazadora tenue', 'fmj', 142, 856, 'Su rastro casi no se ve a simple vista: está pensada para visores nocturnos. Punta violeta.', { recocido: true, cruz: true, culote: ['LC', '98'], punta: '#6b4a94', largoPunta: 0.62, bala: { total: 71.1, ojiva: 18.6, plano: 1.3 } }),
    c('m61', 'M61 de 150 gr', 'fmj', 150.5, 855, 'Carga militar con núcleo de acero y punta negra.', { recocido: true, cruz: true, culote: ['LC', '72'], punta: NEGRO, largoPunta: 0.62, bala: { total: 71.1, ojiva: 19, plano: 1.2 } }),
    c('lr', 'M118LR de 175 gr', 'hp', 175, 792, 'La de los tiradores de precisión de EE. UU., con bala de punta abierta de Sierra.', { recocido: true, cruz: true, culote: ['LC', 'LR 05'], bala: { total: 71.8, ojiva: 18, plano: 1.5 } }),
  ] },
  '65cm': { base: [140, 826], l: [
    c('eldx', '143 gr ELD-X', 'pico', 143, 823, 'De Hornady, para caza a distancia. Punta de plástico rojo resistente al calor.', { culote: ['HORNADY', '6.5 CREED'], punta: ROJO, largoPunta: 0.34, bala: { ojiva: 19.6, plano: 1.4 } }),
    c('eld147', '147 gr ELD Match', 'pico', 147, 821, 'De Hornady, la más pesada de competición.', { culote: ['HORNADY', '6.5 CREED'], punta: ROJO, largoPunta: 0.34, bala: { ojiva: 20.4, plano: 1.3 } }),
    c('sst', '129 gr SST', 'pico', 129, 899, 'De Hornady, para caza, algo más ligera y rápida.', { culote: ['HORNADY', '6.5 CREED'], punta: ROJO, largoPunta: 0.34, bala: { ojiva: 17.4, plano: 1.6 } }),
    c('vmax95', '95 gr V-Max', 'pico', 95, 1006, 'De Hornady, muy ligera y rápida.', { culote: ['HORNADY', '6.5 CREED'], punta: ROJO, largoPunta: 0.34, bala: { total: 66, ojiva: 13, plano: 1.8 } }),
  ] },
  '300blk': { base: [125, 675], l: [
    c('vmax', '110 gr V-Max', 'pico', 110, 716, 'De Hornady: la más rápida de la lista, con punta de plástico rojo.', { culote: ['HORNADY', '300 BLK'], punta: ROJO, largoPunta: 0.3, bala: { ojiva: 15.6, plano: 2 } }),
    c('ttsx', '110 gr TTSX', 'pico', 110, 701, 'De Barnes: bala maciza de cobre con punta de plástico azul.', { culote: ['BARNES', '300 BLK'], punta: '#2f63b8', largoPunta: 0.3, bala: { ojiva: 17, plano: 1.8 } }),
    c('umc', '115 gr encamisada', 'fmj', 115, 700, 'UMC de Remington, de punta abierta y plana, para practicar.', { culote: ['R-P', '300 BLK'], bala: { ojiva: 14.4, plano: 2.4 } }),
    c('sub208', '208 gr subsónica', 'pico', 208, 311, 'De Hornady: bala larga y lenta para usar con silenciador.', { culote: ['HORNADY', '300 BLK'], punta: ROJO, largoPunta: 0.32, bala: { ojiva: 21, plano: 1.5 } }),
    c('sub190', '190 gr Sub-X', 'pico', 190, 320, 'De Hornady, subsónica, con punta de plástico gris.', { culote: ['HORNADY', '300 BLK'], punta: '#55585c', largoPunta: 0.34, bala: { ojiva: 19, plano: 2.2 } }),
  ] },
  '50bmg': { base: [661, 887], l: [
    c('m2ap', 'M2 AP', 'fmj', 706, 856, 'Carga militar con núcleo de acero, de la Segunda Guerra Mundial. Punta negra.', { recocido: true, punta: NEGRO, largoPunta: 1.1, culote: ['LC', '43'] }),
    c('m8', 'M8 API', 'fmj', 622, 930, 'Perforante e incendiaria. Se distingue por la punta plateada.', { recocido: true, punta: '#c3c6c8', largoPunta: 1.1, culote: ['LC', '54'] }),
    c('m1', 'M1 incendiaria', 'fmj', 633, 942, 'Usada por aviones en la Segunda Guerra Mundial. Punta azul claro.', { recocido: true, punta: '#7fb0d6', largoPunta: 1.1, culote: ['DM', '43'] }),
    c('m17', 'M17 trazadora', 'fmj', 643, 872, 'Deja un rastro de luz. Punta marrón.', { recocido: true, punta: '#6e3a24', largoPunta: 1.1, culote: ['LC', '87'] }),
    c('m20', 'M20 API-T', 'fmj', 619, 930, 'La M8 con trazadora: punta roja y un anillo de color aluminio.', { recocido: true, punta: ROJO, largoPunta: 0.95, aro: '#c3c6c8', culote: ['LC', '84'] }),
    c('mk211', 'Mk 211 Raufoss', 'fmj', 671, 914, 'Militar, de origen noruego. Punta verde con un anillo gris.', { recocido: true, punta: '#3d7a46', largoPunta: 0.95, aro: '#85888b', culote: ['WCC', '02'] }),
    c('m903', 'M903 SLAP', 'pico', 355, 1219, 'Bala fina dentro de una funda de plástico ámbar, que se separa al salir del cañón.', { recocido: true, camisa: '#b98524', punta: '#c3c6c8', largoPunta: 1.0, culote: ['WCC', '90'], bala: { ojiva: 34, plano: 3.4 } }),
    c('m1022', 'M1022 de precisión', 'fmj', 650, 838, 'Para tiradores: bala recubierta de verde oliva, sin color en la punta.', { recocido: true, camisa: '#59603a', culote: ['WCC', '08'] }),
  ] },
};
const cota = (v, a, b) => Math.min(b, Math.max(a, v)), red = (v) => Math.round(v * 100) / 100;
/** Suma a la munición de un arma las cargas comunes que no tenga. `sinPresion`: la real es antigua y sus cargas no llevan +P. */
export function conCargas(a) {
  const municion = Object.fromEntries(Object.entries(a.municion).map(([cal, l]) => {
    const q = CARGAS[cal]; if (!q) return [cal, l]; const b0 = l[0], k = b0.vel / (q.base[1] * Math.sqrt(q.base[0] / b0.gr)), p0 = b0.gr * b0.vel, hay = new Set(l.map((b) => b.id));
    return [cal, [...l, ...q.l.filter((b) => !hay.has(b.id) && !(a.sinPresion && b.presion)).map((b) => {
      const vel = Math.round((b.vel * k) / 5) * 5, p = (b.gr * vel) / p0, lenta = b0.vel > 345 && vel < 330; // el sonido sigue al empuje de la carga; por debajo de la velocidad del sonido falta el chasquido
      return { ...b, vel, golpe: red(b0.golpe * cota(p, 0.55, 1.35)), tono: red(b0.tono * cota(1 + (1 - p) * 0.12, 0.92, 1.08) * (lenta ? 0.94 : 1)), vol: red(b0.vol * cota(1 + (p - 1) * 0.35, 0.85, 1.12) * (lenta ? 0.88 : 1)) };
    })]];
  }));
  return { ...a, municion };
}
