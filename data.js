/* =====================================================================
 * ClaroExpress 360° — Datos y Configuración (archivo separado)
 * Edita aquí planes, precios, guías o correos SIN tocar index.html.
 * Después de cambiar este archivo, sube la versión en sw.js (CACHE_NAME)
 * y opcionalmente aquí en APP_VERSION para que a todos les salga el aviso.
 * ===================================================================== */
window.CLARO_CONFIG = {
  APP_VERSION: 'v3.2',
  // URL pública del simulador de firma. Vacía ('') usa automáticamente ./firma.html
  FIRMA_SHARE_URL: '',
  // Días sin respaldo tras los cuales Campo → Cierre muestra aviso sutil
  BACKUP_WARN_DAYS: 7,
  CATALOG_UPDATED: 'Oriente SV',

  // Correo de destino para Feedback y reporte de errores
  FB_EMAIL: 'Cseuropa1890@gmail.com',

  // Opcional: número WhatsApp para feedback con código de país y sin "+".
  // Ejemplo: '50371234567'
  // Si queda vacío (''), WhatsApp abre el selector para elegir contacto o grupo.
  FB_WHATSAPP: '',

  ESTADOS: ['Caliente', 'Tibio', 'Frío', 'Seguimiento', 'Cerrado'],

  STORY_CHIPS: [
    'Tiene CableSat',
    'Tiene Tigo',
    'Le interesa deportes/ESPN',
    'Quiere Claro Video/Universal+',
    'Lo consultará/quincena',
    'Volver al pasar por la zona'
  ],

  EXTRAS: [
    'HBO Max ($3 1er año)',
    'FOX+ ($7)',
    'NBA ($2.50)',
    'One Baseball ($2.50–3)',
    'Ultra WiFi AX3',
    'Otro'
  ],

  NET_OPTIONS: [
    'Focalizada Oriente 100→150 Mb ($28)',
    'Focalizada Sitios Selec. 100→150 Mb ($32)',
    'Full Claro Hogar 150→225 Mb ($32)',
    'Full Claro Hogar 200→300 Mb ($36)',
    'Full Claro Hogar 300→450 Mb ($45)',
    'Full Claro Hogar 500→800 Mb ($65 GPON)',
    'Hogar Regular (Solo Int. / Triple)',
    'Solo Pospago (sin equipo)',
    'Otro plan'
  ],

  CHECK: [
    'DUI 150% del titular (revés y derecho)',
    'Comprobante de ingresos o factura competencia',
    'Recibo de luz (máx. 60 días vencido)',
    'Validación de cobertura GPON / Focalizada en IntraSAC',
    'Datos del titular (nombre, teléfono, dirección exacta)',
    'Confirmar paquete, extras, cajas y plazo'
  ],

  DEFAULT_DEP: [
    { id: 'd1', text: 'Control Regular $19: confirmar 100 min vs 120 min (Consideraciones).', st: 'Pendiente' },
    { id: 'd2', text: 'Instalación: confirmar $0 promo Full Claro/competencia vs $10 tabla GPON.', st: 'Pendiente' },
    { id: 'd3', text: 'ZIP incluye captura ajena (requisitos matrícula UGB): ignorar.', st: 'No aplica' }
  ],

  APOYO_COMERCIAL: [
    { k: 'Deportes', v: 'ESPN (Champions, Europa, Serie A, NBA, NFL, MLB), FOX HD (Premier, Liga Mayor, Ascenso, Bundesliga, Liga MX), Claro Sports, Canal 4.' },
    { k: 'Claro Video incluido', v: 'Universal+, Atresplayer, Europa/Conference League, Sony/Paramount/Lionsgate/Warner.' },
    { k: 'Add-ons a factura', v: 'HBO Max $3 (1er año), FOX+ $7, NBA $2.50, One Baseball $2.50–3.' },
    { k: 'Canales de pago y apoyo', v: 'Mi Claro App · WhatsApp 6060-5555 · Tel. 2250-5555 · sv.mipagoclaro.com.' }
  ],

  DATA: {
    combos: [
      {
        id: 'fc37', filtro: 'oriente', perfil: 'Cliente Nuevo · Oriente', tagCls: 'ok',
        precio: '$37', titulo: 'Full Claro $37', golden: '150 Mb + 14 GB (7+7) · 18 GB streaming · Sin HBO',
        pills: ['150 Mb', '14 GB (7+7)', '18 GB stream', '100 min'],
        movilPrecio: '$13',
        movil: ['7 GB + 7 GB Doble Datos', '18 GB streaming (TikTok, YT, Spotify, Claro Video)', 'WA, FB, IG, X ilimitadas', '100 min otras redes · Claro ilimitado · ASF'],
        fijoPrecio: '$24',
        fijo: ['150 Megas (100 + 50% en GPON)', 'Claro TV+ · llamadas ilimitadas a Claro CA', 'Teléfono fijo inalámbrico incluido ($1)'],
        extra: 'Claro Video (Universal+, Atresplayer, Europa y Conference League) + 1 mes Prime Video cortesía.',
        netOpt: 'Full Claro Hogar 150→225 Mb ($32)', hbo: false
      },
      {
        id: 'fc39', filtro: 'oriente', perfil: 'Cliente Nuevo · Oriente', tagCls: 'ok',
        precio: '$39', titulo: 'Full Claro $39', golden: '150 Mb + 16 GB (8+8) · 20 GB streaming · 120 min',
        pills: ['150 Mb', '16 GB (8+8)', '20 GB stream', '120 min'],
        movilPrecio: '$15',
        movil: ['8 GB + 8 GB Doble Datos', '20 GB streaming (TikTok, YT, Spotify, Claro Video)', 'WA, FB, IG, X ilimitadas', '120 min otras redes · Claro ilimitado · ASF'],
        fijoPrecio: '$24',
        fijo: ['150 Megas (100 + 50% en GPON)', 'Claro TV+ · llamadas ilimitadas a Claro CA', 'Teléfono fijo inalámbrico incluido ($1)'],
        extra: 'Claro Video (Universal+, Atresplayer, Europa y Conference League) + 1 mes Prime Video cortesía.',
        netOpt: 'Full Claro Hogar 150→225 Mb ($32)', hbo: false
      },
      {
        id: 'fc43', filtro: 'competencia', perfil: 'Competencia y Oriente', tagCls: 'pur',
        precio: '$43', titulo: 'Full Claro $43', golden: 'Incluye HBO Max + 225 Mb + 20 GB (10+10)',
        pills: ['225 Mb', '20 GB (10+10)', '19 GB stream', 'HBO Max'],
        movilPrecio: '$16',
        movil: ['10 GB + 10 GB Doble Datos', '19 GB streaming (TikTok, YT, Claro Video)', 'WA, FB, IG, X, Spotify y Waze ilimitadas', '100 min otras redes · Claro ilimitado · ASF'],
        fijoPrecio: '$27',
        fijo: ['225 Megas (150 + 50% en GPON)', 'Claro TV+ · llamadas ilimitadas a Claro CA', 'Teléfono fijo inalámbrico incluido ($1)'],
        extra: 'HBO Max incluido + Claro Video (Universal+, Atresplayer, Europa y Conference League) + 1 mes Prime Video cortesía.',
        netOpt: 'Full Claro Hogar 150→225 Mb ($32)', hbo: true
      },
      {
        id: 'fc48', filtro: 'regular', perfil: 'Cliente Nuevo · Regular', tagCls: 'info',
        precio: '$48', titulo: 'Full Claro $48', golden: '225 Mb + 20 GB (10+10) · Spotify y Waze ilim.',
        pills: ['225 Mb', '20 GB (10+10)', '19 GB stream', 'Sin HBO'],
        movilPrecio: '$16',
        movil: ['10 GB + 10 GB Doble Datos', '19 GB streaming (TikTok, YT, Claro Video)', 'WA, FB, IG, X, Spotify y Waze ilimitadas', '100 min otras redes · Claro ilimitado · ASF'],
        fijoPrecio: '$32',
        fijo: ['225 Megas (150 + 50% en GPON)', 'Claro TV+ · llamadas ilimitadas a Claro CA', 'Teléfono fijo inalámbrico incluido ($1)'],
        extra: 'Claro Video (Universal+, Atresplayer, Europa y Conference League) + 1 mes Prime Video cortesía (sin HBO Max).',
        netOpt: 'Full Claro Hogar 150→225 Mb ($32)', hbo: false
      }
    ],

    focalizadas: [
      {
        id: 'foc28', titulo: 'Focalizada Oriente', precio: '$28', vel: '100 → 150 Megas',
        cobertura: 'Exclusiva en Oriente (Fibra Óptica)',
        adv: 'Fuera de Oriente se toma como inconsistencia.',
        incluye: [
          '100 → 150 Megas de internet',
          'Claro TV+ y Canal FOX',
          'Claro Video (Universal+, Atresplayer, Europa y Conference League)',
          '1 mes Prime Video cortesía',
          'Teléfono fijo inalámbrico ($1) y llamadas ilim. Claro CA'
        ],
        netOpt: 'Focalizada Oriente 100→150 Mb ($28)'
      },
      {
        id: 'foc32', titulo: 'Focalizada Sitios Seleccionados', precio: '$32', vel: '100 → 150 Megas',
        cobertura: 'Sitios Seleccionados (GPON y HFC)',
        adv: 'Validar en IntraSAC > Promociones > Residencial antes de vender.',
        incluye: [
          '100 → 150 Megas de internet',
          'Claro TV+ y Canal FOX',
          'Claro Video (Universal+, Atresplayer, Europa y Conference League)',
          '1 mes Prime Video cortesía',
          'Teléfono fijo inalámbrico ($1) y llamadas ilim. Claro CA'
        ],
        netOpt: 'Focalizada Sitios Selec. 100→150 Mb ($32)'
      }
    ],

    hogarFull: [
      { id: 'hf32', precio: '$32', regular: '150 Mb', full: '225 Mb', hbo: false, gpon: false, extra: 'Claro TV+ · Claro Video · 1 mes Prime Video' },
      { id: 'hf36', precio: '$36', regular: '200 Mb', full: '300 Mb', hbo: false, gpon: false, extra: 'Claro TV+ · Claro Video · 1 mes Prime Video' },
      { id: 'hf45', precio: '$45', regular: '300 Mb', full: '450 Mb', hbo: false, gpon: false, extra: 'Claro TV+ · Claro Video · 1 mes Prime Video' },
      { id: 'hf65', precio: '$65', regular: '500 Mb', full: '800 Mb*', hbo: true, gpon: true, extra: 'HBO Max · Claro TV+ · Claro Video · 1 mes Prime Video' }
    ],

    hogarReg: [
      { id: 'hr150', vel: '150 → 200 Megas', solo: '$28', triple: '$36', extras: 'Claro Video · Canal FOX · 1m Prime · Fijo $1 · Claro CA', nota: '' },
      { id: 'hr200', vel: '200 → 300 Megas', solo: '$35', triple: '$45', extras: 'Ultra WiFi incluido · Llamadas ilim. USA y Canadá · Claro Video · FOX', nota: 'Ultra WiFi + USA/CAN' },
      { id: 'hr300', vel: '300 → 500 Megas', solo: '$45', triple: '$65', extras: 'Ultra WiFi incl. · HBO Max (en Triple) · Llamadas USA y Canadá', nota: 'HBO Max en $65' },
      { id: 'hr500', vel: '500 → 800 Megas*', solo: '$65', triple: '$85', extras: 'Ultra WiFi incl. · HBO Max (en Triple) · Llamadas USA y Canadá', nota: 'Requiere ONT ZTE' }
    ],

    movil: {
      dex: [
        { id: 'dx13', titulo: 'Pospago DEX $13', precio: '$13', datos: '7 GB', stream: '18 GB (TikTok, YT, Spotify, Claro Video)', apps: 'WA, FB, IG, X', min: '100 min', nota: 'Claro ilim. + ASF' },
        { id: 'dx15', titulo: 'Pospago DEX $15', precio: '$15', datos: '8 GB', stream: '20 GB (TikTok, YT, Spotify, Claro Video)', apps: 'WA, FB, IG, X', min: '120 min', nota: 'Claro ilim. + ASF' },
        { id: 'dx16', titulo: 'Pospago DEX $16', precio: '$16', datos: '10 GB', stream: '19 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '100 min', nota: 'Claro ilim. + ASF' },
        { id: 'pre13', titulo: 'Ref. Prepago $13 (30 días)', precio: '$13', datos: '6 GB', stream: '5 GB (Claro Video)', apps: 'WA, FB, IG, X, TikTok, YT', min: '100 min (y USA-CAN)', nota: 'Referencia comparativa prepago' }
      ],
      regular: [
        { id: 'rg19', titulo: 'Control Regular $19', precio: '$19', datos: '10 GB', stream: '22 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '100 min* (120 en Consideraciones)', nota: 'Aplica venta nueva' },
        { id: 'rg23', titulo: 'Control Regular $23', precio: '$23', datos: '20 GB', stream: '22 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '150 min', nota: 'Destacado · Claro ilim. + ASF' },
        { id: 'rg28', titulo: 'Control Regular $28', precio: '$28', datos: '25 GB', stream: '27 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '200 min', nota: 'Claro ilim. + ASF' },
        { id: 'rg33', titulo: 'Control Regular $33', precio: '$33', datos: '30 GB', stream: '27 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '250 min', nota: 'Claro ilim. + ASF' },
        { id: 'rg38', titulo: 'Pospago Regular $38', precio: '$38', datos: '35 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '300 min', nota: 'Claro ilim. + ASF' },
        { id: 'rg60', titulo: 'Pospago Regular $60', precio: '$60', datos: 'Ilimitados', stream: 'Todo incluido', apps: 'Todas', min: '800 min', nota: 'ASF (40 GB + min. plan)' }
      ],
      especial: [
        { id: 'es19', titulo: 'Control Especial $19', precio: '$19', datos: '12 GB', stream: '27 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '150 min', nota: 'Pre→Pos, Portabilidad y Cross Selling' },
        { id: 'es23', titulo: 'Control Especial $23', precio: '$23', datos: '20 GB', stream: '27 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '200 min', nota: 'Destacado · Claro ilim. + ASF' },
        { id: 'es28', titulo: 'Control Especial $28', precio: '$28', datos: '25 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '250 min', nota: 'Claro ilim. + ASF' },
        { id: 'es33', titulo: 'Control Especial $33', precio: '$33', datos: '30 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '300 min', nota: 'Claro ilim. + ASF' },
        { id: 'es38', titulo: 'Pospago Especial $38', precio: '$38', datos: '35 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'WA, FB, IG, X, Spotify, Waze', min: '350 min', nota: 'Claro ilim. + ASF' }
      ],
      incremento: [
        { id: 'in14', titulo: 'Control Incremento $14', precio: '$14', antes: '$17', datos: '10 GB', stream: '22 GB (TikTok, YT, Claro Video)', apps: 'FB, WA, IG, X, Spotify, Waze', min: '100 min', nota: 'Renovación con incremento' },
        { id: 'in17', titulo: 'Control Incremento $17', precio: '$17', antes: '$20', datos: '15 GB', stream: '22 GB (TikTok, YT, Claro Video)', apps: 'FB, WA, IG, X, Spotify, Waze', min: '120 min', nota: 'Renovación con incremento' },
        { id: 'in20', titulo: 'Control Incremento $20', precio: '$20', antes: '$23', datos: '20 GB', stream: '27 GB (TikTok, YT, Claro Video)', apps: 'FB, WA, IG, X, Spotify, Waze', min: '150 min', nota: 'Renovación con incremento' },
        { id: 'in23', titulo: 'Control Incremento $23', precio: '$23', antes: '$28', datos: '25 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'FB, WA, IG, X, Spotify, Waze', min: '250 min', nota: 'Renovación con incremento' },
        { id: 'in28', titulo: 'Control Incremento $28', precio: '$28', antes: '$33', datos: '30 GB', stream: '32 GB (TikTok, YT, Claro Video)', apps: 'FB, WA, IG, X, Spotify, Waze', min: '300 min', nota: 'Renovación con incremento' }
      ]
    },

    ultraWifi: {
      titulo: 'Huawei AX3 NEW (AX3000 Dual Core)',
      sub: 'Replicador WiFi 6 · App Huawei AI Life',
      contado: '$65',
      nota: 'Nota corregida: las columnas de 3 a 24 meses son cuotas mensuales (la lámina decía "Contado" por error tipográfico).',
      filas: [
        { perfil: 'Nuevo (NVO)', prima: '$10', m3: '$23', m6: '$13', m12: '$7', m18: '$5', m24: '$3' },
        { perfil: 'Existente (RNO)', prima: '$0', m3: '$23', m6: '$13', m12: '$7', m18: '$5', m24: '$3' }
      ]
    },

    convergencia: [
      { titulo: '3 Play + Móvil Pospago', open: true, badges: [['Doble Datos', 'ok'], ['+50% GPON', 'red'], ['Instal. gratis', 'info']], movil: 'Doble Datos mensual en Pospago 360° (máx. 2 líneas por titular).', fijo: '+50% de velocidad mensual (solo GPON) + Instalación GRATIS.', extra: 'Aprobación express, instalación en 1 día hábil y prioridad en mantenimiento.' },
      { titulo: '2 Play + Móvil Pospago', open: false, badges: [['Doble Datos', 'ok'], ['Instal. gratis', 'info']], movil: 'Doble Datos mensual en Pospago 360° (máx. 2 líneas por titular).', fijo: 'Instalación GRATIS en Claro Hogar Doble (sin +50% velocidad).', extra: 'Aprobación express, instalación en 1 día hábil y prioridad en mantenimiento.' },
      { titulo: '1 Play + Móvil Pospago', open: false, badges: [['Sin beneficio promo', '']], movil: 'Sin beneficios adicionales.', fijo: 'Sin beneficios adicionales.', extra: 'No aplica Doble Datos ni +50% velocidad.' },
      { titulo: 'Clientes existentes · Full Claro', open: false, badges: [['18m móvil y fijo', 'pur']], movil: 'Plan Pospago 360° vigente (si no está vigente, renovar). Margen móvil: 12 y 6 meses.', fijo: 'Claro Hogar Triple + firma de Términos y Condiciones.', extra: '5 escenarios: (1) Ninguno+Ninguno→Venta nueva FC; (2) Triple+Ninguno→Venta nueva Pospago; (3) Triple+Prepago→Pre→Pos; (4) Ninguno+Pospago→Triple; (5) Ninguno+Ninguno→FC c/Smartphone.' }
    ],

    gpon: {
      '3 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$75', p6: '$75', p3: '$135', p0: '$200' },
      '2 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$75', p6: '$75', p3: '$135', p0: '$200' },
      '1 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$45', p6: '$45', p3: '$75',  p0: '$150' }
    },

    guias: [
      { t: 'Requisitos por tipo de cliente', b: '<b>Nuevo:</b> DUI 150% (revés/derecho), comprobante de ingresos (&lt;6m), recibo luz (máx. 60d vencido), cargo automático restrictivo. <i>Extranjeros:</i> pasaporte o carné residente, contrato arrendamiento con cláusula especial, débito automático, NIT.<br><b>Existente:</b> DUI 150%, al día con Claro, recibo luz (si cambia dirección), cargo automático (sin límite de edad; eval. sistema si &gt;80 años).<br><b>Competencia:</b> DUI 150%, última factura competencia cancelada (ticket/sello, máx. 60d) o estado de cuenta electrónico mismo titular/dirección (sustituye luz). Si tiene Claro ≥4m se suma; si no, la factura debe cubrir el monto o presentar ingresos.' },
      { t: 'Comprobantes de ingresos y vigencia', b: 'Estado de cuenta bancario (últimos 3m, sello, 30d) · IVA (3m + mandamientos/pagos) · Remesas (3m, <b>no Tigo Money</b>) · Constancia salarial (45d, puesto/tiempo/salario) · AFP (6m cotizados, 30d) · Boleta de pago (1 mensual o 2 quincenales empresa reconocida) · Cargo a cuenta · Constancia de pensión (sellada/firmada, 30d).' },
      { t: 'Perfiles documentales', b: '<b>Pensionado:</b> DUI, luz, constancia pensión.<br><b>Asalariado:</b> DUI, luz, constancia salarial, boleta, banco, AFP.<br><b>Negocio propio:</b> DUI, luz, foto negocio, visita domiciliar.<br><b>Comercios:</b> DUI, luz, IVA 3m.<br><b>Remesa:</b> DUI, luz, remesas 3m.<br><b>Extranjero:</b> pasaporte, débito automático, NIT.' },
      { t: 'Clasificación crediticia y mora', b: 'Existentes (6m facturados/cancelados): <b>A/B</b> ($0–$50), <b>AA/BB</b> ($51–$75), <b>AAA/BBB</b> (hasta $150), <b>C/CC/CCC</b> (buró externo; máx. $35 buenas/sin ref., máx. $42 multimedia; malas ref. solo Créditos/Mesa de Control).<br><b>Mora:</b> Cero Pagos, Cliente Fraude, Incobrable (&gt;120 días).' },
      { t: 'Ciclos de facturación móvil', b: '<b>Comercializables (Masivo, digital):</b> Ciclo <b>33</b> (3→2, vto 15, bal. 22–31) · Ciclo <b>35</b> (18→17, vto 30, bal. 12–21) · Ciclo <b>17</b> (11→10, vto 23, bal. 1–11).<br><b>No comercializables:</b> 31 (1→30, Gob/Corp/Auto) y 34 (25→24, Masivo).' },
      { t: 'Portabilidad numérica', b: 'Horario <b>L–V 8:00 a.m.–5:00 p.m.</b> (sin asuetos) · <b>CIP</b> exclusivo prepago (SMS 5 min, válido mismo día) · Respuesta operador: <b>4h móvil / 8h fijo</b> · Ventana cambio: <b>L–V 1:00–3:00 a.m.</b><br>Requisitos: DUI, facturas al día (incl. emitidas no vencidas), ser titular, sin contrato vigente.' },
      { t: 'Metraje, postes y 4 llamadas', b: 'Máx. <b>150 m</b> del poste al módem (hasta 200 m con autorización); medir siempre con <b>odómetro</b>. Postes cada 50 m y cada cruce de calle (Claro brinda <b>2 postes adicionales</b> en GPON).<br><b>4 llamadas:</b> (1) Validación Créditos · (2) Cita Despacho/ETA · (3) Técnica antes de llegar · (4) Satisfacción Despacho.' },
      { t: 'Autogestión, pagos e IPTV+', b: '<b>Pagos/apoyo:</b> Mi Claro App · WhatsApp <b>6060-5555</b> · Tel. <b>2250-5555</b> · <code>sv.mipagoclaro.com</code> · Bancos (Fedecrédito, Agrícola, Davivienda, BAC, Promérica, Hipotecario) · Aki Pago · Punto Xpress.<br><b>IPTV+:</b> convierte TV análogo en Smart TV, pausa/graba/retrocede, descarga apps/juegos, voz, espejo, Bluetooth (5 disp.) y control parental.' }
    ]
  }
};
