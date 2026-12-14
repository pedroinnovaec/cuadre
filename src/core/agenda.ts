/**
 * Agenda de fechas para evitar multas. No calcula montos de multas.
 * Todas las fechas son ISO 'AAAA-MM-DD'. Confirma siempre en el calendario del SRI.
 */
import { diaVencimiento } from './tributario';
import type { RegimenEmpresa } from './dependencia';

export type TipoFecha =
  | 'renta' | 'iva-mensual' | 'iva-semestral' | 'rimpe-anual'
  | 'patente' | 'documento' | 'rimpe-3-anios' | 'personalizada';
export type Urgencia = 'ok' | 'pronto' | 'urgente';

export interface Recordatorio { titulo: string; fecha: string; tipo?: 'patente' | 'documento' | 'personalizada' }

export interface PerfilAgenda {
  rutaTipo: 'dependencia' | 'empresa';
  novenoDigito: number;
  regimen?: RegimenEmpresa;
  /** Por defecto 'mensual'. Confirma tu periodicidad en el SRI. */
  ivaPeriodicidad?: 'mensual' | 'semestral';
  inicioRimpeEmprendedor?: string;
  /** La fija el usuario: cada municipio define la suya. */
  fechaPatente?: string;
  recordatoriosPropios: Recordatorio[];
  /** Feriados ISO que mueven el vencimiento al siguiente día hábil. Vacía por defecto. */
  feriados?: string[];
}

export interface FechaAgenda {
  id: string;
  titulo: string;
  fecha: string;
  tipo: TipoFecha;
  diasRestantes: number;
  urgencia: Urgencia;
  fuente: string;
  verificado: boolean;
  nota: string;
  /** Desde cuándo conviene avisar (14 días antes). */
  avisoDesde: string;
}

const MS = 86400000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const parse = (s: string): number | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? '');
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return Number.isNaN(t) ? null : t;
};
const hoyUtc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

/** Suma meses sin desbordar (31 ene + 1 mes = 28/29 feb). */
function sumarMeses(t: number, meses: number): number {
  const d = new Date(t);
  const total = d.getUTCFullYear() * 12 + d.getUTCMonth() + meses;
  const y = Math.floor(total / 12);
  const m = total - y * 12;
  const ultimo = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return Date.UTC(y, m, Math.min(d.getUTCDate(), ultimo));
}

/** Si cae sábado, domingo o feriado, pasa al siguiente día hábil. */
export function siguienteHabil(t: number, feriados: string[] = []): number {
  const set = new Set(feriados);
  let x = t;
  for (;;) {
    const dow = new Date(x).getUTCDay();
    if (dow === 0 || dow === 6 || set.has(iso(x))) x += MS;
    else return x;
  }
}

export function urgenciaDe(dias: number): Urgencia {
  return dias <= 3 ? 'urgente' : dias <= 14 ? 'pronto' : 'ok';
}

/** Rango en que conviene avisar: desde `diasAntes` hasta la fecha. */
export function rangoAviso(fecha: string, diasAntes = 14): { desde: string; hasta: string } {
  const t = parse(fecha);
  if (t === null) return { desde: fecha, hasta: fecha };
  return { desde: iso(t - diasAntes * MS), hasta: fecha };
}

function item(
  hoy: number, id: string, titulo: string, t: number, tipo: TipoFecha,
  fuente: string, verificado: boolean, nota: string,
): FechaAgenda {
  const dias = Math.round((t - hoy) / MS);
  const fecha = iso(t);
  return { id, titulo, fecha, tipo, diasRestantes: dias, urgencia: urgenciaDe(dias), fuente, verificado, nota, avisoDesde: rangoAviso(fecha).desde };
}

const FUENTE_RENTA = 'Extra, calendario SRI 2026 (renta, marzo, día 10 a 28 según noveno dígito)';
const NOTA_SRI = 'Confirma en sri.gob.ec.';

