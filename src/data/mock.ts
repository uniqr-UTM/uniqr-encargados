/**
 * Datos FICTICIOS para la prueba de usabilidad. No corresponden a ninguna persona entrevistada.
 * Mismo escenario que la app del estudiante y el panel de Servicios Escolares:
 * lunes 30 de noviembre de 2026, 10:42. Los alumnos, folios y adeudos coinciden entre las tres.
 */
export const PASSWORD = 'uniqr2026';
export const RELOJ = { dia: 'Lunes 30 de noviembre', hora: 42 };

export type AreaId = 'electronica' | 'biblioteca';

export type Area = {
  id: AreaId;
  usuario: string;
  nombre: string;
  /** Qué se presta, en el lenguaje del área. */
  material: string;
  asistencia: boolean;
  /** Plazos que ofrece el área al prestar; el primero es el habitual. */
  plazos: { id: string; label: string; vence: string }[];
  catalogo: { id: string; nombre: string; disponibles: number }[];
  /** Cómo se guarda la identificación que deja el alumno (P3). */
  tarjetero: boolean;
};

export const AREAS: Record<AreaId, Area> = {
  electronica: {
    id: 'electronica', usuario: 'lab.electronica', nombre: 'Lab. de Electrónica', material: 'material', asistencia: false, tarjetero: false,
    plazos: [
      { id: 'practica', label: 'Fin de la práctica', vence: 'hoy, 14:00' },
      { id: 'dia', label: 'Fin del día', vence: 'hoy, 20:00' },
    ],
    catalogo: [
      { id: 'osc', nombre: 'Osciloscopio digital', disponibles: 4 },
      { id: 'mul', nombre: 'Multímetro digital', disponibles: 9 },
      { id: 'fue', nombre: 'Fuente de voltaje', disponibles: 6 },
      { id: 'gen', nombre: 'Generador de funciones', disponibles: 5 },
      { id: 'pun', nombre: 'Punta de osciloscopio', disponibles: 11 },
      { id: 'pro', nombre: 'Protoboard', disponibles: 14 },
      { id: 'cab', nombre: 'Juego de cables banana', disponibles: 0 },
    ],
  },
  biblioteca: {
    id: 'biblioteca', usuario: 'biblioteca', nombre: 'Biblioteca', material: 'libro', asistencia: true, tarjetero: true,
    plazos: [
      { id: 'semana', label: 'A domicilio, 7 días', vence: 'lun 7 dic, 20:00' },
      { id: 'sala', label: 'En sala', vence: 'hoy, 20:00' },
    ],
    catalogo: [
      { id: 'ste', nombre: 'Cálculo, de Stewart', disponibles: 2 },
      { id: 'res', nombre: 'Física, de Resnick', disponibles: 3 },
      { id: 'boy', nombre: 'Electrónica, de Boylestad', disponibles: 1 },
      { id: 'cha', nombre: 'Química, de Chang', disponibles: 4 },
      { id: 'tah', nombre: 'Investigación de operaciones, de Taha', disponibles: 0 },
    ],
  },
};

export type Alumno = {
  matricula: string;
  nombre: string;
  carrera: string;
  semestre: string;
  estatus: 'Inscrito' | 'Inscrita' | 'Baja en trámite';
  /** Horario obligatorio de biblioteca (solo si lo tiene). */
  biblioteca?: { horario: string; desde: number; hasta: number; horas: number; meta: number };
};

export const ALUMNOS: Alumno[] = [
  { matricula: '2023020145', nombre: 'Mariana López', carrera: 'Ingeniería Industrial', semestre: '7.º', estatus: 'Inscrita',
    biblioteca: { horario: 'lunes de 8:00 a 10:00', desde: 8, hasta: 10, horas: 14, meta: 20 } },
  { matricula: '2024020311', nombre: 'Mariana Lopez Ortiz', carrera: 'Ingeniería en Mecatrónica', semestre: '3.º', estatus: 'Inscrita' },
  { matricula: '2022010233', nombre: 'Jorge Ramírez Cruz', carrera: 'Ingeniería en Electrónica', semestre: '9.º', estatus: 'Inscrito' },
  { matricula: '2024060112', nombre: 'Luis Hernández Cruz', carrera: 'Física Aplicada', semestre: '3.º', estatus: 'Inscrito' },
  { matricula: '2021030087', nombre: 'Ana Sofía Pérez Ruiz', carrera: 'Ingeniería en Alimentos', semestre: '10.º', estatus: 'Baja en trámite' },
  { matricula: '2023050078', nombre: 'Daniela Torres Méndez', carrera: 'Ingeniería en Computación', semestre: '5.º', estatus: 'Inscrita' },
  { matricula: '2025010044', nombre: 'Héctor Jiménez Luna', carrera: 'Ingeniería en Diseño', semestre: '1.º', estatus: 'Inscrito',
    biblioteca: { horario: 'lunes de 10:00 a 12:00', desde: 10, hasta: 12, horas: 6, meta: 20 } },
  { matricula: '2022070019', nombre: 'Sofía Martínez Reyes', carrera: 'Matemáticas Aplicadas', semestre: '9.º', estatus: 'Inscrita',
    biblioteca: { horario: 'lunes de 10:00 a 12:00', desde: 10, hasta: 12, horas: 18, meta: 20 } },
  { matricula: '2020040056', nombre: 'Rubén Aquino Salas', carrera: 'Ingeniería en Mecatrónica', semestre: '10.º', estatus: 'Inscrito' },
];

