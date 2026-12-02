import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react';

import {
  ADEUDOS, AREAS, ASISTENCIAS, PASSWORD, PRESTAMOS, REPORTES,
  type Adeudo, type AreaId, type Asistencia, type EstadoDevolucion, type Prestamo, type Reporte,
} from '@/data/mock';

export type Movimiento = {
  id: string;
  area: AreaId;
  hora: string;
  tipo: 'Préstamo' | 'Devolución' | 'Entrada' | 'Salida' | 'Adeudo cerrado' | 'Reporte respondido' | 'Anulado';
  texto: string;
  matricula: string;
  folio?: string;
  /** Registrado sin conexión: se envía al volver la red (N7). */
  pendiente?: boolean;
};

export type Reglas = {
  bloquearConAdeudo: boolean;
  avisarOtrasAreas: boolean;
  sinCredencial: boolean;
  soloHorario: boolean;
};

export type Respuesta = { procede: boolean; texto: string; hora: string };

type Data = {
  area: AreaId | null;
  prestamos: Prestamo[];
  adeudos: Adeudo[];
  reportes: (Reporte & { respuesta?: Respuesta })[];
  asistencias: Asistencia[];
  movimientos: Movimiento[];
  reglas: Record<AreaId, Reglas>;
  sinConexion: boolean;
  minuto: number;
  folioPrestamo: number;
  folioAdeudo: number;
};

const REGLAS: Reglas = { bloquearConAdeudo: true, avisarOtrasAreas: true, sinCredencial: true, soloHorario: true };

const INICIAL: Data = {
  area: null,
  prestamos: PRESTAMOS,
  adeudos: ADEUDOS,
  reportes: REPORTES,
  asistencias: ASISTENCIAS,
  movimientos: [
    { id: 'm4', area: 'electronica', hora: '10:05', tipo: 'Préstamo', texto: 'Fuente de voltaje', matricula: '2023050078', folio: 'P-1052' },
    { id: 'm3', area: 'electronica', hora: '9:10', tipo: 'Préstamo', texto: 'Osciloscopio digital', matricula: '2023020145', folio: 'P-1051' },
    { id: 'm2', area: 'electronica', hora: '8:40', tipo: 'Devolución', texto: 'Protoboard, en buen estado', matricula: '2022010233', folio: 'P-1050' },
    { id: 'm1', area: 'electronica', hora: '7:30', tipo: 'Préstamo', texto: 'Protoboard', matricula: '2022010233', folio: 'P-1050' },
    { id: 'b3', area: 'biblioteca', hora: '10:00', tipo: 'Entrada', texto: 'Horario obligatorio', matricula: '2022070019' },
    { id: 'b2', area: 'biblioteca', hora: '10:00', tipo: 'Salida', texto: '2 horas', matricula: '2023020145' },
    { id: 'b1', area: 'biblioteca', hora: '8:00', tipo: 'Entrada', texto: 'Horario obligatorio', matricula: '2023020145' },
  ],
  reglas: { electronica: { ...REGLAS, sinCredencial: false }, biblioteca: REGLAS },
  sinConexion: false,
  minuto: 42,
  folioPrestamo: 1053,
  folioAdeudo: 94,
};

const KEY = 'uniqr-encargados-prototipo-v1';
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type NuevoPrestamo = { matricula: string; materiales: string[]; plazo: string; entrega: string; sinCredencial?: string; dejo?: string };
export type NuevaDevolucion = { folio: string; estado: EstadoDevolucion; nota: string; solucion: string };

