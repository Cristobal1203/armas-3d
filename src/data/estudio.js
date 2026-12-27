// Opciones del estudio fotográfico. Todo son datos: el modo está en `src/modes/estudio.js` y su panel en `src/ui/estudio.js`.

/** Fondos lisos (`tipo`) y paredes con textura (`tex`, `cm`: lo que mide una repetición). */
export const FONDOS = {
  liso: { nombre: 'Liso', tipo: 0 }, degradado: { nombre: 'Degradado', tipo: 1 }, halo: { nombre: 'Halo', tipo: 2 },
  hormigon: { nombre: 'Hormigón', tipo: 3, tex: 'concrete_wall_008', cm: 271, gris: 0.75 }, ladrillo: { nombre: 'Ladrillo', tipo: 3, tex: 'red_brick_03', cm: 100, gris: 0.25 },
  chapa: { nombre: 'Chapa', tipo: 3, tex: 'corrugated_iron_02', cm: 270, gris: 0.3 }, tablas: { nombre: 'Tablas', tipo: 3, tex: 'weathered_planks', cm: 200, gris: 0.2 }, persiana: { nombre: 'Persiana', tipo: 3, tex: 'painted_metal_shutter', cm: 200, gris: 0.4 },
  nada: { nombre: 'Transparente', tipo: 4 },
};
/** Superficies, a escala algo menor que la real para que se vea el grano de cerca. `reflejo` y `difuso` son su reflejo de serie y lo borroso que se ve. */
export const SUPERFICIES = {
  infinita: { nombre: 'Infinita', reflejo: 0, difuso: 0.35 },
  negra: { nombre: 'Acrílico negro', color: 0x060708, metal: 0, rug: 0.3, entorno: 0.25, reflejo: 0.55, difuso: 0.12 },
  blanca: { nombre: 'Acrílico blanco', color: 0xd9d9d6, metal: 0, rug: 0.3, reflejo: 0.3, difuso: 0.15 },
  acero: { nombre: 'Acero cepillado', color: 0x767b82, metal: 1, rug: 0.6, entorno: 0.6, comun: 'aluminio', cm: 26, relieve: 0.35, reflejo: 0.32, difuso: 0.55 },
  hormigon: { nombre: 'Hormigón', color: 0xffffff, tex: 'concrete_floor_worn_001', cm: 130, rug: 1, relieve: 1, reflejo: 0.08, difuso: 0.7 },
  pizarra: { nombre: 'Losa gris', color: 0x9a9da2, tex: 'large_grey_tiles', cm: 170, rug: 0.85, relieve: 0.8, reflejo: 0.08, difuso: 0.7 },
  roble: { nombre: 'Roble', color: 0xc9bfb2, tex: 'oak_veneer_01', cm: 70, rug: 0.9, relieve: 0.8, reflejo: 0.1, difuso: 0.6 },
  tablas: { nombre: 'Madera gris', color: 0xffffff, tex: 'wood_planks_grey', cm: 90, rug: 0.9, relieve: 1, reflejo: 0.05, difuso: 0.8 },
  goma: { nombre: 'Goma', color: 0xffffff, tex: 'rubber_tiles', cm: 110, rug: 0.95, relieve: 1, reflejo: 0.04, difuso: 0.8 },
  asfalto: { nombre: 'Asfalto', color: 0xb8bcc2, tex: 'asphalt_02', cm: 130, rug: 1, relieve: 1, reflejo: 0.1, difuso: 0.6 },
};
/**
 * Luces. Los ángulos se miden desde donde mira la cámara: 0 es de frente y 90, desde su derecha.
 * `cajas` son los paneles que se ven reflejados en el metal: [ancho, alto, [x, y, z], fuerza, color], con la cámara en +z.
 */
