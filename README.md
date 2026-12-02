# UniQR · App de encargados de área

Prototipo de la app de escaneo de UniQR para el personal de cada área (laboratorios, biblioteca): lee el QR de la credencial y registra préstamos, devoluciones con el estado del material, adeudos y asistencia. Hecho con Expo (SDK 58) y Expo Router.

Los datos son ficticios y comparten escenario con `uniqr-app` (estudiante) y `uniqr-servicios` (Servicios Escolares): lunes 30 de noviembre de 2026, 10:42.

## Ejecutar

```bash
npm install
npx expo start      # escanea el código con Expo Go (Android o iOS)
npm run web         # en el navegador (sin cámara: se escribe la matrícula)
```

Accesos de prueba (contraseña `uniqr2026`): `lab.electronica` (préstamos de laboratorio) y `biblioteca` (préstamos y asistencia).
Credenciales con QR para escanear: `Entregables/08_App_Encargados/Credenciales_de_prueba_QR.pdf`.
Panel de moderación (sin conexión, reiniciar): mantener presionado «UniQR, prototipo 1.0» en Más, o abrir `/prueba`.
