// Reparto de escaños del Congreso en el 29N, tal como lo publica el Ministerio del Interior.
// Datos copiados a mano de resultados.29neleccionesgenerales.es (getHome/2 y getPartidosColorAgrup),
// consultados el 30 nov a las 08:30. Es el escrutinio PROVISIONAL de la noche electoral: el definitivo
// lo hacen las juntas electorales provinciales en los días siguientes y puede mover algún escaño.
//
// - partido: id de La Gaveta si la candidatura es de uno de los nueve partidos de la web
//   (entonces se usan su nombre y su color de la web). Si no, nombre y color son los de Interior.
// - Orden: por escaños, y a igualdad de escaños, por votos.
import { ENLACES } from './fases';

export interface Candidatura {
  siglas: string; // como las publica Interior
  nombre: string; // denominación completa en Interior
  partido?: string;
  color?: string; // solo si no es un partido de la web
  escanos: number;
  votos: number;
  porcentaje: number; // sobre votos válidos
  escanos2023?: number; // solo si Interior la enlaza con una candidatura de 2023
}

/** Candidatura con escaño en 2023. `igual` = siglas de la de 2026 con la que la enlaza Interior (toma su color). */
export interface Candidatura2023 { siglas: string; nombre: string; escanos: number; igual?: string; color?: string }

export const RESULTADOS = {
  camara: 'Congreso de los Diputados',
  total: 350,
  mayoria: 176,
  provisional: true,
  escrutado: 99.99, // % de mesas
  actualizado: new Date('2026-11-30T03:12:39+01:00'),
  participacion: 79.52,
  fuente: 'Ministerio del Interior',
  url: ENLACES.resultados,
  candidaturas: [
    { siglas: 'PP', nombre: 'Partido Popular', partido: 'pp', escanos: 132, escanos2023: 137, votos: 9203551, porcentaje: 32.53 },
    { siglas: 'PSOE', nombre: 'Partido Socialista Obrero Español', partido: 'psoe', escanos: 116, escanos2023: 121, votos: 8168941, porcentaje: 28.87 },
    { siglas: 'VOX', nombre: 'Vox', partido: 'vox', escanos: 52, escanos2023: 33, votos: 4555225, porcentaje: 16.1 },
    { siglas: 'ERC', nombre: 'Esquerra Republicana de Catalunya', partido: 'erc', escanos: 11, escanos2023: 7, votos: 849520, porcentaje: 3 },
    { siglas: 'FA', nombre: 'Frente Amplio', partido: 'fa', escanos: 10, votos: 1434767, porcentaje: 5.07 },
    { siglas: 'EH BILDU', nombre: 'Euskal Herria Bildu', partido: 'bildu', escanos: 7, escanos2023: 6, votos: 514281, porcentaje: 1.81 },
    { siglas: 'JxCat', nombre: 'Junts per Catalunya', partido: 'junts', escanos: 5, escanos2023: 7, votos: 428895, porcentaje: 1.51 },
    { siglas: 'Adelante Andalucía', nombre: 'Adelante Andalucía', color: '#24C87F', escanos: 4, escanos2023: 0, votos: 541427, porcentaje: 1.91 },
    { siglas: 'Compromís-EUPV-Podem-ERPV', nombre: 'Compromís: Front Valencià', color: '#F15722', escanos: 3, votos: 395727, porcentaje: 1.39 },
    { siglas: 'BNG', nombre: 'Bloque Nacionalista Galego', color: '#76B2E1', escanos: 3, escanos2023: 1, votos: 287072, porcentaje: 1.01 },
    { siglas: 'EAJ-PNV', nombre: 'Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco', partido: 'pnv', escanos: 3, escanos2023: 5, votos: 257067, porcentaje: 0.9 },
    { siglas: 'CCa-1ºCAN', nombre: 'Coalición Canaria-Municipalistas Primero Canarias', color: '#E8C900', escanos: 2, votos: 129066, porcentaje: 0.45 },
    { siglas: 'UPN-PP', nombre: 'Unión del Pueblo Navarro en coalición con el Partido Popular', color: '#0556A1', escanos: 2, votos: 118540, porcentaje: 0.41 },
  ] satisfies Candidatura[] as Candidatura[],
  // Elecciones del 23 de julio de 2023, resultado definitivo, según la misma web de Interior (escrutinioAnt).
  // Interior solo enlaza con 2026 las que considera la misma candidatura: no enlaza Sumar con el Frente Amplio,
  // ni Coalición Canaria ni UPN con las coaliciones de 2026, así que esas llevan su propio color de 2023.
  anterior: {
    fecha: '23 jul 2023',
    candidaturas: [
      { siglas: 'PP', nombre: 'Partido Popular', escanos: 137, igual: 'PP' },
      { siglas: 'PSOE', nombre: 'Partido Socialista Obrero Español', escanos: 121, igual: 'PSOE' },
      { siglas: 'VOX', nombre: 'Vox', escanos: 33, igual: 'VOX' },
      { siglas: 'Sumar', nombre: 'Sumar', escanos: 31, color: '#FF0B57' },
      { siglas: 'ERC', nombre: 'Esquerra Republicana de Catalunya', escanos: 7, igual: 'ERC' },
      { siglas: 'Junts', nombre: 'Junts per Catalunya - Junts', escanos: 7, igual: 'JxCat' },
      { siglas: 'EH Bildu', nombre: 'Euskal Herria Bildu', escanos: 6, igual: 'EH BILDU' },
      { siglas: 'EAJ-PNV', nombre: 'Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco', escanos: 5, igual: 'EAJ-PNV' },
      { siglas: 'BNG', nombre: 'Bloque Nacionalista Galego', escanos: 1, igual: 'BNG' },
      { siglas: 'CCa', nombre: 'Coalición Canaria', escanos: 1, color: '#FEEC75' },
      { siglas: 'UPN', nombre: 'Unión del Pueblo Navarro', escanos: 1, color: '#0C007C' },
    ] satisfies Candidatura2023[] as Candidatura2023[],
  },
};

/** Posiciones de los escaños en el hemiciclo, de izquierda a derecha, en un semicírculo de radio 1 centrado en (0, 0). */
export function hemiciclo(total: number, filas = 10, interior = 0.4) {
  const radios = Array.from({ length: filas }, (_, i) => interior + ((1 - interior) * i) / (filas - 1));
  const suma = radios.reduce((a, b) => a + b, 0);
  // Escaños por fila, proporcionales al radio; el redondeo se corrige con los mayores restos.
  const exactos = radios.map((r) => (total * r) / suma);
  const n = exactos.map(Math.floor);
  const restos = exactos.map((x, i) => [x - n[i], i] as const).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < total - n.reduce((a, b) => a + b, 0); k++) n[restos[k][1]]++;
  const puntos = radios.flatMap((r, f) => Array.from({ length: n[f] }, (_, j) => ({ r, a: Math.PI - (j * Math.PI) / (n[f] - 1) })));
  // De izquierda a derecha por ángulo; a igual ángulo, de dentro afuera.
  puntos.sort((p, q) => q.a - p.a || p.r - q.r);
  const paso = (1 - interior) / (filas - 1);
  return { puntos: puntos.map((p) => ({ x: p.r * Math.cos(p.a), y: -p.r * Math.sin(p.a) })), radioPunto: paso * 0.4, interior };
}
