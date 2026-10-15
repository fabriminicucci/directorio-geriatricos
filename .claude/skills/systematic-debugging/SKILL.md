---
name: systematic-debugging
description: Depuración sistemática de bugs, errores, tests que fallan o comportamiento inesperado. Usar ANTES de proponer cualquier arreglo, cuando algo falla y la causa no es obvia, o cuando un primer intento de arreglo no funcionó.
---

# Depuración sistemática

**Regla de hierro: no hay arreglo sin causa raíz identificada.** Arreglar síntomas o probar cambios al azar está prohibido.

## Fase 1 — Investigar la causa raíz

1. **Leer el error completo**: mensaje, stack trace, número de línea, archivo. No saltearse warnings.
2. **Reproducir de forma confiable**: ¿cuáles son los pasos exactos? ¿Pasa siempre? Si no se puede reproducir, juntar más datos antes de seguir.
3. **Revisar cambios recientes**: `git diff`, `git log`, dependencias nuevas, cambios de config o de entorno.
4. **Rastrear el flujo de datos**: seguir el valor incorrecto hacia atrás, desde donde se manifiesta hasta donde se origina. El lugar donde explota rara vez es donde está el bug.
5. **En sistemas de varias capas** (componente → servidor → build → navegador): agregar logs temporales en cada frontera para ver en qué capa se rompe, antes de tocar nada.

## Fase 2 — Comparar con lo que funciona

1. Buscar en el mismo código un caso parecido que **sí** funcione.
2. Si se sigue un patrón o una doc, leerla completa, no por encima.
3. Listar **todas** las diferencias entre lo que funciona y lo que no, por chicas que parezcan.

## Fase 3 — Hipótesis y prueba

1. Formular **una sola** hipótesis concreta: "creo que X es la causa porque Y".
2. Probarla con el **cambio mínimo posible**, una variable por vez.
3. Si se confirma → Fase 4. Si no → nueva hipótesis. No acumular arreglos encima.
4. Si no se entiende algo, decirlo. No fingir certeza.

## Fase 4 — Arreglar

1. Si el proyecto tiene tests, escribir primero uno que reproduzca el bug y falle.
2. Aplicar **un solo** arreglo que ataque la causa raíz. Nada de refactors "ya que estamos".
3. Verificar: el test pasa, el bug no se reproduce más, no se rompió otra cosa (build, lint, otras páginas).
4. Quitar los logs temporales.

## Señales de alarma — volver a la Fase 1

- "Probemos cambiar esto a ver si anda".
- Proponer un arreglo sin haber rastreado el flujo de datos.
- Varios cambios a la vez.
- **Tres arreglos fallidos seguidos**: frenar. Probablemente el problema es de arquitectura o de una suposición equivocada. Explicárselo al usuario antes de intentar un cuarto.

## Al reportar

Decir siempre: cuál era la causa raíz, cómo se confirmó, qué se cambió y cómo se verificó. Si algo quedó sin verificar, decirlo.
