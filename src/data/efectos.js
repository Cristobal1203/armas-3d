// Qué se ve al disparar cada carga y al dar en el blanco. Solo aspecto, para el juego.
// Colores y comportamiento, de los artículos de Wikipedia sobre munición trazadora, incendiaria, frangible, de punta hueca y sobre el fogonazo; los tamaños son del juego.
import { MUNICIONES } from './municiones.js';
const ROJA = 0xff4a26, VERDE = 0x62ff6a;
/** Trazadoras: color del rastro. El estroncio arde en rojo; las soviéticas, en verde. */
const TRAZA = { '556:m856': ROJA, '556:m196': ROJA, '762:m62': ROJA, '762:m276': 0x7a2a20, '50bmg:m17': ROJA, '50bmg:m20': ROJA, '45acp:m26': ROJA, '57:l191': ROJA, '762x39:t45': VERDE, '762x25:pt': VERDE };
/** Incendiarias: destello al dar. */
const FUEGO = { '762x25:p41': 1, '762x39:bz': 1.1, '50bmg:m8': 1.7, '50bmg:m1': 2, '50bmg:m20': 1.7, '50bmg:mk211': 2.8 };
const DURAS = new Set(['556:m855', '556:a1', '556:m995', '762:a1', '762:m61', '50bmg:fmj', '50bmg:m2ap', '50bmg:m903', '57:ss190', '762x25:pst', '762x39:ps']);
const ROMPE = /^(frang|vmax)/, FINA = /^(gd|hst|ftx|cd|xtp|gold|eld|sst|ttsx|sub2|sub1)/, cache = new Map();
/** Ficha de efectos de una carga: rastro, fogonazo, humo, chispas, polvo, agujero y dos frases que lo explican. */
export function efectoDe(cal, b) {
  const k = `${cal}:${b.id}`; if (cache.has(k)) return cache.get(k);
  const traza = TRAZA[k], fuego = FUEGO[k] ?? 0, dura = DURAS.has(k), rompe = ROMPE.test(b.id), plomo = !!b.plomo || /^duro/.test(b.id) || (cal === '22lr' && !b.cobre), sint = !!b.camisa && /sint/.test(b.nombre), lenta = b.vel < 335, funda = b.id === 'm903', hueca = b.tipo === 'hp', plana = b.tipo === 'plana' || b.tipo === 'swc', fina = FINA.test(b.id), barata = !!b.casco && !fina && /acero/.test(b.nombre + b.texto);
  const J = (b.gr * 6.48e-5 * b.vel * b.vel) / 2, fuerza = Math.min(2.4, Math.max(0.45, (J / 550) ** 0.32));
  const sale = traza && k === '762:m276' ? 'Rastro muy tenue: apenas se ve a simple vista.' : traza ? `Deja un rastro ${traza === VERDE ? 'verde' : 'rojo'} que se enciende a poca distancia de la boca.` : funda ? 'La funda ámbar se abre al salir y cae en trozos.' : lenta ? 'Fogonazo pequeño y sin chasquido: no pasa de la velocidad del sonido.' : plomo ? 'Más humo de lo normal, por el plomo y su lubricante.' : fina ? 'Fogonazo reducido: estas cargas suelen llevar pólvora de poca llama.' : barata ? 'Algo más de humo y de restos de pólvora encendidos.' : sint ? 'Menos humo: el plástico evita que el plomo toque el cañón.' : fuerza > 1.4 ? 'Fogonazo grande, con una segunda llama delante de la boca.' : 'Fogonazo corto y algo de humo.';
  const da = fuego > 2 ? 'Destello blanco muy vivo, chispas y humo.' : fuego ? 'Destello y chispas al dar.' : rompe ? 'Se deshace en polvo y trozos finos.' : funda || dura ? 'Agujero limpio; en acero, muchas chispas.' : plomo ? 'Se aplasta y deja una mancha gris.' : hueca ? 'Agujero redondo y limpio en papel; en algo blando se abre como una seta.' : plana ? 'Corta el papel como un sacabocados: agujero redondo y limpio.' : 'Agujero algo menor que la bala, con el papel rasgado alrededor.';
  const r = { traza, tenue: k === '762:m276', fuego, funda, sale, da, fuerza, lenta, llama: (lenta ? 0.45 : 1) * (fina ? 0.65 : barata ? 1.15 : 1), humo: (plomo ? 1.7 : barata ? 1.4 : sint ? 0.6 : 1) * (lenta ? 0.8 : 1), chispas: fuego ? 26 : dura ? 22 : rompe || plomo ? 4 : barata ? 14 : 8, polvo: rompe ? 2.2 : 1, color: rompe ? 0x9a8a78 : plomo ? 0x6d7074 : 0xb9b2a4, limpio: hueca || plana || funda || dura, cerco: plomo ? 0x55585c : hueca || plana ? 0x3a3a3a : 0xe9e2d2, calibre: MUNICIONES[cal]?.bala ?? 9 };
  cache.set(k, r); return r;
}
/** Granadas del M203 del juego: color de la ojiva y lo que hacen al dar. */
export const GRANADAS = {
  practica: { nombre: 'M781, de práctica', ojiva: 0x2f5f9a, texto: 'Se rompe al dar y deja una nube de polvo naranja.' }, explosiva: { nombre: 'M433', ojiva: 0xc8982f, texto: 'Ojiva dorada. Destello, chispas y humo oscuro.' },
  humo: { nombre: 'M713, de señales', ojiva: 0xa3262b, texto: 'Suelta humo rojo durante unos segundos.' }, bengala: { nombre: 'M583, bengala', ojiva: 0xe6e6e2, texto: 'Se enciende en el aire y baja despacio con su paracaídas.' },
};
/** Cuánto cambia el retroceso con cada accesorio puesto (1, nada). */
export const APOYO = { vertical: 0.82, corta: 0.86, bipode: 0.6, tope: 0.92, paneles: 0.95, m203: 0.88, monopie: 0.88, correa: 0.96, ctr: 0.97, sopmod: 0.96, cachas_goma: 0.94, freno: 0.88, abierto: 0.68, 'culata:plegada': 1.28, 'version:radian': 0.8, recogida: 1.07, bajada: 0.8, tapas: 0.97 };
/** Cuánto cambia la llama con lo que lleva en la boca. */
export const LLAMA = { bocacha: 0.7, tuerca: 1.3, tapon: 1.35, protector: 1.1 };
