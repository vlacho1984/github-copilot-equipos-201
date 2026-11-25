---
name: diagrama-secuencia
description: Genera un diagrama Mermaid de secuencia basado en el código, con funciones, líneas, estados y ramas de error. Úsalo cuando se pida documentar o explicar un flujo entre componentes.
argument-hint: "[flujo] [participantes] [inicio] [final]"
disable-model-invocation: true
---

# Generar un diagrama de secuencia

Inspecciona el código del repositorio para seguir el flujo que indique el usuario, con los participantes y los límites que solicite. Si faltan datos que cambien materialmente el alcance, pregunta antes de asumirlos.

Responde en español con un diagrama `sequenceDiagram` en un bloque de código `mermaid`.

Reglas:
- Basa cada paso en el código existente. No inventes llamadas, estados ni resultados.
- En cada mensaje incluye la función que lo ejecuta y el fichero con línea o líneas exactas.
- Indica los estados relevantes de las entidades antes y después de cada transición. Comprueba los valores por defecto en el esquema o las migraciones.
- Representa aprobaciones, rechazos y errores relevantes con bloques `alt`, explica sus efectos e indica qué pasos posteriores no ocurren.
- Declara identificadores simples para los participantes y usa esos identificadores en las flechas, no sus alias visibles.
- No uses punto y coma dentro del texto de mensajes porque Mermaid lo interpreta como separador. Usa comas para separar aclaraciones.
- Valida la sintaxis con un parser Mermaid. Si no puedes validarla, dilo y no afirmes que pasó la validación.
- Después del diagrama, indica brevemente cualquier límite o supuesto que el código no permita confirmar.
