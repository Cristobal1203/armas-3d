// Datos que comparten el AK-47 y el Draco: cargadores compatibles, cartuchos de 7,62×39 mm y comportamiento del cerrojo.
const BASE = { acabado: 'Acero pavonado', texto: 'Chapa plana que se desliza para cerrar el tubo.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Acero']] };
const M = { cal: '762x39', R: 20.9, mat: 'acero_ak', matLabios: 'acero_ak', matBase: 'acero_ak', acabado: 'Acero pavonado', claro: false, base: 'k_base', elevador: 'k_elevador', placa: 'k_placa', colorElevador: 'acero_ak',
  piezas: { cuerpo: { texto: 'Caja curva de chapa con un lomo grueso detrás.', funcion: 'Aloja los cartuchos en dos columnas. Es curva porque los cartuchos son cónicos y, apilados, forman un arco.' }, elevador: { texto: 'Chapa que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: BASE } };
const dato = (n, f, ...m) => [['Capacidad', String(n)], ['Calibre', '7,62×39 mm'], ['Columnas', '2'], ...m, f];
/** Los de plástico: cambia el texto del cuerpo y de la base. */
const PO = { piezas: { ...M.piezas, cuerpo: { ...M.piezas.cuerpo, texto: 'Caja curva de plástico reforzado.' }, base: { acabado: 'Plástico', texto: 'Tapa del mismo material que el cuerpo.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Plástico']] } } };
const TAMBOR = { ...M, piezas: undefined, id: 'k75', nombre: 'Tambor de 75', cap: 75, R: 4000, L: 4.6, e: 'ak_torre', torre: 5, hondo: 11.8, zs: [0], aros: [7.1, 5.85], radio: 7.9, gordo: true, cuerpo: 'k_torre', base: 'k_tambor', placa: 'k_tapa', matTambor: 'acero_ak', texto: 'Tambor de acero con anillos estampados en las dos caras y una llave detrás.' };
/** Cargas de 7,62×39; `k` ajusta la velocidad al largo del cañón. */
const municion = (k) => {
  const v = (x) => Math.round((x * k) / 5) * 5, A = '#8a9070', G = '#a3a6a8', RO = '#8c2b25';
  return [
    { id: 'ps', bala: { total: 56, ojiva: 16.5, plano: 2.2 }, casco: A, sello: RO, culote: ['60', '75'], nombre: '57-N-231, reglamentaria', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 122, vel: v(718), texto: 'La militar soviética: vaina de acero lacado en verde, núcleo de acero y barniz rojo en la boca.' },
    { id: 't45', bala: { total: 56, ojiva: 16.5, plano: 2.2 }, casco: A, sello: RO, punta: '#2f6b45', largoPunta: 0.62, culote: ['17', '81'], nombre: 'T-45, trazadora', tipo: 'fmj', golpe: 0.98, tono: 1, vol: 1, gr: 117, vel: v(718), texto: 'Punta verde. Deja un rastro luminoso para ver hacia dónde va.' },
    { id: 'bz', bala: { total: 56, ojiva: 16.5, plano: 1.8 }, casco: A, sello: RO, punta: '#1c1c1e', largoPunta: 0.5, culote: ['711', '68'], nombre: 'BZ, incendiaria', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 120, vel: v(740), texto: 'Se reconoce por la punta negra; la real lleva además un aro rojo.' },
    { id: 'fmj', bala: { total: 56, ojiva: 16.5, plano: 2.2 }, casco: G, culote: ['TULA', '7.62x39'], nombre: '123 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 123, vel: v(738), texto: 'La civil más vendida: vaina de acero gris, sin latón.' },
    { id: 'lat', bala: { total: 56, ojiva: 16.5, plano: 2.2 }, culote: ['LAPUA', '7.62x39'], recocido: true, nombre: '123 gr con vaina de latón', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 123, vel: v(730), texto: 'Vaina de latón: se puede volver a cargar.' },
    { id: 'hp', bala: { total: 55, ojiva: 15.5, plano: 2.8 }, casco: G, culote: ['WOLF', '7.62x39'], nombre: '122 gr punta hueca', tipo: 'hp', golpe: 1, tono: 1.01, vol: 1, gr: 122, vel: v(730), texto: 'De punta abierta, para tiro civil.' },
    { id: 'sp', bala: { total: 55.4, ojiva: 14, plano: 3.4 }, casco: G, punta: '#75767a', largoPunta: 0.45, culote: ['BARNAUL', '7.62x39'], nombre: '154 gr punta blanda', tipo: 'fmj', golpe: 1.08, tono: 0.97, vol: 1.02, gr: 154, vel: v(641), texto: 'De caza: pesada, lenta y con el plomo a la vista en la punta.' },
  ];
};
export const kalash = { origen: [18, -0.75], M, dato, PO, TAMBOR, municion,
  comun: { calibres: { '762x39': '7,62×39 mm' }, origenMag: [18, -0.75], dentro: 5.6, pulsa: { boton: [0.16, 0, 0, 0] }, lejos: 2, corre: 'cerrojo', moviles: ['cerrojo'], tira: ['cerrojo'], eyector: true, cierraVacia: true, ladoSelector: 1, recorrido: 9.8, vaiven: true, cabeza: { pieza: 'cerrojo', libre: 0.8, giro: 0.6 }, /* llega hasta el fondo del cajón; medido en el modelo, no hay cifra publicada */ comprime: { pieza: 'muelle', atras: 1.65, delante: 15.6 }, ventana: [21.2, 1.0, 1.5] } };