export const LUCES_FOTO = {
  estudio: { nombre: 'Estudio', v: { giro: -38, alto: 48, clave: 3.4, relleno: 0.7, lateral: 0.6, contra: 1.6, suave: 0.45 }, color: 0xfff4e6, lado: 0xe6eeff, borde: 0xeaf0ff },
  lateral: { nombre: 'Lateral', v: { giro: -82, alto: 24, clave: 4.6, relleno: 0.42, lateral: 0.25, contra: 1.9, suave: 0.3 }, color: 0xffffff, lado: 0xffffff, borde: 0xffffff, base: [0.015, 0.05], cajas: [[8, 34, [-26, 8, 6], 13], [3, 34, [26, 8, 2], 8], [30, 3, [0, 24, -6], 5]] },
  ambiental: { nombre: 'Ambiental', v: { giro: -20, alto: 70, clave: 1.5, relleno: 1.15, lateral: 0.3, contra: 0.5, suave: 1 }, color: 0xffffff, lado: 0xffffff, borde: 0xffffff, base: [0.32, 0.9], cajas: [[44, 34, [0, 26, 2], 3.2], [40, 14, [0, 5, 30], 1.1]] },
  cine: { nombre: 'Cinematográfica', v: { giro: -76, alto: 30, clave: 4, relleno: 0.6, lateral: 0.8, contra: 3.4, suave: 0.35 }, color: 0xffbe85, lado: 0x7fb4cc, borde: 0x7fc4e6, base: [0.01, 0.035], cajas: [[4, 30, [-25, 9, -9], 15, 0xffa860], [5, 28, [25, 8, 9], 6, 0x58a4c8], [36, 1.6, [0, 17, -20], 12, 0x9ad4f0]] },
  fria: { nombre: 'Fría', v: { giro: -34, alto: 50, clave: 3.2, relleno: 0.62, lateral: 0.7, contra: 2.2, suave: 0.45 }, color: 0xcfe2ff, lado: 0xa9ccff, borde: 0xc4dcff, tinte: 0xbcd6ff },
  calida: { nombre: 'Cálida', v: { giro: -44, alto: 38, clave: 3.6, relleno: 0.56, lateral: 0.5, contra: 1.8, suave: 0.5 }, color: 0xffd09a, lado: 0xffdcb8, borde: 0xffc88e, tinte: 0xffd6a8 },
};
/** Cómo se coloca el arma. `tumba`: hacia qué lado se acuesta. */
export const POSES = { flota: { nombre: 'Suspendida' }, pie: { nombre: 'De pie' }, izq: { nombre: 'Tumbada, lado izquierdo', tumba: 1 }, der: { nombre: 'Tumbada, lado derecho', tumba: -1 } };
export const FORMATOS = { libre: ['Ventana', 0], cine: ['21:9', 21 / 9], ancho: ['16:9', 16 / 9], foto: ['3:2', 1.5], clasico: ['4:3', 4 / 3], cuadrado: ['1:1', 1], retrato: ['4:5', 0.8], movil: ['9:16', 9 / 16] };
/** Lado largo de la imagen, en píxeles. */
export const TAMANOS = { 1280: 'HD', 1920: 'Full HD', 2560: '2K', 3840: '4K', 7680: '8K' };
/** Pasadas que se promedian al capturar: suavizan bordes y sombras. */
export const CALIDAD_FOTO = { 1: 'Rápida', 24: 'Alta', 64: 'Máxima' };

