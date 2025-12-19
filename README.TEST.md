# 1. Verificar Linting (Calidad de Código)

El CI corre este comando y fallará si hay advertencias o errores.

Comando: bun run lint 2. Verificar Tipos y Build
El CI intenta construir la app. Esto valida si hay errores de TypeScript que impidan la compilación.

Comando: bun run build
Nota: Esto incluye el chequeo de tipos de TypeScript. 3. Verificar Formato (Prettier)
El CI verifica si el código cumple con el formato.

Comando: bunx prettier . --check
Tip: Si falla, corre bun run format para arreglarlo automáticamente. 4. Verificar Tests
Aquí encontré una inconsistencia importante que podría causarte confusión o errores en CI:

Comando actual: bun run test
¿Qué hace hoy?: Según tu
package.json
, esto ejecuta bun run test:e2e && bun run test:ct (Playwright).
El Problema: En tu workflow
ci-tests.yml
, hay un paso llamado "Run Jest tests" que ejecuta bun run test. Esto es un error conceptual: tu CI dice "Jest" pero está ejecutando "Playwright" (y luego vuelve a ejecutar Playwright en los pasos siguientes).
Recomendación: Si quieres correr tus tests unitarios (Jest) antes de subir, deberías usar bun run test:coverage o crear un script test:unit para Jest, ya que el comando test actual no está ejecutando Jest.
Resumen: Tu Checklist manual antes de hacer Push
Para ir a la segura, corre esto en orden:

bun run lint
bunx prettier . --check
bun run build
bun run test (Teniendo en cuenta que esto lanzará tus tests e2e de Playwright, lo cual puede tardar).
