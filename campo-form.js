/* =====================================================================
 * RedPulso — Campo: Formulario completo de prospecto (v4.0)
 * ===================================================================== */

import { state, upsertClient } from './core-state.js';
import { $, toast } from './core-utils.js';

let onSavedCb = () => {};

function renderForm() {
  const wrap = $('#cp-nuevo');
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="card">
      <div class="card-top">
        <div>
          <h3 class="card-title" id="cf-title">Nuevo prospecto completo</h3>
          <p class="muted">Registra datos de contacto, dirección y notas de seguimiento.</p>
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
          <input type="text" id="cf-zona" class="inp" placeholder="Ej. San Miguel">
        </div>
        <div class="fld">
          <label for="cf-estado">Estado</label>
          <select id="cf-estado" class="inp">
            <option value="Caliente">Caliente</option>
            <option value="Tibio" selected>Tibio</option>
            <option value="Frío">Frío</option>
            <option value="Cerrado">Cerrado</option>
          </select>
        </div>
      </div>

      <div class="row-2">
        <div class="fld">
          <label for="cf-plan">Plan de interés</label>
          <input type="text" id="cf-plan" class="inp" placeholder="Ej. Combo Full Claro $37">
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
        <label for="cf-notas">Notas</label>
        <textarea id="cf-notas" class="inp" rows="3" placeholder="Detalles de cobertura, horario preferido, dudas..."></textarea>
      </div>

      <div class="row-acts">
        <button type="button" class="btn btn-primary" id="cf-save-btn" style="flex:1">Guardar prospecto</button>
        <button type="button" class="btn" id="cf-clear-btn">Limpiar</button>
      </div>
    </div>
  `;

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
  if ($('#cf-title')) $('#cf-title').textContent = `Editar: ${client.nombre}`;
  if ($('#cf-id')) $('#cf-id').value = client.id || '';
  if ($('#cf-nombre')) $('#cf-nombre').value = client.nombre || '';
  if ($('#cf-tel')) $('#cf-tel').value = client.tel || '';
  if ($('#cf-zona')) $('#cf-zona').value = client.zona || '';
  if ($('#cf-estado')) $('#cf-estado').value = client.estado || 'Tibio';
  if ($('#cf-plan')) $('#cf-plan').value = client.plan || '';
  if ($('#cf-dui')) $('#cf-dui').value = client.dui || '';
  if ($('#cf-dir')) $('#cf-dir').value = client.direccion || '';
  if ($('#cf-notas')) $('#cf-notas').value = client.notas || '';
}

export function initFormTab({ onSaved } = {}) {
  if (typeof onSaved === 'function') onSavedCb = onSaved;
  renderForm();
}