/** Límites de cada deslizador: [mínimo, máximo, paso]. También sanean lo que se lee del navegador. */
export const RANGOS = { luzFondo: [0, 2, 0.02], vineta: [0, 1, 0.02], reflejo: [0, 1, 0.01], sombra: [0, 1, 0.02], intensidad: [0, 2.5, 0.05], giro: [-180, 180, 1], alto: [5, 88, 1], clave: [0, 9, 0.1], relleno: [0, 2, 0.02], lateral: [0, 4, 0.05], contra: [0, 8, 0.1], suave: [0, 1, 0.02], exposicion: [0.5, 2.6, 0.05], lente: [24, 135, 1], altura: [0, 14, 0.1], rota: [-180, 180, 1], inclina: [-45, 45, 1] };
export const BASE = {
  preset: 'oscuro', fondo: 'halo', color1: '#33363b', color2: '#0b0c0e', luzFondo: 1, vineta: 0.3, superficie: 'negra', reflejo: 0.55, sombra: 0.9,
  luz: 'estudio', intensidad: 1, ...LUCES_FOTO.estudio.v, exposicion: 1.4, sigue: true, lente: 50, pose: 'flota', altura: 1.2, rota: 0, inclina: 0, formato: 'ancho', tamano: 3840, calidad: 24,
};
const P = (nombre, luz, o) => ({ nombre, v: { luz, intensidad: 1, ...LUCES_FOTO[luz].v, luzFondo: 1, exposicion: 1.4, ...o } });
/** Ambientes completos: fondo, superficie y luz. No tocan la cámara, la pose ni el formato. */
export const PRESETS = {
  oscuro: P('Studio Dark', 'estudio', { fondo: 'halo', color1: '#33363b', color2: '#0b0c0e', vineta: 0.3, superficie: 'negra', reflejo: 0.55, sombra: 0.9 }),
  metal: P('Premium Metallic', 'lateral', { fondo: 'degradado', color1: '#7d848d', color2: '#1c1f23', vineta: 0.35, superficie: 'acero', reflejo: 0.34, sombra: 0.9, exposicion: 1.6 }),
  industrial: P('Industrial', 'estudio', { fondo: 'hormigon', color1: '#ffffff', color2: '#0b0c0e', vineta: 0.35, superficie: 'hormigon', reflejo: 0.1, sombra: 1, giro: -58, alto: 40 }),
  cine: P('Cinematic', 'cine', { fondo: 'halo', color1: '#1c3440', color2: '#040607', vineta: 0.55, superficie: 'asfalto', reflejo: 0.28, sombra: 1, exposicion: 1.5 }),
  minimo: P('Minimalist', 'ambiental', { fondo: 'liso', color1: '#e9e8e4', color2: '#cfcdc7', vineta: 0.06, superficie: 'infinita', reflejo: 0, sombra: 0.6 }),
  contraste: P('High Contrast', 'lateral', { fondo: 'halo', color1: '#f2f2f0', color2: '#5b5d60', vineta: 0.25, superficie: 'negra', reflejo: 0.7, sombra: 1, clave: 6.4, relleno: 0.24, contra: 3.2, suave: 0.12, exposicion: 1.5 }),
};
const tabla = { fondo: FONDOS, superficie: SUPERFICIES, luz: LUCES_FOTO, pose: POSES, formato: FORMATOS, tamano: TAMANOS, calidad: CALIDAD_FOTO };
/** Completa y corrige una configuración leída del navegador: lo que falte o no exista vuelve a su valor de serie. */
export function sanear(c) {
  const r = { ...BASE }; if (!c || typeof c !== 'object') return r;
  for (const k in tabla) if (Object.hasOwn(tabla[k], c[k])) r[k] = typeof BASE[k] === 'number' ? +c[k] : c[k];
  for (const [k, [a, b]] of Object.entries(RANGOS)) if (Number.isFinite(c[k])) r[k] = Math.min(b, Math.max(a, c[k]));
  for (const k of ['color1', 'color2']) if (/^#[0-9a-f]{6}$/i.test(c[k])) r[k] = c[k];
  if (typeof c.sigue === 'boolean') r.sigue = c.sigue; r.preset = Object.hasOwn(PRESETS, c.preset) ? c.preset : null; return r;
}
/** Nombre de archivo válido en Windows, Mac y Linux. */
export const nombreArchivo = (t, serie = 'captura') => { const s = String(t ?? '').replace(/\.png$/i, '').replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '').slice(0, 100).trim(); return `${!s || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(s) ? serie : s}.png`; };
/** Medidas de la imagen para una proporción y un lado largo; siempre pares. */
export const medidas = (razon, lado) => { const p = (n) => Math.max(2, Math.round(n / 2) * 2); return razon >= 1 ? [p(lado), p(lado / razon)] : [p(lado * razon), p(lado)]; };
/** Trozos en que se dibuja una imagen que no cabe de una vez. */
export function trozos(w, h, max) { const nx = Math.ceil(w / max), ny = Math.ceil(h / max), l = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = Math.round((i * w) / nx), y = Math.round((j * h) / ny); l.push([x, y, Math.round(((i + 1) * w) / nx) - x, Math.round(((j + 1) * h) / ny) - y]); } return l; }
