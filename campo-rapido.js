/* =====================================================================
 * RedPulso — Campo: Anotador rápido (v4.0)
 * ===================================================================== */

import { PLANES_RAPIDOS, ZONAS_RAPIDAS } from './data-listas.js';
import { upsertClient } from './core-state.js';
import { $, esc, copyText, openWhatsApp, buildReminderIso, fmtDateTime, toast } from './core-utils.js';

const REM_OPTIONS = [
  { id: 'hoy_tarde', label: 'Hoy 4:00 PM', tipo: 'hoy', hour: 16, minute: 0 },
  { id: 'manana', label: 'Mañana 9:00 AM', tipo: 'dias', days: 1, hour: 9, minute: 0 },
  { id: '3dias', label: 'En 3 días', tipo: 'dias', days: 3, hour: 9, minute: 0 },
  { id: 'ninguno', label: 'Sin recordatorio', tipo: 'none' }
];

let onSavedCb = () => {};

function buildMetaPrompt(client, remOpt) {
  const parts = [
    `Recuérdame dar seguimiento a ${client.nombre}`,
    client.tel ? `(tel: ${client.tel})` : '',
    client.plan ? `interesado en ${client.plan}` : '',
    client.zona ? `en ${client.zona}` : '',
    client.notas ? `— Nota: ${client.notas}` : ''
  ].filter(Boolean);
  const when = remOpt && remOpt.tipo !== 'none' ? ` [${remOpt.label}]` : '';
  return parts.join(' ') + when;
}

export function initRapidoTab({ onSaved } = {}) {
  if (typeof onSaved === 'function') onSavedCb = onSaved;
  const wrap = $('#cp-rapido');
  if (!wrap) return;

  const planes = Array.isArray(PLANES_RAPIDOS) && PLANES_RAPIDOS.length
    ? PLANES_RAPIDOS
    : ['Combo $35', 'Combo $37', 'Combo $40', 'Focalizada $21', 'Hogar Regular'];

  const zonas = Array.isArray(ZONAS_RAPIDAS) && ZONAS_RAPIDAS.length
    ? ZONAS_RAPIDAS
    : ['San Miguel', 'Usulután', 'La Unión', 'Morazán', 'Jiquilisco'];

  wrap.innerHTML = `
    <div class="quick-card">
      <div>
        <h3 class="card-title">Anotador rápido</h3>
        <p class="muted">Guarda un prospecto en segundos y genera su recordatorio.</p>
      </div>

      <div class="row-2">
        <div class="fld">
          <label for="rap-nombre">Nombre *</label>
          <input type="text" id="rap-nombre" class="inp" placeholder="Ej. Carlos Méndez" autocomplete="off">
        </div>
        <div class="fld">
          <label for="rap-tel">Teléfono</label>
          <input type="tel" id="rap-tel" class="inp" placeholder="7777-8888" inputmode="tel">
        </div>
      </div>

      <div class="row-2">
        <div class="fld">
          <label for="rap-zona">Zona</label>
          <input type="text" id="rap-zona" class="inp" list="rap-zonas-dl" placeholder="Ej. San Miguel">
          <datalist id="rap-zonas-dl">
            ${zonas.map(z => `<option value="${esc(z)}">`).join('')}
          </datalist>
        </div>
        <div class="fld">
          <label for="rap-rem">Recordatorio</label>
          <select id="rap-rem" class="inp">
            ${REM_OPTIONS.map(r => `<option value="${r.id}">${esc(r.label)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="fld">
        <label for="rap-plan">Plan de interés</label>
        <input type="text" id="rap-plan" class="inp" placeholder="Toca un chip o escribe el plan...">
        <div class="chips-row mt-8" id="rap-plan-chips">
          ${planes.map(p => `<button type="button" class="chip" data-rplan="${esc(p)}">${esc(p)}</button>`).join('')}
        </div>
      </div>

      <div class="fld">
        <label for="rap-notas">Nota breve</label>
        <textarea id="rap-notas" class="inp" rows="2" placeholder="Ej. Pide validar cobertura GPON por la tarde..."></textarea>
      </div>

      <div class="quick-acts">
        <button type="button" class="btn btn-primary" id="rap-save-btn">Guardar prospecto</button>
        <button type="button" class="btn" id="rap-copy-meta">Copiar recordatorio</button>
        <button type="button" class="btn btn-wa" id="rap-wa-btn">Abrir WhatsApp</button>
      </div>
    </div>
  `;

  wrap.querySelector('#rap-plan-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-rplan]');
    if (!btn) return;
    const inp = $('#rap-plan');
    if (inp) inp.value = btn.dataset.rplan;
    wrap.querySelectorAll('#rap-plan-chips .chip').forEach(c => {
      c.classList.toggle('on', c === btn);
    });
  });

  const collect = () => {
    const nombre = ($('#rap-nombre')?.value || '').trim();
    const tel = ($('#rap-tel')?.value || '').trim();
    const zona = ($('#rap-zona')?.value || '').trim();
    const plan = ($('#rap-plan')?.value || '').trim();
    const notas = ($('#rap-notas')?.value || '').trim();
    const remId = $('#rap-rem')?.value || 'ninguno';
    const remOpt = REM_OPTIONS.find(r => r.id === remId) || REM_OPTIONS[3];
    const recordatorio = remOpt.tipo !== 'none' ? buildReminderIso(remOpt) : '';
    return { nombre, tel, zona, plan, notas, remOpt, recordatorio };
  };

  const resetForm = () => {
    ['rap-nombre', 'rap-tel', 'rap-zona', 'rap-plan', 'rap-notas'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    wrap.querySelectorAll('#rap-plan-chips .chip').forEach(c => c.classList.remove('on'));
  };

  $('#rap-save-btn')?.addEventListener('click', () => {
    const data = collect();
    if (!data.nombre) {
      $('#rap-nombre')?.focus();
      return toast('Escribe al menos el nombre');
    }
    const saved = upsertClient({
      nombre: data.nombre,
      tel: data.tel,
      zona: data.zona,
      plan: data.plan,
      notas: data.notas,
      estado: 'Tibio',
      recordatorio: data.recordatorio,
      origen: 'rapido'
    });
    resetForm();
    onSavedCb(saved);
    toast(saved.recordatorio
      ? `Guardado · Recordar ${fmtDateTime(saved.recordatorio)}`
      : 'Prospecto guardado');
  });

  $('#rap-copy-meta')?.addEventListener('click', () => {
    const data = collect();
    if (!data.nombre) return toast('Escribe el nombre primero');
    copyText(buildMetaPrompt(data, data.remOpt), 'Recordatorio copiado');
  });

  $('#rap-wa-btn')?.addEventListener('click', () => {
    const data = collect();
    if (!data.nombre) return toast('Escribe el nombre primero');
    const txt = `Hola ${data.nombre}, te saluda Alejo. Te escribo para dar seguimiento a ${data.plan || 'la consulta de planes'} en ${data.zona || 'tu zona'}.`;
    openWhatsApp(txt, data.tel);
  });
}
