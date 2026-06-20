# Registro de bugs priorizado

Tabla de hallazgos registrada durante la revision de QA del proyecto.

## Escala sugerida

**Severidad:** Critica, Alta, Media, Baja.  
**Prioridad:** P1, P2, P3, P4.  
**Estado:** Abierto, En correccion, Corregido, Pendiente, No reproducible.

| ID | Titulo del bug | Tipo de error | Archivo / linea aproximada | Pasos para reproducir | Resultado esperado | Resultado obtenido | Evidencia | Severidad | Prioridad | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | El formulario no registraba envios porque los IDs del DOM no coincidian y no se prevenia el submit | Referencia / evento | `proyecto_a_revisar/js/app.js` (conexion con la interfaz) | Abrir `index.html`, diligenciar datos validos y pulsar Registrar | El formulario debe registrar el participante sin recargar la pagina | No ocurria ninguna accion util o la pagina podia recargarse | Captura de consola inicial y prueba funcional | Critica | P1 | Corregido |
| BUG-002 | El nombre valido de 3 caracteres era rechazado | Validacion | `proyecto_a_revisar/js/app.js` (funcion `validarDatos`) | Ingresar un nombre de exactamente 3 caracteres, por ejemplo `Ana` | Un nombre de 3 caracteres debe ser aceptado | El sistema marcaba error de nombre | Prueba manual con dato limite | Media | P3 | Corregido |
| BUG-003 | La validacion del telefono no verificaba 10 digitos reales | Validacion / tipo de dato | `proyecto_a_revisar/js/app.js` (funcion `validarDatos`) | Ingresar un telefono como `123` o letras | Debe exigir exactamente 10 digitos numericos | El control permitia valores invalidos o evaluaciones incorrectas | Prueba manual y tests automatizados | Alta | P1 | Corregido |
| BUG-004 | La validacion de edad usaba una condicion imposible | Logica | `proyecto_a_revisar/js/app.js` (funcion `validarDatos`) | Ingresar edad 10 o 81 | Debe mostrar error por estar fuera de rango | La condicion no detectaba correctamente los casos invalidos | Prueba manual y tests automatizados | Alta | P1 | Corregido |
| BUG-005 | La clasificacion del participante usaba umbrales y operador logico incorrectos | Logica / condicion | `proyecto_a_revisar/js/app.js` (funcion `clasificarParticipante`) | Probar asistencia 80 con 3 actividades y luego 60 con 2 actividades | 80/3 debe ser `Certificado` y 60/2 debe ser `En seguimiento` | Se obtenian clasificaciones incorrectas | Tests automatizados de clasificacion | Alta | P1 | Corregido |
| BUG-006 | El cupo sugerido caia por todos los casos del switch | Control de flujo | `proyecto_a_revisar/js/app.js` (funcion `calcularCupoSugerido`) | Probar talleres `huerta`, `programacion` y `emprendimiento` | Cada taller debe tener su cupo especifico | El valor terminaba en el caso por defecto | Tests automatizados de cupo | Media | P2 | Corregido |
| BUG-007 | El conteo de certificados alteraba el estado por usar asignacion en vez de comparacion | Logica / datos | `proyecto_a_revisar/js/app.js` (funcion `actualizarIndicadores`) | Registrar un participante y revisar indicadores | El conteo debe sumar sin modificar los registros | El estado de los registros podia corromperse | Prueba manual tras registrar datos validos | Critica | P1 | Corregido |
| BUG-008 | El resumen recorria un indice fuera de rango | Ciclo / referencia | `proyecto_a_revisar/js/app.js` (funcion `generarResumen`) | Ejecutar `generarResumen([{nombre:'Ana'}, {nombre:'Luis'}])` | Debe devolver un resumen con los nombres | Se producia acceso a `undefined` en el ultimo ciclo | Tests automatizados de resumen | Media | P2 | Corregido |

## Priorizacion final

Indica los tres bugs corregidos primero y justifica la decision.

| Orden | ID del bug | Justificacion tecnica | Riesgo si no se corrige |
|---|---|---|---|
| 1 | BUG-001 | Sin la conexion correcta del formulario y el `preventDefault`, el flujo principal del sistema no funciona. | Bloqueo total del registro. |
| 2 | BUG-007 | La asignacion dentro del filtro altera el estado almacenado y genera indicadores incorrectos. | Corrupcion de datos y resultados inconsistentes. |
| 3 | BUG-003 | La validacion del telefono es un requisito basico y rompe los casos validos e invalidos. | Aceptacion de datos erroneos y fallos en pruebas. |