export type EstadoDevolucion = 'bueno' | 'danado' | 'incompleto' | 'no-devuelto';
export const ESTADOS: Record<EstadoDevolucion, string> = {
  bueno: 'En buen estado',
  danado: 'Con daño',
  incompleto: 'Incompleto',
  'no-devuelto': 'No lo devolvió',
};

export type Prestamo = {
  folio: string;
  matricula: string;
  area: AreaId;
  material: string;
  prestado: string;
  vence: string;
  entrega: string;
  /** Identificación que dejó en el tarjetero (Biblioteca). */
  dejo?: string;
  hoy?: boolean;
  devuelto?: string;
  devolucion?: EstadoDevolucion;
  nota?: string;
  sinCredencial?: string;
  anulado?: string;
};

export const PRESTAMOS: Prestamo[] = [
  { folio: 'P-1051', matricula: '2023020145', area: 'electronica', material: 'Osciloscopio digital', prestado: 'hoy, 9:10', vence: 'hoy, 14:00', entrega: 'En buen estado', hoy: true },
  { folio: 'P-1052', matricula: '2023050078', area: 'electronica', material: 'Fuente de voltaje', prestado: 'hoy, 10:05', vence: 'hoy, 14:00', entrega: 'En buen estado', hoy: true },
  { folio: 'P-1050', matricula: '2022010233', area: 'electronica', material: 'Protoboard', prestado: 'hoy, 7:30', vence: 'hoy, 14:00', entrega: 'En buen estado', hoy: true, devuelto: 'hoy, 8:40', devolucion: 'bueno' },
  { folio: 'P-1049', matricula: '2025010044', area: 'electronica', material: 'Punta de osciloscopio', prestado: 'vie 27 nov, 9:00', vence: 'vie 27 nov, 14:00', entrega: 'En buen estado', devuelto: 'vie 27 nov, 12:40', devolucion: 'no-devuelto', nota: 'No la entregó al terminar la práctica.' },
  { folio: 'P-1030', matricula: '2023020145', area: 'electronica', material: 'Multímetro digital', prestado: 'mié 18 nov, 9:00', vence: 'mié 18 nov, 14:00', entrega: 'En buen estado', devuelto: 'mié 18 nov, 10:50', devolucion: 'bueno' },
  { folio: 'P-0961', matricula: '2022010233', area: 'electronica', material: 'Multímetro digital', prestado: 'lun 9 nov, 9:00', vence: 'lun 9 nov, 14:00', entrega: 'En buen estado', devuelto: 'lun 9 nov, 13:10', devolucion: 'incompleto', nota: 'Sin batería.' },
  { folio: 'P-1047', matricula: '2023020145', area: 'biblioteca', material: 'Cálculo, de Stewart', prestado: 'jue 26 nov, 12:30', vence: 'jue 3 dic, 20:00', entrega: 'En buen estado', dejo: 'INE' },
  { folio: 'P-0998', matricula: '2024060112', area: 'biblioteca', material: 'Física, de Resnick', prestado: 'vie 30 oct, 13:00', vence: 'vie 13 nov, 20:00', entrega: 'En buen estado', dejo: 'Credencial' },
];

export type Adeudo = {
  folio: string;
  matricula: string;
  area: string;
  areaId?: AreaId;
  prestamo?: string;
  detalle: string;
  solucion: string;
  desde: string;
  resuelto?: string;
};