export function proximasFechas(hoyD: Date, perfil: PerfilAgenda): FechaAgenda[] {
  const hoy = hoyUtc(hoyD);
  const dia = diaVencimiento(perfil.novenoDigito);
  const fer = perfil.feriados ?? [];
  const y = new Date(hoy).getUTCFullYear();
  const out: FechaAgenda[] = [];
  const venc = (anio: number, mes0: number) => siguienteHabil(Date.UTC(anio, mes0, dia), fer);
  const proxima = (mes0: number): { t: number; anio: number } => {
    let t = venc(y, mes0);
    if (t >= hoy) return { t, anio: y };
    return { t: venc(y + 1, mes0), anio: y + 1 };
  };

  const rimpe = perfil.regimen === 'RIMPE Emprendedor' || perfil.regimen === 'RIMPE Negocio Popular';
  if (perfil.rutaTipo === 'dependencia' || !rimpe) {
    const { t, anio } = proxima(2);
    out.push(item(hoy, `renta-${anio}`, 'Declaración de impuesto a la renta', t, 'renta', FUENTE_RENTA, true,
      `Se declara en marzo por tu noveno dígito (día ${dia}). Si cae en fin de semana o feriado pasa al siguiente día hábil. ${NOTA_SRI}`));
  }
  if (perfil.rutaTipo === 'empresa') {
    if (rimpe) {
      const { t, anio } = proxima(3);
      out.push(item(hoy, `rimpe-anual-${anio}`, 'Declaración anual RIMPE', t, 'rimpe-anual',
        'Prensa ecuatoriana (una sola fuente): RIMPE y sociedades declaran en abril', false,
        `Abril, día según noveno dígito. ${NOTA_SRI}`));
    }
    const sem = perfil.ivaPeriodicidad === 'semestral';
    if (sem) {
      // Semestre cierra en junio y diciembre; se declara el mes siguiente (julio y enero).
      for (const mes0 of [0, 6]) {
        const { t, anio } = proxima(mes0);
        out.push(item(hoy, `iva-semestral-${anio}-${mes0 + 1}`, 'Declaración de IVA semestral', t, 'iva-semestral',
          'Regla general del SRI (semestre vencido, día por noveno dígito)', false, `Confirma si te corresponde semestral. ${NOTA_SRI}`));
      }
    } else {
      let m = new Date(hoy).getUTCMonth();
      let anio = y;
      let t = venc(anio, m);
      if (t < hoy) { m += 1; if (m > 11) { m = 0; anio += 1; } t = venc(anio, m); }
      const mesDeclarado = new Date(Date.UTC(anio, m - 1, 1)).toLocaleDateString('es-EC', { month: 'long', timeZone: 'UTC' });
      out.push(item(hoy, `iva-mensual-${anio}-${m + 1}`, `Declaración de IVA de ${mesDeclarado}`, t, 'iva-mensual',
        'Regla general del SRI: el día de tu noveno dígito del mes siguiente', false, NOTA_SRI));
    }
  }

  const ini = perfil.inicioRimpeEmprendedor ? parse(perfil.inicioRimpeEmprendedor) : null;
  if (ini !== null) {
    const fin = sumarMeses(ini, 36);
    const fuente = 'art. 97.5 LRTI, según ciro.com.ec (sin confirmar en documento oficial)';
    const nota = 'Al cumplirse 3 años pasas a régimen general o debes renovar/actualizar el RUC en el SRI. Confírmalo con el SRI.';
    for (const [meses, etiqueta] of [[6, '6 meses'], [3, '3 meses'], [1, '1 mes']] as const) {
      const t = sumarMeses(fin, -meses);
      if (t >= hoy) out.push(item(hoy, `rimpe-3-anios-aviso-${meses}m`, `Faltan ${etiqueta} para que termine tu RIMPE Emprendedor`, t, 'rimpe-3-anios', fuente, false, nota));
    }
    if (fin >= hoy) out.push(item(hoy, 'rimpe-3-anios-fin', 'Termina tu RIMPE Emprendedor (3 años)', fin, 'rimpe-3-anios', fuente, false, nota));
  }

  const pat = perfil.fechaPatente ? parse(perfil.fechaPatente) : null;
  if (pat !== null && pat >= hoy) {
    out.push(item(hoy, 'patente', 'Pago de patente municipal', pat, 'patente', 'Fecha puesta por ti (cada municipio la define)', true,
      'Cada municipio fija su fecha; si cambia, actualízala.'));
  }
  (perfil.recordatoriosPropios ?? []).forEach((r, i) => {
    const t = parse(r.fecha);
    if (t === null || t < hoy) return;
    const tipo = r.tipo ?? 'personalizada';
    out.push(item(hoy, `${tipo}-${i}`, r.titulo, t, tipo === 'documento' ? 'documento' : tipo === 'patente' ? 'patente' : 'personalizada',
      'Fecha puesta por ti', true, 'Recordatorio propio.'));
  });

  return out.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id.localeCompare(b.id));
}

// ---------------- .ics ----------------

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function plegar(linea: string): string {
  const enc = new TextEncoder();
  if (enc.encode(linea).length <= 75) return linea;
  const partes: string[] = [];
  let actual = '';
  for (const ch of linea) {
    const lim = partes.length === 0 ? 75 : 74;
    if (enc.encode(actual + ch).length > lim) { partes.push(actual); actual = ch; } else actual += ch;
  }
  partes.push(actual);
  return partes.join('\r\n ');
}

/** Genera un archivo .ics (eventos de día completo con alarmas 7 y 1 día antes). */
export function aIcs(fechas: FechaAgenda[], ahora: Date = new Date()): string {
  const stamp = ahora.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const L: string[] = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cuadre//Agenda//ES', 'CALSCALE:GREGORIAN'];
  for (const f of fechas) {
    const t = parse(f.fecha);
    if (t === null) continue;
    const ymd = (x: number) => iso(x).replace(/-/g, '');
    L.push(
      'BEGIN:VEVENT',
      `UID:${f.id}-${f.fecha}@cuadre.app`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(t)}`,
      `DTEND;VALUE=DATE:${ymd(t + MS)}`,
      `SUMMARY:${esc(f.titulo)}`,
      `DESCRIPTION:${esc(`${f.nota} Fuente: ${f.fuente}${f.verificado ? '' : ' (por confirmar)'}`)}`,
    );
    for (const d of [7, 1]) {
      L.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(f.titulo)}`, `TRIGGER:-P${d}D`, 'END:VALARM');
    }
    L.push('END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return L.map(plegar).join('\r\n') + '\r\n';
}
