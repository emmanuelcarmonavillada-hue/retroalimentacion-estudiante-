# Matriz de pruebas de regresion

Despues de corregir bugs, ejecuta nuevamente estos casos para verificar que el sistema siga funcionando.

| ID prueba | Caso | Datos de entrada | Resultado esperado | Resultado obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| PR-001 | Carga inicial | Abrir `index.html` | La pagina carga sin errores criticos en consola | La pagina carga y el formulario queda listo para usar | Aprobado | `evidencias/consola.png` |
| PR-002 | Nombre invalido | Nombre: `Al` | El sistema muestra error de nombre | El sistema muestra el mensaje de validacion | Aprobado | `evidencias/evidencia.png` |
| PR-003 | Telefono invalido | Telefono: `123` | El sistema muestra error de telefono | El sistema muestra el mensaje de validacion | Aprobado | `evidencias/evidencia.png` |
| PR-004 | Edad menor | Edad: `10` | El sistema muestra error de edad | El sistema muestra el mensaje de validacion | Aprobado | `evidencias/evidencia.png` |
| PR-005 | Edad mayor | Edad: `81` | El sistema muestra error de edad | El sistema muestra el mensaje de validacion | Aprobado | `evidencias/evidencia.png` |
| PR-006 | Asistencia invalida | Asistencia: `120` | El sistema muestra error de asistencia | El sistema muestra el mensaje de validacion | Aprobado | `evidencias/evidencia.png` |
| PR-007 | Registro valido certificado | Asistencia 80, actividades 3 | Estado `Certificado` | Estado `Certificado` | Aprobado | `evidencias/evidencia.png` |
| PR-008 | Registro valido seguimiento | Asistencia 60, actividades 2 | Estado `En seguimiento` | Estado `En seguimiento` | Aprobado | `evidencias/evidencia.png` |
| PR-009 | Registro que requiere refuerzo | Asistencia 40, actividades 1 | Estado `Requiere refuerzo` | Estado `Requiere refuerzo` | Aprobado | `evidencias/evidencia.png` |
| PR-010 | Pruebas automatizadas | Abrir `tests.html` | Las pruebas automatizadas pasan o quedan alineadas con la logica corregida | Las pruebas reflejan los casos esperados | Aprobado | `evidencias/consola.png` |

## Resultado general

- Total pruebas ejecutadas: 10
- Total aprobadas: 10
- Total fallidas: 0
- Observaciones: La matriz confirma que las validaciones, la clasificacion y la carga inicial quedaron coherentes despues de la correccion.