/** Adeudos de todas las áreas: de otras áreas solo se muestra que existen y dónde (H7). */
export const ADEUDOS: Adeudo[] = [
  { folio: 'A-0093', matricula: '2025010044', area: 'Lab. de Electrónica', areaId: 'electronica', prestamo: 'P-1049', detalle: 'Punta de osciloscopio no devuelta', solucion: 'Devolverla o reponer una igual', desde: '27 nov' },
  { folio: 'A-0079', matricula: '2022010233', area: 'Lab. de Electrónica', areaId: 'electronica', prestamo: 'P-0961', detalle: 'Multímetro devuelto sin batería', solucion: 'Reponer la batería', desde: '9 nov', resuelto: '16 nov' },
  { folio: 'A-0091', matricula: '2024060112', area: 'Biblioteca', areaId: 'biblioteca', prestamo: 'P-0998', detalle: 'Libro sin devolver: Física, de Resnick', solucion: 'Devolver el libro en el mostrador', desde: '13 nov' },
  { folio: 'A-0087', matricula: '2023020145', area: 'Lab. de Química', detalle: 'Probeta de 100 ml devuelta astillada', solucion: 'Reponer una pieza igual', desde: '25 nov' },
  { folio: 'A-0083', matricula: '2023050078', area: 'Lab. de Química', detalle: 'Matraz Erlenmeyer de 250 ml roto', solucion: 'Reponer una pieza igual', desde: '20 nov' },
];

export type Reporte = {
  folio: string;
  matricula: string;
  area: AreaId;
  adeudo?: string;
  prestamo: string;
  motivo: string;
  detalle: string;
  recibido: string;
};

/** Reportes que enviaron los alumnos desde su app («Reportar un error»). */
export const REPORTES: Reporte[] = [
  {
    folio: 'R-0229', matricula: '2025010044', area: 'electronica', adeudo: 'A-0093', prestamo: 'P-1049', motivo: 'Ya lo devolví',
    detalle: 'La devolví el viernes a las 12, se la di al encargado junto con el osciloscopio.', recibido: 'sáb 28 nov, 9:15',
  },
];

export type Asistencia = { id: string; matricula: string; entrada: string; salida?: string; horas?: number };

/** Asistencias de hoy en la Biblioteca. */
export const ASISTENCIAS: Asistencia[] = [
  { id: 'b1', matricula: '2023020145', entrada: '8:00', salida: '10:00', horas: 2 },
  { id: 'b2', matricula: '2022070019', entrada: '10:00' },
];

export const alumno = (m: string) => ALUMNOS.find((a) => a.matricula === m);

/** El QR de la prueba contiene la matrícula; el formato real está por definirse (H11). */
export const leerQR = (data: string) => data.replace(/\D/g, '').slice(-10);

/** Sección del tarjetero según la inicial del primer apellido (P3). */
export function tarjetero(nombre: string) {
  const partes = nombre.split(' ');
  const apellido = partes.length > 2 ? partes[partes.length - 2] : partes[partes.length - 1];
  const l = apellido.normalize('NFD')[0].toUpperCase();
  return l <= 'L' ? 'A–L' : 'M–Z';
}

export const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Cifras del mes, de ejemplo, con los desgloses que hoy se hacen a mano (P1, P3; H2). */
export const MES: Record<AreaId, { titulo: string; nota: string; tablas: { titulo: string; filas: [string, number][] }[] }> = {
  electronica: {
    titulo: 'Uso del laboratorio, noviembre de 2026',
    nota: 'Sirve para el reporte trimestral de uso.',
    tablas: [
      { titulo: 'Préstamos por material', filas: [['Multímetro digital', 86], ['Protoboard', 74], ['Osciloscopio digital', 52], ['Fuente de voltaje', 41], ['Generador de funciones', 23], ['Punta de osciloscopio', 19]] },
      { titulo: 'Alumnos distintos por carrera', filas: [['Ingeniería en Electrónica', 61], ['Ingeniería en Mecatrónica', 38], ['Ingeniería Industrial', 22], ['Ingeniería en Computación', 17], ['Física Aplicada', 9]] },
      { titulo: 'Devoluciones', filas: [['En buen estado', 281], ['Con daño', 4], ['Incompletas', 3], ['No devueltas', 1]] },
    ],
  },
  biblioteca: {
    titulo: 'Estadística de la biblioteca, noviembre de 2026',
    nota: 'Los mismos desgloses del reporte mensual a la Vicerrectoría Académica. El desglose por sexo requiere que el padrón incluya ese dato.',
    tablas: [
      { titulo: 'Visitas por carrera', filas: [['Ingeniería Industrial', 412], ['Ingeniería en Computación', 365], ['Ingeniería en Electrónica', 298], ['Ingeniería en Diseño', 251], ['Física Aplicada', 120], ['Matemáticas Aplicadas', 96]] },
      { titulo: 'Visitas por franja horaria', filas: [['7:00 a 10:00', 388], ['10:00 a 13:00', 541], ['13:00 a 16:00', 397], ['16:00 a 20:00', 216]] },
      { titulo: 'Préstamos de libros', filas: [['En sala', 233], ['A domicilio', 147]] },
    ],
  },
};
