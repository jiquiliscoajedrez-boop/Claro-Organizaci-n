/* =====================================================================
 * RedPulso — Campo: Anotador rápido (v4.1)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { RAPIDO_CHIPS, RAPIDO_REMINDERS, NET_OPTIONS } from './data-listas.js';
import { upsertClient } from './core-state.js';
import { $, esc, copyText, openWhatsApp, buildReminderIso, fmtDateTime, toast } from './core-utils.js';

const REM_OPTIONS = [
  ...RAPIDO_REMINDERS,
  { id: 'rem-none', label: 'Sin recordatorio', tipo: 'none' }
];

let onSavedCb = () => {};
const selectedChips = new Set();

function buildMetaPrompt(data) {
  const tpl = CONFIG.META_AI_TEMPLATE || 'Recuérdame {accion} a {nombre}{telPart} {cuando}.{notaPart}';
  const telPart = data.tel ? ` (${data.tel})` : '';
  const rawCuando = data.remOpt && data.remOpt.tipo !== 'none' ? data.remOpt.label : 'pronto';
  const cuando = rawCuando.replace(/\.$/, '');
  const notaTxt = [data.plan, data.zona, ...data.chips, data.notas].filter(Boolean).join(' · ');
  const notaPart = notaTxt ? ` Nota: ${notaTxt}` : '';

  return tpl
    .replace('{accion}', 'dar seguimiento')
    .replace('{nombre}', data.nombre)
    .replace('{telPart}', telPart)
    .replace('{cuando}', cuando)
    .replace('{notaPart}', notaPart);
}

export function initRapidoTab({ onSaved } = {}) {
  if (typeof onSaved === 'function') onSavedCb = onSaved;
  const wrap = $('#cp-rapido');
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="quick-card">
      <div>
        <h3 class="card-title">Anotador rápido</h3>
        <p class="muted">Guarda un prospecto en segundos y genera su recordatorio sin incluir DUI ni dirección.</p>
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
          <label for="rap-zona">Zona / Distrito</label>
          <input type="text" id="rap-zona" class="inp" placeholder="Ej. Usulután / Oriente">
        </div>
        <div class="fld">
          <label for="rap-rem">Recordatorio</label>
          <select id="rap-rem" class="inp">
            ${REM_OPTIONS.map(r => `<option value="${esc(r.id)}">${esc(r.label)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="fld">
        <label for="rap-plan">Plan de interés</label>
        <input type="text" id="rap-plan" class="inp" list="rap-planes-dl" placeholder="Escribe o selecciona un plan...">
        <datalist id="rap-planes-dl">
          ${NET_OPTIONS.map(p => `<option value="${esc(p)}">`).join('')}
        </datalist>
      </div>

      <div class="fld">
        <label>Atajos de nota</label>
        <div class="chips-row" id="rap-quick-chips">
          ${RAPIDO_CHIPS.map(c => `<button type="button" class="chip" data-rchip="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </div>

      <div class="fld">
        <label for="rap-notas">Nota breve</label>
        <textarea id="rap-notas" class="inp" rows="2" placeholder="Ej. Pide validar cobertura GPON por la tarde..."></textarea>
      </div>

      <div class="quick-acts">
        <button type="button" class="btn btn-primary" id="rap-save-btn">Guardar prospecto</button>
        <button type="button" class="btn" id="rap-copy-meta">Meta AI (copiar + WA)</button>
        <button type="button" class="btn btn-wa" id="rap-wa-btn">Abrir WhatsApp</button>
      </div>
    </div>
  `;

  wrap.querySelector('#rap-quick-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-rchip]');
    if (!btn) return;
    const tag = btn.dataset.rchip;
    if (selectedChips.has(tag)) {
      selectedChips.delete(tag);
      btn.classList.remove('on');
    } else {
      selectedChips.add(tag);
      btn.classList.add('on');
    }
  });

  const collect = () => {
    const nombre = ($('#rap-nombre')?.value || '').trim();
    const tel = ($('#rap-tel')?.value || '').trim();
    const zona = ($('#rap-zona')?.value || '').trim();
    const plan = ($('#rap-plan')?.value || '').trim();
    const notas = ($('#rap-notas')?.value || '').trim();
    const remId = $('#rap-rem')?.value || 'rem-none';
    const remOpt = REM_OPTIONS.find(r => r.id === remId) || REM_OPTIONS[REM_OPTIONS.length - 1];
    const recordatorio = remOpt.tipo !== 'none' ? buildReminderIso(remOpt) : '';
    return { nombre, tel, zona, plan, notas, chips: Array.from(selectedChips), remOpt, recordatorio };
  };

  const resetForm = () => {
    ['rap-nombre', 'rap-tel', 'rap-zona', 'rap-plan', 'rap-notas'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    selectedChips.clear();
    wrap.querySelectorAll('#rap-quick-chips .chip').forEach(c => c.classList.remove('on'));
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
      chips: data.chips,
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
    const msg = buildMetaPrompt(data);
    copyText(msg, 'Recordatorio copiado para Meta AI');
    openWhatsApp(msg, CONFIG.META_AI_WA_NUMBER || '');
  });

  $('#rap-wa-btn')?.addEventListener('click', () => {
    const data = collect();
    if (!data.nombre) return toast('Escribe el nombre primero');
    const vendor = (CONFIG.WA_PITCH && CONFIG.WA_PITCH.vendorName) || 'Asesor';
    const txt = `Hola ${data.nombre}, te saluda ${vendor}. Te escribo para dar seguimiento a ${data.plan || 'la consulta de planes'} en ${data.zona || 'tu zona'}.`;
    openWhatsApp(txt, data.tel);
  });
}
