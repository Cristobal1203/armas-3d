// Qué escenario lleva cada arma. Cada uno está en su archivo y solo se descarga el del arma abierta.
// `crea(obra)` levanta el decorado y devuelve: fondo (color lejano), niebla [desde, hasta], limites de la cámara [x0, x1, y0, y1, z0, z1] y lejos (alcance de la cámara).
export const ESCENARIOS = {
  '19x': { nombre: 'Búnker abovedado', carga: () => import('./19x.js') },
  'kuna': { nombre: 'Nave industrial', carga: () => import('./kuna.js') },
  'scorpion': { nombre: 'Galería facetada', carga: () => import('./scorpion.js') },
  'fiveseven': { nombre: 'Galería azul', carga: () => import('./fiveseven.js') },
  'm82': { nombre: 'Campo de larga distancia', carga: () => import('./m82.js') },
  'pitviper': { nombre: 'Escenario de competición', carga: () => import('./pitviper.js') },
  'glock18': { nombre: 'Túnel de ventilación', carga: () => import('./glock18.js') },
  'glock17g6': { nombre: 'Sala de retícula luminosa', carga: () => import('./glock17g6.js') },
  'glock17g5': { nombre: 'Galería de cinco calles', carga: () => import('./glock17g5.js') },
  'kimber': { nombre: 'Pabellón de montaña', carga: () => import('./kimber.js') },
  'luger': { nombre: 'Galería de 1900', carga: () => import('./luger.js') },
  'staccato': { nombre: 'Campo tejano', carga: () => import('./staccato.js') },
  'm4a1': { nombre: 'Polígono nocturno', carga: () => import('./m4a1.js') },
  'scar': { nombre: 'Hangar del desierto', carga: () => import('./scar.js') },
  'beretta93r': { nombre: 'Galería de arcos', carga: () => import('./beretta93r.js') },
  'colt1911': { nombre: 'Fábrica de Nueva Inglaterra', carga: () => import('./colt1911.js') },
  'mp40': { nombre: 'Taller de estampación', carga: () => import('./mp40.js') },
  'ppk': { nombre: 'Galería de Ulm', carga: () => import('./ppk.js') },
  'ak47': { nombre: 'Polígono nevado', carga: () => import('./ak47.js') },
  'draco': { nombre: 'Fortaleza de Transilvania', carga: () => import('./draco.js') },
};
