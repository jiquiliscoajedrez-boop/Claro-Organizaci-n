/* =====================================================================
 * RedPulso — Configuración global (v4.0)
 * Edita nombre, versión, enlaces, correos y plantillas de WhatsApp /
 * Meta AI sin tocar index.html ni las vistas.
 * Al actualizar archivos, sube CACHE_NAME en sw.js.
 * ===================================================================== */

export const CONFIG = {
  APP_NAME: 'RedPulso',
  APP_SHORT_NAME: 'RedPulso',
  APP_VERSION: 'v4.0',
  CATALOG_UPDATED: 'Oriente SV',

  // URL pública del simulador de firma. Vacía ('') usa automáticamente ./firma.html
  FIRMA_SHARE_URL: '',

  // Días sin respaldo tras los cuales Campo -> Cierre muestra aviso sutil
  BACKUP_WARN_DAYS: 7,

  // Correo de destino para Feedback y reporte de errores
  FB_EMAIL: 'Cseuropa1890@gmail.com',

  // Opcional: número WhatsApp para feedback (código de país, sin '+').
  // Vacío ('') abre el selector de WhatsApp para elegir contacto o grupo.
  FB_WHATSAPP: '',

  // Opcional: si tienes un número directo de Meta AI que abra con wa.me,
  // colócalo aquí (solo dígitos). Vacío ('') copia y abre el selector de WA.
  META_AI_WA_NUMBER: '',

  // Plantilla de recordatorio para Meta AI / chat de notas (NO incluir DUI ni dirección).
  META_AI_TEMPLATE: 'Recuérdame {accion} a {nombre}{telPart} {cuando}.{notaPart}',

  // Claves de localStorage (se conservan intactas para no perder datos previos)
  STORAGE_KEYS: {
    CLIENTS: 'claro_campo_v1',
    CLIENTS_LEGACY: 'fc_clients_v2',
    NOTES: 'fc_notes_v2',
    THEME: 'fc_theme_v2',
    DEP: 'fc_dep_v3',
    BACKUP: 'claro_last_backup_v1'
  },

  // Plantilla configurable para mensajes comerciales salientes de WhatsApp.
  // Cambia vendorName o pon useEmojis: false si prefieres texto sobrio.
  WA_PITCH: {
    vendorName: 'Alejo',
    useEmojis: true,
    greeting: '¡Hola! 👋 Le saluda {vendor} de Claro 📡',
    greetingPlain: 'Hola, le saluda {vendor} de Claro.',
    iptvTitle: '✨ Con nuestro IPTV convierte su TV en Smart TV:',
    iptvTitlePlain: 'Beneficios IPTV+ (incluido en paquetes Triple):',
    iptvLines: [
      '⏸️ Pausa y retrocede en vivo',
      '⏺️ Graba y programa lo que quiera ver después',
      '▶️ YouTube, su Netflix, Claro Video y más',
      '🎤 Control con comando de voz',
      '📲 Los mismos canales en su celular'
    ],
    iptvPlainLines: [
      '- Pausa y retrocede en vivo',
      '- Graba y programa lo que quiera ver después',
      '- Descarga de apps: YouTube, su Netflix, Claro Video y más',
      '- Control con comando de voz',
      '- Los mismos canales en su celular'
    ],
    closing: '¿Le interesa? 😊 Le explico cómo continuar.',
    closingPlain: '¿Le interesa? Con gusto le explico cómo continuar.'
  }
};
