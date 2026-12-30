/* =====================================================================
 * RedPulso — Catálogo: Hogar (Focalizadas, Full Claro y Regular) (v4.0)
 * ===================================================================== */

export const FOCALIZADAS = [
  {
    id: 'foc20',
    titulo: 'Triple Focalizado',
    perfil: '4 distritos',
    tagCls: 'warn',
    precio: '$20 / $21',
    precioBase: '$20',
    precioAparato: '$21',
    vel: '100 Megas',
    pitch: '100 Mb + TV IPTV+ + fija sin pospago ($20 sin aparato / $21 con aparato).',
    zonas: ['Jiquilisco', 'Usulután', 'Santiago de María', 'Puerto El Triunfo'],
    cobertura: 'Jiquilisco · Usulután · Santiago de María · Puerto El Triunfo',
    adv: 'Por ahora solo aplica a estos 4 distritos: Jiquilisco, Usulután, Santiago de María y Puerto El Triunfo. Si el cliente está en otro lugar, preguntar al supervisor antes de ofrecer.',
    incluye: [
      '100 Megas de internet',
      'TV IPTV+ (canales + aplicaciones)',
      'Línea fija ($20 sin aparato · $21 con aparato telefónico)',
      'Sin necesidad de línea pospago'
    ],
    waTitle: 'PROMOCIÓN TRIPLE FOCALIZADO $20 ($21 CON APARATO)',
    waLines: [
      '🌐 100 megas de internet',
      '📺 TV IPTV (canales + aplicaciones)',
      '☎️ Línea fija ($20 sin aparato · $21 con aparato telefónico)'
    ],
    waLinesPlain: [
      '- 100 megas de internet',
      '- TV IPTV+ (canales + aplicaciones)',
      '- Línea fija ($20 sin aparato / $21 con aparato telefónico)'
    ],
    waTagline: '💥 ¡Oferta especial para su zona sin necesidad de línea pospago!',
    waTaglinePlain: 'Aplica en distritos autorizados (Jiquilisco, Usulután, Santiago de María y Puerto El Triunfo).',
    waWarning: 'Si el cliente está fuera de Jiquilisco, Usulután, Santiago de María o Puerto El Triunfo, pregunta al supervisor antes de confirmar.',
    netOpt: 'Triple Focalizado 100 Mb ($20 / $21 con aparato)',
    iptv: true
  },
  {
    id: 'foc25',
    titulo: 'Triple Oriente Competencia',
    perfil: 'Solo Competencia',
    tagCls: 'pur',
    precio: '$25 / $26',
    precioBase: '$25',
    precioAparato: '$26',
    vel: '150 Megas',
    pitch: '150 Mb + TV IPTV+ + fija para competencia en Oriente ($25 / $26).',
    zonas: ['Oriente'],
    cobertura: 'Oriente · Solo clientes de la competencia',
    adv: 'Exclusiva para clientes provenientes de la competencia en Oriente. Validar factura competencia y cobertura en IntraSAC.',
    incluye: [
      '150 Megas de internet',
      'TV IPTV+ (canales + aplicaciones)',
      'Línea fija ($25 sin aparato · $26 con aparato telefónico)',
      'Sin necesidad de línea pospago'
    ],
    waTitle: 'PROMOCIÓN TRIPLE ORIENTE $25 ($26 CON APARATO)',
    waLines: [
      '🌐 150 megas de internet',
      '📺 TV IPTV (canales + aplicaciones)',
      '☎️ Línea fija ($25 sin aparato · $26 con aparato telefónico)'
    ],
    waLinesPlain: [
      '- 150 megas de internet',
      '- TV IPTV+ (canales + aplicaciones)',
      '- Línea fija ($25 sin aparato / $26 con aparato telefónico)'
    ],
    waTagline: '💥 ¡Oferta exclusiva en Oriente para clientes de la competencia sin línea pospago!',
    waTaglinePlain: 'Exclusiva para clientes de la competencia en Oriente (se valida factura anterior).',
    netOpt: 'Triple Oriente Competencia 150 Mb ($25 / $26 con aparato)',
    iptv: true
  },
  {
    id: 'foc27',
    titulo: 'Triple Oriente Cliente Nuevo',
    perfil: 'Cliente Nuevo',
    tagCls: 'ok',
    precio: '$27 / $28',
    precioBase: '$27',
    precioAparato: '$28',
    vel: '150 Megas',
    pitch: '150 Mb + TV IPTV+ + fija para cliente nuevo en Oriente ($27 / $28).',
    zonas: ['Oriente'],
    cobertura: 'Oriente · Cliente nuevo',
    adv: 'Misma oferta focalizada de 150 Mb en Oriente, tarifa aplicable para cliente nuevo (no competencia). Fuera de Oriente se toma como inconsistencia.',
    incluye: [
      '150 Megas de internet',
      'TV IPTV+ (canales + aplicaciones)',
      'Línea fija ($27 sin aparato · $28 con aparato telefónico)',
      'Sin necesidad de línea pospago'
    ],
    waTitle: 'PROMOCIÓN TRIPLE ORIENTE $27 ($28 CON APARATO)',
    waLines: [
      '🌐 150 megas de internet',
      '📺 TV IPTV (canales + aplicaciones)',
      '☎️ Línea fija ($27 sin aparato · $28 con aparato telefónico)'
    ],
    waLinesPlain: [
      '- 150 megas de internet',
      '- TV IPTV+ (canales + aplicaciones)',
      '- Línea fija ($27 sin aparato / $28 con aparato telefónico)'
    ],
    waTagline: '💥 ¡150 megas en Oriente sin necesidad de línea pospago!',
    waTaglinePlain: 'Disponible para cliente nuevo en Oriente sin línea pospago.',
    netOpt: 'Triple Oriente Cliente Nuevo 150 Mb ($27 / $28 con aparato)',
    iptv: true
  },
  {
    id: 'foc32',
    titulo: 'Focalizada Sitios Seleccionados',
    perfil: 'Validar vigencia',
    tagCls: 'info',
    precio: '$32',
    precioBase: '$32',
    precioAparato: '',
    vel: '100 → 150 Megas',
    pitch: '100 → 150 Mb + TV IPTV+ + FOX + Claro Video por $32 (validar vigencia).',
    zonas: ['Sitios Seleccionados'],
    cobertura: 'Sitios Seleccionados (GPON y HFC)',
    adv: 'Validar en IntraSAC > Promociones > Residencial antes de vender. Confirmar siempre con supervisor si sigue vigente.',
    incluye: [
      '100 → 150 Megas de internet',
      'Claro TV+ (IPTV+) y Canal FOX',
      'Claro Video (Universal+, Atresplayer, Europa y Conference League)',
      '1 mes Prime Video cortesía',
      'Teléfono fijo inalámbrico ($1) y llamadas ilim. Claro CA'
    ],
    waTitle: 'PROMOCIÓN FOCALIZADA SITIOS SELECCIONADOS $32',
    waLines: [
      '🌐 100 → 150 megas de internet',
      '📺 Claro TV+ (IPTV+) + Canal FOX + Claro Video + 1 mes Prime Video',
      '☎️ Línea fija inalámbrica ($1) y llamadas ilimitadas Claro CA'
    ],
    waLinesPlain: [
      '- 100 a 150 megas de internet',
      '- Claro TV+ (IPTV+) + Canal FOX + Claro Video + 1 mes Prime Video',
      '- Línea fija inalámbrica ($1) y llamadas ilimitadas Claro CA'
    ],
    waTagline: '💥 ¡Consulte disponibilidad en su zona!',
    waTaglinePlain: 'Sujeto a validación de cobertura GPON o HFC en IntraSAC.',
    waWarning: 'Confirmar con supervisor si esta focalizada de $32 sigue vigente.',
    netOpt: 'Focalizada Sitios Selec. 100→150 Mb ($32)',
    iptv: true
  }
];

