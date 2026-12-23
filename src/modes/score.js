// Reglas del rompecabezas: puras y sin dependencias, para poder probarlas.
export const DIFICULTADES = {
  aprendiz: { nombre: 'Aprendiz', detalle: 'Las piezas grandes. Se orientan solas al acercarlas a su silueta.', radio: 4.2, angulo: 180, autogiro: true, siluetas: 2, factor: 1, objetivo: 90 },
  estandar: { nombre: 'Estándar', detalle: 'Todas las piezas. Tú las giras; la silueta de cada una te guía.', radio: 3.2, angulo: 32, autogiro: false, siluetas: 2, factor: 1.5, objetivo: 300 },
  experto: { nombre: 'Experto', detalle: 'Todas las piezas, margen estrecho y sin silueta destacada.', radio: 2, angulo: 18, autogiro: false, siluetas: 1, factor: 2.2, objetivo: 420 },
};
const lim = (v) => Math.min(1, Math.max(0, v));

/** Decide qué ocurre al soltar una pieza. `otra`: distancia a la zona libre ajena más próxima. */
export function evaluar({ dist, ang, otra = Infinity }, dif) {
  const d = DIFICULTADES[dif];
  if (dist <= d.radio) return ang <= d.angulo ? 'encaja' : 'girar';
  return otra < 1.6 ? 'zona-ajena' : 'fuera';
}
export function precision({ dist, ang }, dif) {
  const d = DIFICULTADES[dif], a = d.autogiro ? 0 : ang / d.angulo;
  return lim(1 - 0.5 * (dist / d.radio) - 0.5 * a);
}
export function puntuar({ precisiones, total, errores, segundos, dif, cronometro = true }) {
  const d = DIFICULTADES[dif], n = precisiones.length, media = n ? precisiones.reduce((a, b) => a + b, 0) / n : 0, avance = total ? n / total : 0;
  const montaje = Math.round(4000 * avance), exactitud = Math.round(4000 * media * avance);
  const tiempo = cronometro && avance === 1 ? Math.round(2000 * lim(1.25 - segundos / (d.objetivo * 2))) : 0;
  const penal = errores * 75;
  return { montaje, exactitud, tiempo, penal, media, factor: d.factor, total: Math.max(0, Math.round((montaje + exactitud + tiempo - penal) * d.factor)) };
}
export const reloj = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
