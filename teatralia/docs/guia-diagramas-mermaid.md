# Guía para diagramas de secuencia Mermaid

## Regla de generación

- Basa el flujo en el código existente. Para cada mensaje, identifica la función y el fichero con sus líneas; no completes pasos que el código no demuestre.
- Incluye los participantes solicitados, las llamadas entre componentes y las respuestas relevantes. Anota el estado de las entidades antes y después de cada transición.
- Usa `alt` para ramas de resultado, como aprobaciones y rechazos, e indica sus efectos y si el flujo continúa o se detiene.
- Declara identificadores simples para los participantes y usa esos identificadores en las flechas. El alias solo define el nombre visible, por ejemplo `participant Redis as Redis (cola)` y `API->>Redis: ...`.
- No uses punto y coma dentro del texto de mensajes: Mermaid lo interpreta como separador de mensajes. Separa las aclaraciones con comas.
- Comprueba el bloque con un parser Mermaid antes de darlo por terminado.

## Prompt reutilizable

El prompt con formato del laboratorio está en [`.github/prompts/diagrama-secuencia.prompt.md`](../../.github/prompts/diagrama-secuencia.prompt.md) y se invoca como `/diagrama-secuencia-local` en sesiones **Local**. Para sesiones **Copilot**, usa la skill [`/diagrama-secuencia`](../../.github/skills/diagrama-secuencia/SKILL.md).
