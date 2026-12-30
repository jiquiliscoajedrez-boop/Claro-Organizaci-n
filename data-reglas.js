/* =====================================================================
 * RedPulso — Reglas: IPTV+, Convergencia, GPON y Guías (v4.0)
 * ===================================================================== */

export const IPTV_BENEFITS = [
  'Convierte su TV en Smart TV',
  'Pausa y retrocede en vivo',
  'Graba y programa lo que quiera ver después',
  'Descarga aplicaciones (YouTube, su Netflix, Claro Video y más)',
  'Control con comando de voz',
  'Los mismos canales en su celular'
];

export const CONVERGENCIA = [
  {
    titulo: '3 Play + Móvil Pospago',
    open: true,
    badges: [['Doble Datos', 'ok'], ['+50% GPON', 'red'], ['Instal. gratis', 'info']],
    movil: 'Doble Datos mensual en Pospago 360° (máx. 2 líneas por titular).',
    fijo: '+50% de velocidad mensual (solo GPON) + Instalación GRATIS.',
    extra: 'Aprobación express, instalación en 1 día hábil y prioridad en mantenimiento.'
  },
  {
    titulo: '2 Play + Móvil Pospago',
    open: false,
    badges: [['Doble Datos', 'ok'], ['Instal. gratis', 'info']],
    movil: 'Doble Datos mensual en Pospago 360° (máx. 2 líneas por titular).',
    fijo: 'Instalación GRATIS en Claro Hogar Doble (sin +50% velocidad).',
    extra: 'Aprobación express, instalación en 1 día hábil y prioridad en mantenimiento.'
  },
  {
    titulo: '1 Play + Móvil Pospago',
    open: false,
    badges: [['Sin beneficio promo', '']],
    movil: 'Sin beneficios adicionales.',
    fijo: 'Sin beneficios adicionales.',
    extra: 'No aplica Doble Datos ni +50% velocidad.'
  },
  {
    titulo: 'Clientes existentes · Full Claro',
    open: false,
    badges: [['18m móvil y fijo', 'pur']],
    movil: 'Plan Pospago 360° vigente (si no está vigente, renovar). Margen móvil: 12 y 6 meses.',
    fijo: 'Claro Hogar Triple + firma de Términos y Condiciones.',
    extra: '5 escenarios: (1) Ninguno+Ninguno→Venta nueva FC; (2) Triple+Ninguno→Venta nueva Pospago; (3) Triple+Prepago→Pre→Pos; (4) Ninguno+Pospago→Triple; (5) Ninguno+Ninguno→FC c/Smartphone.'
  }
];

export const GPON = {
  '3 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$75', p6: '$75', p3: '$135', p0: '$200' },
  '2 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$75', p6: '$75', p3: '$135', p0: '$200' },
  '1 Play': { p36: '$10', p24: '$10', p18: '$10', p12: '$45', p6: '$45', p3: '$75', p0: '$150' }
};

export const GUIAS = [
  {
    t: 'Requisitos por tipo de cliente',
    b: '<b>Nuevo:</b> DUI 150% (revés/derecho), comprobante de ingresos (&lt;6m), recibo luz (máx. 60d vencido), cargo automático restrictivo. <i>Extranjeros:</i> pasaporte o carné residente, contrato arrendamiento con cláusula especial, débito automático, NIT.<br><b>Existente:</b> DUI 150%, al día con Claro, recibo luz (si cambia dirección), cargo automático (sin límite de edad; eval. sistema si &gt;80 años).<br><b>Competencia:</b> DUI 150%, última factura competencia cancelada (ticket/sello, máx. 60d) o estado de cuenta electrónico mismo titular/dirección (sustituye luz). Si tiene Claro ≥4m se suma; si no, la factura debe cubrir el monto o presentar ingresos.'
  },
  {
    t: 'Comprobantes de ingresos y vigencia',
    b: 'Estado de cuenta bancario (últimos 3m, sello, 30d) · IVA (3m + mandamientos/pagos) · Remesas (3m, <b>no Tigo Money</b>) · Constancia salarial (45d, puesto/tiempo/salario) · AFP (6m cotizados, 30d) · Boleta de pago (1 mensual o 2 quincenales empresa reconocida) · Cargo a cuenta · Constancia de pensión (sellada/firmada, 30d).'
  },
  {
    t: 'Perfiles documentales',
    b: '<b>Pensionado:</b> DUI, luz, constancia pensión.<br><b>Asalariado:</b> DUI, luz, constancia salarial, boleta, banco, AFP.<br><b>Negocio propio:</b> DUI, luz, foto negocio, visita domiciliar.<br><b>Comercios:</b> DUI, luz, IVA 3m.<br><b>Remesa:</b> DUI, luz, remesas 3m.<br><b>Extranjero:</b> pasaporte, débito automático, NIT.'
  },
  {
    t: 'Clasificación crediticia y mora',
    b: 'Existentes (6m facturados/cancelados): <b>A/B</b> ($0–$50), <b>AA/BB</b> ($51–$75), <b>AAA/BBB</b> (hasta $150), <b>C/CC/CCC</b> (buró externo; máx. $35 buenas/sin ref., máx. $42 multimedia; malas ref. solo Créditos/Mesa de Control).<br><b>Mora:</b> Cero Pagos, Cliente Fraude, Incobrable (&gt;120 días).'
  },
  {
    t: 'Ciclos de facturación móvil',
    b: '<b>Comercializables (Masivo, digital):</b> Ciclo <b>33</b> (3→2, vto 15, bal. 22–31) · Ciclo <b>35</b> (18→17, vto 30, bal. 12–21) · Ciclo <b>17</b> (11→10, vto 23, bal. 1–11).<br><b>No comercializables:</b> 31 (1→30, Gob/Corp/Auto) y 34 (25→24, Masivo).'
  },
  {
    t: 'Portabilidad numérica',
    b: 'Horario <b>L–V 8:00 a.m.–5:00 p.m.</b> (sin asuetos) · <b>CIP</b> exclusivo prepago (SMS 5 min, válido mismo día) · Respuesta operador: <b>4h móvil / 8h fijo</b> · Ventana cambio: <b>L–V 1:00–3:00 a.m.</b><br>Requisitos: DUI, facturas al día (incl. emitidas no vencidas), ser titular, sin contrato vigente.'
  },
  {
    t: 'Metraje, postes y 4 llamadas',
    b: 'Máx. <b>150 m</b> del poste al módem (hasta 200 m con autorización); medir siempre con <b>odómetro</b>. Postes cada 50 m y cada cruce de calle (Claro brinda <b>2 postes adicionales</b> en GPON).<br><b>4 llamadas:</b> (1) Validación Créditos · (2) Cita Despacho/ETA · (3) Técnica antes de llegar · (4) Satisfacción Despacho.'
  },
  {
    t: 'Autogestión, pagos e IPTV+ (todos los Triples)',
    b: '<b>Pagos/apoyo:</b> Mi Claro App · WhatsApp <b>6060-5555</b> · Tel. <b>2250-5555</b> · <code>sv.mipagoclaro.com</code> · Bancos (Fedecrédito, Agrícola, Davivienda, BAC, Promérica, Hipotecario) · Aki Pago · Punto Xpress.<br><b>IPTV+ incluido en TODOS los Triples:</b> convierte TV análogo en Smart TV, pausa y retrocede en vivo, graba y programa, descarga apps y juegos (YouTube, su Netflix, Claro Video y más), control con comando de voz, mismos canales en el celular, espejo, Bluetooth (5 disp.) y control parental.'
  }
];
