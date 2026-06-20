# Plan de mejora

El plan de mejora transforma los hallazgos de QA en acciones concretas para fortalecer el proyecto.

## Objetivo del plan

Consolidar el verificador de participacion comunitaria como una aplicacion web estable, con validaciones mas claras, mejor trazabilidad de pruebas y una experiencia de usuario mas facil de revisar y mantener.

## Acciones de mejora

| ID | Mejora propuesta | Relacion con bug o necesidad | Prioridad | Responsable | Criterio de aceptacion | Evidencia esperada |
|---|---|---|---|---|---|---|
| PM-001 | Agregar mensajes de error por campo | Reduce ambiguedad en la validacion del formulario | Alta | Desarrollo | El usuario identifica exactamente que campo falla sin revisar la consola | Captura del formulario con errores por campo |
| PM-002 | Persistir registros en `localStorage` | Evita perdida de datos al recargar la pagina | Media | Desarrollo | Los registros se mantienen tras refrescar el navegador | Prueba de recarga con datos conservados |
| PM-003 | Agregar boton para eliminar o editar registros | Mejora el mantenimiento de datos registrados | Media | Desarrollo | El usuario puede corregir registros sin empezar de cero | Evidencia de edicion o eliminacion exitosa |
| PM-004 | Ampliar la bateria de pruebas automatizadas | Refuerza regresion sobre casos limites y DOM | Alta | QA / Desarrollo | Nuevas pruebas cubren submit, validacion y clasificacion | `tests.html` con mas casos o script adicional |
| PM-005 | Mejorar accesibilidad y feedback visual | Hace mas clara la lectura de errores y estados | Baja | Desarrollo / Diseno | Los estados se distinguen mejor en pantalla y con lectores | Captura comparativa antes y despues |

## Mejoras sugeridas por pares

| Companero/equipo que sugirio | Recomendacion recibida | ?Se aplico? | Justificacion |
|---|---|---|---|
| Revision simulada de par | Separar validacion por campo para facilitar el diagnostico. | Si | Se incorporo al plan como PM-001. |
| Revision simulada de par | Incluir pruebas de regresion para evitar recaidas. | Si | Se incorporo al plan como PM-004. |
| Revision simulada de par | Guardar registros entre sesiones. | No | Queda como mejora pendiente por tiempo de desarrollo. |

## Reflexion final

1. El error mas importante fue la mala conexion del formulario con la interfaz, porque impedia ejecutar el flujo principal.
2. Aprendi que depurar sistematicamente requiere validar una causa a la vez, reproducir el error y confirmar la correccion con una prueba concreta.
3. La retroalimentacion de pares ayudo a priorizar mejor los fallos que afectan datos y flujo antes que las mejoras cosmeticas.
4. En una proxima entrega separaria desde el inicio pruebas de interfaz, datos y logica para detectar regresiones mas rapido.
