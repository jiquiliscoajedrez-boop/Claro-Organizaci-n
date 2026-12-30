/* =====================================================================
 * RedPulso — Listas operativas, CRM y Anotador rápido (v4.0)
 * ===================================================================== */

export const ESTADOS = ['Caliente', 'Tibio', 'Frío', 'Seguimiento', 'Cerrado'];

export const STORY_CHIPS = [
  'Tiene CableSat',
  'Tiene Tigo',
  'Le interesa deportes/ESPN',
  'Quiere Claro Video/Universal+',
  'Lo consultará/quincena',
  'Volver al pasar por la zona'
];

export const RAPIDO_CHIPS = [
  'Le di mi número',
  'Me pidió info',
  'Enviar catálogo',
  'Pasar después',
  'Interés en hogar',
  'Interés en pospago'
];

export const RAPIDO_REMINDERS = [
  { id: 'rem-hoy17', label: 'Hoy 5:00 p. m.', tipo: 'hoy', hour: 17, minute: 0 },
  { id: 'rem-man09', label: 'Mañana 9:00 a. m.', tipo: 'dias', days: 1, hour: 9, minute: 0 },
  { id: 'rem-man14', label: 'Mañana 2:00 p. m.', tipo: 'dias', days: 1, hour: 14, minute: 0 },
  { id: 'rem-mas3', label: '+3 días 9:00 a. m.', tipo: 'dias', days: 3, hour: 9, minute: 0 }
];

export const EXTRAS = [
  'HBO Max ($3 1er año)',
  'FOX+ ($7)',
  'NBA ($2.50)',
  'One Baseball ($2.50–3)',
  'Ultra WiFi AX3',
  'Otro'
];

export const NET_OPTIONS = [
  'Triple Focalizado 100 Mb ($20 / $21 con aparato)',
  'Triple Oriente Competencia 150 Mb ($25 / $26 con aparato)',
  'Triple Oriente Cliente Nuevo 150 Mb ($27 / $28 con aparato)',
  'Focalizada Sitios Selec. 100→150 Mb ($32)',
  'Full Claro $35 (200 Mb + 150 canales + Pospago $15)',
  'Full Claro Hogar 150→225 Mb ($32)',
  'Full Claro Hogar 200→300 Mb ($36)',
  'Full Claro Hogar 300→450 Mb ($45)',
  'Full Claro Hogar 500→800 Mb ($65 GPON)',
  'Hogar Regular (Solo Int. / Triple)',
  'Solo Pospago (sin equipo)',
  'Otro plan'
];

export const CHECK = [
  'DUI 150% del titular (revés y derecho)',
  'Comprobante de ingresos o factura competencia',
  'Recibo de luz (máx. 60 días vencido)',
  'Validación de cobertura GPON / Focalizada en IntraSAC',
  'Datos del titular (nombre, teléfono, dirección exacta)',
  'Confirmar paquete, extras, cajas, aparato fijo y plazo'
];

export const DEFAULT_DEP = [
  { id: 'd1', text: 'Full Claro $35: confirmar con supervisor perfil/cobertura (Regular, Oriente o Competencia) y si incluye línea fija.', st: 'Pendiente' },
  { id: 'd2', text: 'Triple Focalizado $20/$21: confirmados Jiquilisco, Usulután, Santiago de María y Puerto El Triunfo. Cualquier otro distrito, preguntar al supervisor.', st: 'Pendiente' },
  { id: 'd3', text: 'Focalizada Sitios Seleccionados $32: confirmar con supervisor si sigue vigente o se retira.', st: 'Pendiente' },
  { id: 'd4', text: 'Control Regular $19: 120 min off-net confirmados — preguntar siempre al supervisor antes de cerrar.', st: 'Pendiente' },
  { id: 'd5', text: 'Instalación: confirmar $0 promo Full Claro/competencia vs $10 tabla GPON.', st: 'Pendiente' },
  { id: 'd6', text: 'Full Claro $35 (Pospago DEX $15): confirmado 8+8 GB Doble Datos (16 GB). Validar vigencia en campaña.', st: 'Resuelto' }
];

export const APOYO_COMERCIAL = [
  { k: 'IPTV+ en todos los Triples', v: 'Convierte TV en Smart TV: pausa y retrocede en vivo, graba y programa, apps (YouTube, Netflix, Claro Video), control por voz y canales en celular.' },
  { k: 'Deportes', v: 'ESPN (Champions, Europa, Serie A, NBA, NFL, MLB), FOX HD (Premier, Liga Mayor, Ascenso, Bundesliga, Liga MX), Claro Sports, Canal 4.' },
  { k: 'Claro Video incluido', v: 'Universal+, Atresplayer, Europa/Conference League, Sony/Paramount/Lionsgate/Warner.' },
  { k: 'Add-ons a factura', v: 'HBO Max $3 (1er año), FOX+ $7, NBA $2.50, One Baseball $2.50–3.' },
  { k: 'Canales de pago y apoyo', v: 'Mi Claro App · WhatsApp 6060-5555 · Tel. 2250-5555 · sv.mipagoclaro.com.' }
];
