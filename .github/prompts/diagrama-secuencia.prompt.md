---
name: diagrama-secuencia-local
description: Genera un diagrama Mermaid de secuencia fiel al código y con estados y referencias
agent: ask
argument-hint: flujo=proceso participantes=lista inicio=... final=...
---
Inspecciona el código del repositorio para dibujar el flujo de `${input:flujo:proceso o funcionalidad}`.

Participantes: `${input:participantes:lista de participantes}`.
Desde: `${input:inicio:inicio del flujo}`.
Hasta: `${input:final:final del flujo}`.

Responde en español y entrega un diagrama `sequenceDiagram` en un bloque de código `mermaid`.

Reglas:
- Basa cada paso en el código existente. No inventes llamadas, estados ni resultados.
- En cada mensaje incluye la función que lo ejecuta y el fichero con línea o líneas exactas.
- Indica los estados relevantes de las entidades antes y después de cada transición. Comprueba los estados por defecto en el esquema o las migraciones.
- Representa aprobaciones, rechazos y errores relevantes con bloques `alt`, explica sus efectos e indica qué pasos posteriores no ocurren.
- Declara identificadores simples para los participantes y usa esos identificadores en las flechas, no sus alias visibles.
- No uses punto y coma dentro del texto de mensajes porque Mermaid lo interpreta como separador. Usa comas para separar aclaraciones.
- Valida la sintaxis con un parser Mermaid. Si no puedes validarla, dilo y no afirmes que pasó la validación.
- Después del diagrama, indica brevemente cualquier límite o supuesto que el código no permita confirmar.
