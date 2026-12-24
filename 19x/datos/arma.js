// Glock 19X: configuración para el simulador.
import { PART_DATA, PRECOLOCADAS, MODOS } from './piezas.js';
import { CARGADORES, INCL, piezasDe, fondo } from './cargadores.js';
const MOVILES = ['corredera', 'tapa', 'selector', 'extractor', 'mira_delantera', 'mira_trasera', 'visor'];
export const GLOCK = {
  id: '19x', titulo: '19X', marca: 'Glock', lema: 'Una maqueta 3D para mirar de cerca, separar en piezas y volver a armar como un rompecabezas.', E: 1, pivote: [8, -4.2, 0], INCL,
  piezas: PART_DATA, precolocadas: PRECOLOCADAS, MODOS, modo: 'rafaga', calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [{ id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 360, texto: 'La habitual para practicar.' }, { id: 'nato', nombre: '124 gr NATO', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.05, gr: 124, vel: 360, texto: 'La carga militar, con algo más de presión.' }, { id: 'hp', nombre: '147 gr punta hueca, subsónica', tipo: 'hp', golpe: 0.9, tono: 0.93, vol: 0.82, gr: 147, vel: 300, texto: 'Pesada y lenta: no rompe la barrera del sonido.' }] },
  CARGADORES, piezasDe, fondo, primero: 'g17', paso: 5.8, quitaSelector: true, corre: 'corredera', brilloZ: 1,
  TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.07, golpe: 4 }, rafaga: { tiros: 3, cadencia: 60 / 1200, ciclo: 0.047, golpe: 2.3 }, auto: { tiros: Infinity, cadencia: 60 / 1200, ciclo: 0.047, golpe: 1.8 } }, rpm: 1200, rpmNota: 'La de la Glock 18, la versión automática de fábrica',
  moviles: MOVILES, tira: MOVILES, recorrido: 3.1, boca: [10.05, 5.5, 0], ventana: [1.5, 5.9, 1], vaina: 0.8, equipo: [], hojas: {}, bajo: -16.7, ejeSeguro: [7.8, -2.0], pulsa: { boton: [0, 0, 0.2] },
  sube: (s) => (s.tambor ? 8.4 : Math.max(0, s.largo * 0.97 + (s.base === 'base_ext' ? 2 : 0) - 2.4)), ojo: [-25, 6.7, 0], agarre: [-4, -3, 0],
  planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'palanca', 'linterna', 'visor'],
};