function useAppValue() {
  const [data, setData] = useState<Data>(INICIAL);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((s) => s && setData({ ...INICIAL, ...JSON.parse(s) }))
      .catch(() => {})
      .finally(() => setListo(true));
  }, []);

  useEffect(() => {
    if (listo) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, listo]);

  return useMemo(() => {
    const area = data.area ? AREAS[data.area] : null;
    /** El reloj del escenario avanza un minuto por registro. */
    const tick = (d: Data) => {
      const minuto = Math.min(d.minuto + 1, 59);
      return { minuto, hora: `10:${String(minuto).padStart(2, '0')}` };
    };
    const mov = (d: Data, hora: string, m: Omit<Movimiento, 'id' | 'area' | 'hora' | 'pendiente'>): Movimiento => ({
      ...m, id: `m${Date.now()}${Math.random()}`, area: d.area!, hora, pendiente: d.sinConexion,
    });

    return {
      ...data,
      listo,
      areaInfo: area,
      reglasArea: data.area ? data.reglas[data.area] : REGLAS,
      movimientosArea: data.movimientos.filter((m) => m.area === data.area),
      porEnviar: data.movimientos.filter((m) => m.area === data.area && m.pendiente).length,
      activos: (m?: string) => data.prestamos.filter((p) => p.area === data.area && !p.devuelto && !p.anulado && (!m || p.matricula === m)),
      historial: (m: string) => data.prestamos.filter((p) => p.area === data.area && p.matricula === m && (p.devuelto || p.anulado)),
      adeudosDe: (m: string) => data.adeudos.filter((a) => a.matricula === m && !a.resuelto),
      adeudosArea: () => data.adeudos.filter((a) => a.areaId === data.area && !a.resuelto),
      reportesArea: () => data.reportes.filter((r) => r.area === data.area && !r.respuesta),
      reporteDeAdeudo: (folio: string) => data.reportes.find((r) => r.adeudo === folio && !r.respuesta),
      enSala: (m: string) => data.asistencias.find((a) => a.matricula === m && !a.salida),
      asistenciaHoy: (m: string) => data.asistencias.filter((a) => a.matricula === m),

      async entrar(usuario: string, password: string): Promise<'ok' | 'incorrecta'> {
        await espera(600);
        const a = Object.values(AREAS).find((x) => x.usuario === usuario.trim().toLowerCase());
        if (!a || password !== PASSWORD) return 'incorrecta';
        setData((d) => ({ ...d, area: a.id }));
        return 'ok';
      },
      salir: () => setData((d) => ({ ...d, area: null })),

      async prestar(n: NuevoPrestamo) {
        await espera(500);
        const d = data;
        const { minuto, hora } = tick(d);
        const plazo = AREAS[d.area!].plazos.find((p) => p.id === n.plazo)!;
        const nuevos: Prestamo[] = n.materiales.map((material, i) => ({
          folio: `P-${d.folioPrestamo + i}`, matricula: n.matricula, area: d.area!, material, prestado: `hoy, ${hora}`, vence: plazo.vence,
          entrega: n.entrega, hoy: true, sinCredencial: n.sinCredencial, dejo: n.dejo,
        }));
        setData((x) => ({
          ...x, minuto, folioPrestamo: x.folioPrestamo + nuevos.length,
          prestamos: [...nuevos, ...x.prestamos],
          movimientos: [...nuevos.map((p) => mov(x, hora, { tipo: 'Préstamo', texto: p.material, matricula: n.matricula, folio: p.folio })), ...x.movimientos],
        }));
        return nuevos.map((p) => p.folio);
      },

      /** Deshace un préstamo recién hecho; queda en el historial como anulado (H3). */
      anular(folio: string, motivo: string) {
        setData((d) => {
          const { minuto, hora } = tick(d);
          const p = d.prestamos.find((x) => x.folio === folio)!;
          return {
            ...d, minuto,
            prestamos: d.prestamos.map((x) => (x.folio === folio ? { ...x, anulado: motivo } : x)),
            movimientos: [mov(d, hora, { tipo: 'Anulado', texto: `${p.material}: ${motivo}`, matricula: p.matricula, folio }), ...d.movimientos],
          };
        });
      },

      async recibir(n: NuevaDevolucion) {
        await espera(500);
        const d = data;
        const { minuto, hora } = tick(d);
        const p = d.prestamos.find((x) => x.folio === n.folio)!;
        const bien = n.estado === 'bueno';
        const nuevo: Adeudo | null = bien ? null : {
          folio: `A-${String(d.folioAdeudo).padStart(4, '0')}`, matricula: p.matricula, area: AREAS[d.area!].nombre, areaId: d.area!,
          prestamo: p.folio, detalle: `${p.material}: ${n.nota}`, solucion: n.solucion, desde: '30 nov',
        };
        const como = n.estado === 'no-devuelto' ? 'no devuelto' : n.estado === 'danado' ? 'con daño' : 'incompleto';
        setData((x) => ({
          ...x, minuto, folioAdeudo: x.folioAdeudo + (nuevo ? 1 : 0),
          prestamos: x.prestamos.map((y) => (y.folio === n.folio ? { ...y, devuelto: `hoy, ${hora}`, devolucion: n.estado, nota: n.nota || undefined } : y)),
          adeudos: nuevo ? [nuevo, ...x.adeudos] : x.adeudos,
          movimientos: [mov(x, hora, { tipo: 'Devolución', texto: `${p.material}, ${nuevo ? `${como}: adeudo ${nuevo.folio}` : 'en buen estado'}`, matricula: p.matricula, folio: p.folio }), ...x.movimientos],
        }));
        return nuevo?.folio;
      },

      cerrarAdeudo(folio: string, como: string) {
        setData((d) => {
          const { minuto, hora } = tick(d);
          const a = d.adeudos.find((x) => x.folio === folio)!;
          return {
            ...d, minuto,
            adeudos: d.adeudos.map((x) => (x.folio === folio ? { ...x, resuelto: `30 nov, ${hora}` } : x)),
            movimientos: [mov(d, hora, { tipo: 'Adeudo cerrado', texto: `${a.detalle}. ${como}`, matricula: a.matricula, folio }), ...d.movimientos],
          };
        });
      },

      responder(folio: string, procede: boolean, texto: string) {
        setData((d) => {
          const { minuto, hora } = tick(d);
          const r = d.reportes.find((x) => x.folio === folio)!;
          return {
            ...d, minuto,
            reportes: d.reportes.map((x) => (x.folio === folio ? { ...x, respuesta: { procede, texto, hora: `30 nov, ${hora}` } } : x)),
            adeudos: procede && r.adeudo ? d.adeudos.map((x) => (x.folio === r.adeudo ? { ...x, resuelto: `30 nov, ${hora}` } : x)) : d.adeudos,
            movimientos: [mov(d, hora, { tipo: 'Reporte respondido', texto: procede ? `Corregido; se cerró ${r.adeudo ?? 'el registro'}` : 'Se mantiene el registro', matricula: r.matricula, folio }), ...d.movimientos],
          };
        });
      },

      entrada(m: string) {
        setData((d) => {
          const { minuto, hora } = tick(d);
          return {
            ...d, minuto,
            asistencias: [{ id: `b${Date.now()}`, matricula: m, entrada: hora }, ...d.asistencias],
            movimientos: [mov(d, hora, { tipo: 'Entrada', texto: 'Horario obligatorio', matricula: m }), ...d.movimientos],
          };
        });
      },
      salida(m: string) {
        setData((d) => {
          const { minuto, hora } = tick(d);
          return {
            ...d, minuto,
            asistencias: d.asistencias.map((a) => (a.matricula === m && !a.salida ? { ...a, salida: hora } : a)),
            movimientos: [mov(d, hora, { tipo: 'Salida', texto: 'Fin de la estancia', matricula: m }), ...d.movimientos],
          };
        });
      },

      setRegla: (k: keyof Reglas, v: boolean) =>
        setData((d) => ({ ...d, reglas: { ...d.reglas, [d.area!]: { ...d.reglas[d.area!], [k]: v } } })),

      // Panel de quien modera la prueba
      setSinConexion: (v: boolean) =>
        setData((d) => ({ ...d, sinConexion: v, movimientos: v ? d.movimientos : d.movimientos.map((m) => ({ ...m, pendiente: false })) })),
      reiniciar: () => setData(INICIAL),
    };
  }, [data, listo]);
}

const Ctx = createContext<ReturnType<typeof useAppValue> | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  return <Ctx value={useAppValue()}>{children}</Ctx>;
}

export function useApp() {
  const v = use(Ctx);
  if (!v) throw new Error('useApp debe usarse dentro de AppStateProvider');
  return v;
}
