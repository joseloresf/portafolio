# PropIA

Sistema de gestión para corredores de propiedades: propiedades, contactos y contratos de arriendo en un solo lugar. El código es privado.

## Qué incluye

- Registro de propiedades y contactos: cada corredor ve los suyos
- Contratos de arriendo que unen propiedad y arrendatario, con avisos de los que están por vencer
- Acceso con correo o con cuenta de Google
- Administración de usuarios, solo para administradores

## Cómo está hecho

| Parte | Tecnología | Alojamiento |
|---|---|---|
| Pantallas | React, Vite, Tailwind CSS | Vercel |
| Servidor | Node.js, Express | Railway |
| Base de datos | PostgreSQL | Railway |

## Seguridad

- Contraseñas protegidas con bcrypt y sesiones con tokens firmados (JWT)
- Límite de peticiones por dirección y cabeceras de protección

## Lo que sigue

Registro de auditoría, fotos de propiedades, redacción de descripciones con inteligencia artificial, asistente por WhatsApp e integración con portales inmobiliarios.
