// Datos visuales y de juego. `explode`: separación en el despiece; `mesa`: posición inicial [x, z, giro].
// `sym`: giros que dejan la pieza visualmente igual y que el rompecabezas acepta como válidos.
import { INFO } from './info.js';
export const PART_DATA = [
  { id: 'armazon', nombre: 'Armazón', grupo: 'Exterior', acabado: 'Polímero coyote', texto: 'La pieza más grande. Reúne la empuñadura texturizada, el guardamonte y el carril delantero.', explode: [0, 0, 0], mesa: [-23, 9, 0.25] },
  { id: 'corredera', nombre: 'Corredera', grupo: 'Exterior', acabado: 'Metal coyote satinado', texto: 'Volumen superior de metal, con estrías traseras, morro biselado y ventana lateral.', explode: [0, 6.4, 0], mesa: [1, 16.5, -0.1] },
  { id: 'canon', nombre: 'Cañón', grupo: 'Interior simplificado', acabado: 'Acero oscuro', texto: 'Volumen macizo decorativo. Solo asoma por la ventana y por el frente.', explode: [0, 4.1, 0], mesa: [21, 17, 0.15] },
  { id: 'muelle', nombre: 'Guía con muelle', grupo: 'Interior simplificado', acabado: 'Acero claro', texto: 'Hélice decorativa sobre una varilla. No tiene movimiento.', explode: [0, 1.9, 0], mesa: [21, 12.5, -0.2], sym: 'ejeX' },
  { id: 'nucleo', nombre: 'Núcleo visual', grupo: 'Interior simplificado', acabado: 'Polímero negro', texto: 'Bloque abstracto que rellena el interior. No representa ningún mecanismo.', explode: [0, 1.9, 0], mesa: [32, 14, 0.5], sym: ['y'] },
  { id: 'cargador', nombre: 'Cargador', grupo: 'Exterior', acabado: 'Polímero coyote', texto: 'Cuerpo hueco con testigos numerados. En exhibición y despiece puedes cambiarlo por otro.', explode: [-9.6, -0.4, 0], mesa: [-3.5, 8, 0.6] },
  { id: 'base', nombre: 'Base del cargador', grupo: 'Exterior', acabado: 'Polímero coyote', texto: 'Remate inferior de la empuñadura, con el frente redondeado.', explode: [-9.6, -2.6, 0], mesa: [6.5, 9.5, -0.5] },
  { id: 'lomo', nombre: 'Panel trasero', grupo: 'Exterior', acabado: 'Polímero coyote', texto: 'Cubierta curva del lomo. Comparte la textura de la empuñadura.', explode: [-3.4, 0, 0], mesa: [13, 9, 0.4] },
  { id: 'gatillo', nombre: 'Gatillo', grupo: 'Controles', acabado: 'Polímero negro', texto: 'Perfil anguloso con la lengüeta del seguro en el centro, estriada y con su pasador de acero. Al disparar, primero se hunde la lengüeta y después retrocede el gatillo.', explode: [0.6, -0.4, 5], mesa: [20.5, 7.5, 0.7] },
  { id: 'reten_der', nombre: 'Retén derecho', grupo: 'Controles', acabado: 'Acero negro', texto: 'Mando compacto estriado del lado derecho, reflejo del izquierdo.', explode: [-1.2, 0.2, 4], mesa: [25.5, 8.5, -0.3] },
  { id: 'reten_izq', nombre: 'Retén izquierdo', grupo: 'Controles', acabado: 'Acero negro', texto: 'Mando compacto estriado del lado izquierdo, sobre un pequeño apoyo.', explode: [0, 0.2, -4], mesa: [31.5, 9, 0.3] },
  { id: 'palanca', nombre: 'Palanca lateral', grupo: 'Controles', acabado: 'Acero negro', texto: 'Barra corta estriada que asoma por los dos costados del armazón.', explode: [2.6, 0, 5], mesa: [14, 13.5, 0.9], sym: ['x', 'y', 'z'] },
  { id: 'boton', nombre: 'Botón lateral', grupo: 'Controles', acabado: 'Polímero negro', texto: 'Pulsador estriado situado detrás del guardamonte. Púlsalo en exhibición y el cargador cae.', explode: [0, 0, -4], mesa: [9, 13.2, 0.2] },
  { id: 'mira_delantera', nombre: 'Mira delantera', grupo: 'Miras', acabado: 'Acero negro', texto: 'Bloque pequeño con un punto verde y aro blanco.', explode: [0, 8, 0], mesa: [13.5, 19.5, 0.5] },
  { id: 'mira_trasera', nombre: 'Mira trasera', grupo: 'Miras', acabado: 'Acero negro', texto: 'Bloque ancho con muesca central y dos puntos.', explode: [0, 8, 0], mesa: [-11, 17, -0.4] },
  { id: 'tapa', nombre: 'Tapa posterior', grupo: 'Exterior', acabado: 'Coyote, como la corredera', texto: 'Placa que cierra el extremo trasero de la corredera.', explode: [-2.4, 6.4, 0], mesa: [-15, 18.5, 0.8] },
  { id: 'selector', nombre: 'Selector de modo', grupo: 'Accesorios', acabado: 'Metal coyote satinado', texto: 'Bloque coyote tras la corredera, con «GLOCK» en blanco. Su botón asoma a la izquierda en automático y a la derecha en ráfaga de 3. Es macizo, solo visual.', explode: [-6.2, 6.4, 0], mesa: [-9.5, 20.5, 0.5] },
  { id: 'extractor', nombre: 'Lámina lateral', grupo: 'Controles', acabado: 'Acero negro', texto: 'Tira oscura situada detrás de la ventana de la corredera.', explode: [0, 6.4, 3], mesa: [-20, 19, 0.2] },
  { id: 'linterna', nombre: 'Linterna', grupo: 'Accesorios', acabado: 'Metal coyote y negro', texto: 'Linterna compacta tipo TLR-7 A bajo el cañón, con cabezal negro, tornillo lateral y pulsadores traseros.', explode: [2.6, -2.6, 0], mesa: [33.5, 19.5, 0.35] },
  { id: 'visor', nombre: 'Visor réflex', grupo: 'Accesorios', acabado: 'Aluminio negro y vidrio', texto: 'Visor de ventana abierta tipo Holosun HS507C, con nervios, botones laterales y punto rojo.', explode: [0, 8.4, 0], mesa: [-34, 20, 0.3] },
  { id: 'anilla', nombre: 'Anilla portafiador', grupo: 'Exterior', acabado: 'Polímero negro', texto: 'Anilla del talón de la empuñadura, rasgo reconocible del 19X.', explode: [-2.4, -1.6, 0], mesa: [-26, 19, -0.6] },
];
for (const p of PART_DATA) Object.assign(p, INFO[p.id]);
// En «Aprendiz» estas piezas ya aparecen colocadas.
export const PRECOLOCADAS = ['selector', 'reten_izq', 'reten_der', 'palanca', 'boton', 'extractor', 'tapa', 'nucleo', 'anilla', 'gatillo', 'lomo'];

/** Posiciones del selector, vistas desde atrás: desplazamiento lateral del pasador (izquierda negativa). */
export const MODOS = { auto: { nombre: 'Automático', lado: -0.24 }, rafaga: { nombre: 'Ráfaga de 3', lado: 0.24 } };
