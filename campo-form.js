/* =====================================================================
 * RedPulso — Campo: Formulario completo de prospecto (v4.1)
 * ===================================================================== */

import { ESTADOS, NET_OPTIONS, STORY_CHIPS, EXTRAS } from './data-listas.js';
import { state, upsertClient } from './core-state.js';
import { $, esc, toast } from './core-utils.js';

let onSavedCb = () => {};
const selectedChips = new Set();
const selectedExtras = new Set();

function syncChipButtons() {
  document.querySelectorAll('#cf-story-chips .chip').forEach(btn => {
    btn.classList.toggle('on', selectedChips.has(btn.dataset.schip));
  });
  document.querySelectorAll('#cf-extra-chips .chip').forEach(btn => {
    btn.classList.toggle('on', selectedExtras.has(btn.dataset.echip));
  });
}

function renderForm() {
  const wrap = $('#cp-nuevo');
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="card">
      <div class="card-top">
        <div>
          <h3 class="card-title" id="cf-title">Nuevo prospecto completo</h3>
          <p class="muted">Registra datos de contacto, dirección, contexto y notas de seguimiento.</p>
        </div>
      </div>

      <input type="hidden" id="cf-id" value="">

      <div class="row-2">
        <div class="fld">
          <label for="cf-nombre">Nombre completo *</label>
          <input type="text" id="cf-nombre" class="inp" placeholder="Nombre y apellido">
        </div>
        <div class="fld">
          <label for="cf-tel">Teléfono</label>
          <input type="tel" id="cf-tel" class="inp" placeholder="7777-8888" inputmode="tel">
        </div>
      </div>

      <div class="row-2">
        <div class="fld">
          <label for="cf-zona">Zona / Municipio</label>
          <input type="text" id="cf-zona" class="inp" placeholder="Ej. Usulután / Oriente">
        </div>
        <div class="fld">
          <label for="cf-estado">Estado</label>
          <select id="cf-estado" class="inp">
            ${ESTADOS.map(est => `<option value="${esc(est)}" ${est === 'Tibio' ? 'selected' : ''}>${esc(est)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="row-2">
        <div class="fld">
          <label for="cf-plan">Plan de interés</label>
          <input type="text" id="cf-plan" class="inp" list="cf-planes-dl" placeholder="Escribe o selecciona un plan...">
          <datalist id="cf-planes-dl">
            ${NET_OPTIONS.map(p => `<option value="${esc(p)}">`).join('')}
          </datalist>
        </div>
        <div class="fld">
          <label for="cf-dui">DUI (opcional)</label>
          <input type="text" id="cf-dui" class="inp" placeholder="00000000-0">
        </div>
      </div>

      <div class="fld">
        <label for="cf-dir">Dirección / referencia</label>
        <input type="text" id="cf-dir" class="inp" placeholder="Colonia, pasaje, punto de referencia...">
      </div>

      <div class="fld">
        <label>Contexto del cliente</label>
        <div class="chips-row" id="cf-story-chips">
          ${STORY_CHIPS.map(c => `<button type="button" class="chip" data-schip="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </div>

      <div class="fld">
        <label>Extras de interés</label>
        <div class="chips-row" id="cf-extra-chips">
          ${EXTRAS.map(ex => `<button type="button" class="chip" data-echip="${esc(ex)}">${esc(ex)}</button>`).join('')}
        </div>
      </div>

      <div class="fld">
        <label for="cf-notas">Notas</label>
        <textarea id="cf-notas" class="inp" rows="3" placeholder="Detalles de cobertura, horario preferido, dudas..."></textarea>
      </div>

      <div class="row-acts">
        <button type="button" class="btn btn-primary" id="cf-save-btn" style="flex:1">Guardar prospecto</button>
        <button type="button" class="btn" id="cf-clear-btn">Limpiar</button>
      </div>
    </div>
  `;

  $('#cf-story-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-schip]');
    if (!btn) return;
    const val = btn.dataset.schip;
    if (selectedChips.has(val)) selectedChips.delete(val);
    else selectedChips.add(val);
    syncChipButtons();
  });

  $('#cf-extra-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-echip]');
    if (!btn) return;
    const val = btn.dataset.echip;
    if (selectedExtras.has(val)) selectedExtras.delete(val);
    else selectedExtras.add(val);
    syncChipButtons();
  });

  $('#cf-save-btn')?.addEventListener('click', () => {
    const nombre = ($('#cf-nombre')?.value || '').trim();
    if (!nombre) {
      $('#cf-nombre')?.focus();
      return toast('El nombre es obligatorio');
    }
    const id = ($('#cf-id')?.value || '').trim() || undefined;
    const saved = upsertClient({
      id,
      nombre,
      tel: ($('#cf-tel')?.value || '').trim(),
      zona: ($('#cf-zona')?.value || '').trim(),
      estado: $('#cf-estado')?.value || 'Tibio',
      plan: ($('#cf-plan')?.value || '').trim(),
      dui: ($('#cf-dui')?.value || '').trim(),
      direccion: ($('#cf-dir')?.value || '').trim(),
      chips: Array.from(selectedChips),
      extras: Array.from(selectedExtras),
      notas: ($('#cf-notas')?.value || '').trim(),
      origen: 'campo'
    });
    clearForm();
    toast(id ? 'Prospecto actualizado' : 'Prospecto guardado');
    onSavedCb(saved);
  });

  $('#cf-clear-btn')?.addEventListener('click', clearForm);
}

export function clearForm() {
  state.editingClientId = null;
  selectedChips.clear();
  selectedExtras.clear();
  syncChipButtons();
  if ($('#cf-title')) $('#cf-title').textContent = 'Nuevo prospecto completo';
  ['cf-id', 'cf-nombre', 'cf-tel', 'cf-zona', 'cf-plan', 'cf-dui', 'cf-dir', 'cf-notas'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  if ($('#cf-estado')) $('#cf-estado').value = 'Tibio';
}

export function loadClientIntoForm(client) {
  if (!client) return;
  state.editingClientId = client.id;
  selectedChips.clear();
  selectedExtras.clear();
  (Array.isArray(client.chips) ? client.chips : []).forEach(c => selectedChips.add(c));
  (Array.isArray(client.extras) ? client.extras : []).forEach(ex => selectedExtras.add(ex));
  syncChipButtons();

  if ($('#cf-title')) $('#cf-title').textContent = `Editar: ${client.nombre}`;
  if ($('#cf-id')) $('#cf-id').value = client.id || '';
  if ($('#cf-nombre')) $('#cf-nombre').value = client.nombre || '';
  if ($('#cf-tel')) $('#cf-tel').value = client.tel || '';
  if ($('#cf-zona')) $('#cf-zona').value = client.zona || '';
  if ($('#cf-estado')) $('#cf-estado').value = ESTADOS.includes(client.estado) ? client.estado : 'Tibio';
  if ($('#cf-plan')) $('#cf-plan').value = client.plan || '';
  if ($('#cf-dui')) $('#cf-dui').value = client.dui || '';
  if ($('#cf-dir')) $('#cf-dir').value = client.direccion || '';
  if ($('#cf-notas')) $('#cf-notas').value = client.notas || '';
}

export function initFormTab({ onSaved } = {}) {
  if (typeof onSaved === 'function') onSavedCb = onSaved;
  renderForm();
}
