import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
/** Dirección de un recurso, también cuando la web vive en una subcarpeta, como en GitHub Pages. */
export const ruta = (p) => import.meta.env.BASE_URL + p.slice(1);
/** Carga un modelo, comprimido o no. */
export const cargarGLB = (p, manager) => new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder).loadAsync(ruta(p));
