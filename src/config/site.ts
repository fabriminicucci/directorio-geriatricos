// Configuración central del sitio: todos los datos generales viven acá.
// Si cambia un dato (mail, teléfono, dominio), se cambia SOLO en este archivo.

export const SITE = {
  nombre: 'fscuidadomayor',
  email: 'fscuidadomayor@gmail.com',

  // URL pública del sitio, sin barra final. La usa astro.config.mjs (canonical y sitemap).
  // TODO: reemplazar por el dominio real cuando lo tengamos.
  url: 'https://fscuidadomayor.example',

  // Teléfono de fscuidadomayor en dos formatos:
  // - telefonoVisible: como lo lee una persona.
  // - whatsapp: formato internacional sin "+", espacios ni guiones (lo usan wa.me y tel:).
  // TODO: número FICTICIO, reemplazar por el real.
  telefonoVisible: '11 0000-0000',
  whatsapp: '5491100000000',

  // Mientras esté en true: todas las páginas llevan noindex y robots.txt bloquea todo,
  // para que Google no indexe los datos inventados. Pasarlo a false al publicar con datos reales.
  modoPrueba: true,
} as const;
