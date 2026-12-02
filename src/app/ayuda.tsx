import { Group, Row } from '@/components/group';
import { Screen } from '@/components/screen';

const PREGUNTAS = [
  { t: 'No hay conexión', d: 'Sigue registrando. Los registros se guardan en el teléfono y se envían solos al volver la red. Arriba ves cuántos faltan.' },
  { t: 'El alumno no trae su credencial', d: 'Toca «escribir matrícula» y pide otra identificación oficial con foto, si tu área la acepta.' },
  { t: 'La cámara no lee el código', d: 'Enciende la linterna o aleja un poco la credencial. Si el código está dañado, escribe la matrícula.' },
  { t: 'Me equivoqué al prestar', d: 'Justo después de registrar, toca «Deshacer este préstamo». Queda anotado como anulado.' },
  { t: 'El alumno dice que su adeudo está mal', d: 'Puede reportarlo desde su app. Lo verás en Pendientes; revisa y respóndele.' },
  { t: 'Repuso el material', d: 'Escanéalo o búscalo en Pendientes y toca «Cerrar adeudo». Así podrá pedir su constancia.' },
  { t: 'La matrícula no está en el padrón', d: 'No registres nada. Pide al alumno que vaya a Servicios Escolares.' },
];

export default function Ayuda() {
  return (
    <Screen>
      <Group>
        {PREGUNTAS.map((p) => <Row key={p.t} title={p.t} subtitle={p.d} />)}
      </Group>
    </Screen>
  );
}
