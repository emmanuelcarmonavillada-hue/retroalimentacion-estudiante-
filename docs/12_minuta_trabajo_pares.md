# Minuta de trabajo en pares o equipo

## Datos

- Integrantes: Revision individual guiada por QA
- Fecha: 2026-06-20
- Proyecto revisado: Verificador de participacion comunitaria
- Modalidad: individual

## Acuerdos de trabajo

| Acuerdo | Responsable | Estado |
|---|---|---|
| Revisar consola inicial | QA | Cumplido |
| Ejecutar pruebas funcionales | QA | Cumplido |
| Registrar bugs | QA | Cumplido |
| Priorizar bugs | QA | Cumplido |
| Aplicar correcciones | Desarrollo | Cumplido |
| Completar plan de mejora | QA / Desarrollo | Cumplido |
| Preparar entrega | QA / Desarrollo | Cumplido |

## Decisiones tomadas

1. Corregir primero la conexion del formulario y el manejo del submit.
2. Ajustar despues las validaciones y la clasificacion de participantes.
3. Dejar como mejoras pendientes la persistencia y el refinamiento de la experiencia de usuario.

## Dificultades encontradas

1. Varias fallas eran de logica y a la vez de conexion con el DOM.
2. Algunos errores de validacion solo aparecian en casos limite.
3. La evidencia visual requiere una pasada final de captura en navegador.

## Aprendizajes del equipo

1. La depuracion es mas efectiva cuando se cambia una sola cosa por vez.
2. Las pruebas automatizadas ayudan a detectar errores de condicion y ciclo.
3. Documentar el bug antes de corregirlo mejora mucho el control de calidad.
