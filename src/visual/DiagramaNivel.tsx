import type { RutaId } from '../brand/nivelIconos';
import { BarraPrecio, BarrasVan, CargasTope, ChecklistPapeles, CurvaInteres, EscalaLimite, EscalaRegimen, EscaleraTramos, EtapasSas, FlujoPlazos, FlujoSueldo, GraficoEquilibrio, Glosario } from './Diagramas';

export interface DatosDiagrama {
  sueldo: number; ventas: number; cargas: number; gastosMes: number;
  papeles: Record<string, boolean>; alternarPapel: (id: string) => void;
}

/** Elige el diagrama propio de cada nivel y lo alimenta con el dato del usuario. */
export function DiagramaNivel({ ruta, numero, d }: { ruta: RutaId; numero: number; d: DatosDiagrama }) {
  if (ruta === 'dependencia') {
    if (numero === 0) return <Glosario />;
    if (numero === 1) return <EscalaLimite sueldo={d.sueldo} />;
    if (numero === 2) return <CargasTope cargas={d.cargas === 0 && d.gastosMes === 0 ? 2 : d.cargas} gastosMes={d.gastosMes} />;
    if (numero === 3) return <FlujoSueldo sueldo={d.sueldo} />;
    return <EscaleraTramos nivel={numero} sueldo={d.sueldo} />;
  }
  switch (numero) {
    case 0: return <ChecklistPapeles marcados={d.papeles} onAlternar={d.alternarPapel} />;
    case 1: return <BarraPrecio ventas={d.ventas} />;
    case 2: return <FlujoPlazos ventas={d.ventas} />;
    case 3: return <GraficoEquilibrio ventas={d.ventas} />;
    case 4: return <EscalaRegimen ventas={d.ventas} />;
    case 5: return <CurvaInteres ventas={d.ventas} />;
    case 6: return <BarrasVan ventas={d.ventas} />;
    default: return <EtapasSas ventas={d.ventas} />;
  }
}