export const HOGAR_FULL = [
  { id: 'hf32', precio: '$32', regular: '150 Mb', full: '225 Mb', hbo: false, gpon: false, iptv: true, extra: 'Claro TV+ (IPTV+) · Claro Video · 1 mes Prime Video' },
  { id: 'hf36', precio: '$36', regular: '200 Mb', full: '300 Mb', hbo: false, gpon: false, iptv: true, extra: 'Claro TV+ (IPTV+) · Claro Video · 1 mes Prime Video' },
  { id: 'hf45', precio: '$45', regular: '300 Mb', full: '450 Mb', hbo: false, gpon: false, iptv: true, extra: 'Claro TV+ (IPTV+) · Claro Video · 1 mes Prime Video' },
  { id: 'hf65', precio: '$65', regular: '500 Mb', full: '800 Mb*', hbo: true, gpon: true, iptv: true, extra: 'HBO Max · Claro TV+ (IPTV+) · Claro Video · 1 mes Prime Video' }
];

export const HOGAR_REG = [
  { id: 'hr150', vel: '150 → 200 Megas', solo: '$28', triple: '$36', iptvTriple: true, extras: 'IPTV+ (Triple) · Claro Video · Canal FOX · 1m Prime · Fijo $1 · Claro CA', nota: '' },
  { id: 'hr200', vel: '200 → 300 Megas', solo: '$35', triple: '$45', iptvTriple: true, extras: 'IPTV+ (Triple) · Ultra WiFi incl. · Llamadas ilim. USA y Canadá · Claro Video · FOX', nota: 'Ultra WiFi + USA/CAN' },
  { id: 'hr300', vel: '300 → 500 Megas', solo: '$45', triple: '$65', iptvTriple: true, extras: 'IPTV+ (Triple) · Ultra WiFi incl. · HBO Max (Triple) · Llamadas USA y Canadá', nota: 'HBO Max en $65' },
  { id: 'hr500', vel: '500 → 800 Megas*', solo: '$65', triple: '$85', iptvTriple: true, extras: 'IPTV+ (Triple) · Ultra WiFi incl. · HBO Max (Triple) · Llamadas USA y Canadá', nota: 'Requiere ONT ZTE' }
];
