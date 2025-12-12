# Security Guidelines

Prácticas de seguridad esenciales para desarrollo frontend.

## Validación de Inputs

- **Nunca confiar en el cliente**: Validar siempre los datos antes de enviarlos al servidor.
- **Schema Validation**: Usar librerías como Zod para validar estructuras de datos y formularios.

## Prevención XSS (Cross-Site Scripting)

- **Sanitización**: React escapa HTML por defecto.
- **Evitar `dangerouslySetInnerHTML`**: Si es necesario usarlo, NUNCA pasar contenido generado por el usuario sin sanitizar previamente (ej. con DOMPurify).

## Autenticación y Rutas

- **Middleware**: Proteger rutas privadas usando middleware en el servidor/edge.
- **Client-side checks**: Ocultar UI restringida en el cliente, pero SIEMPRE validar permisos en el servidor.

## Manejo de Secretos

- **Variables de Entorno**: Nunca commitear archivos `.env`.
- **NEXT*PUBLIC***: Solo prefijar variables que realmente deban ser públicas. Las claves API secretas NO deben llevar este prefijo ni llegar al cliente.
