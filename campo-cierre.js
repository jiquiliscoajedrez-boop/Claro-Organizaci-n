/* =====================================================================
 * RedPulso — Campo: Cierre, Firma, Respaldo y Notas (v4.1)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { CHECK, APOYO_COMERCIAL } from './data-listas.js';
import {
  state,
  saveNotes,
  exportBackupPayload,
  importBackupPayload,
  markBackupNow
} from './core-state.js';
import { $, esc, downloadText, fmtDateTime, daysSince, toast } from './core-utils.js';

let onOpenFirmaCb = () => {};
let onDataChangedCb = () => {};

function renderNotasTab() {
  const wrap = $('#cp-notas');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="card">
      <div class="card-top">
        <div>
          <h3 class="card-title">Notas libres</h3>
          <p class="muted">Se guardan automáticamente en este dispositivo.</p>
        </div>
        <span class="muted" id="notas-st">Guardado</span>
      </div>
      <textarea id="notas-area" class="inp" rows="10" placeholder="Anota promociones del día, direcciones, pendientes o recordatorios...">${esc(state.notes)}</textarea>
    </div>
  `;

  let timer = null;
  $('#notas-area')?.addEventListener('input', e => {
    const st = $('#notas-st');
    if (st) st.textContent = 'Guardando...';
    clearTimeout(timer);
    timer = setTimeout(() => {
      saveNotes(e.target.value);
      if (st) st.textContent = 'Guardado';
    }, 300);
  });
}

export function renderCierreTab() {
  const wrap = $('#cp-cierre');
  if (!wrap) return;

  const warnDays = Number(CONFIG.BACKUP_WARN_DAYS) || 7;
  const elapsed = daysSince(state.lastBackup);
  const showBackupWarn = state.clients.length > 0 && elapsed >= warnDays;
  const warnText = elapsed === Infinity
    ? 'Aún no has exportado un respaldo de tus prospectos. Conviene guardar una copia JSON.'
    : `Han pasado ${elapsed} día(s) desde tu último respaldo. Conviene exportar una copia JSON.`;

  wrap.innerHTML = `
    <div class="card mb-12">
      <div class="card-top">
        <div>
          <h3 class="card-title">Práctica de firma electrónica</h3>
          <p class="muted">Abre el simulador educativo en pantalla completa antes de cerrar.</p>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="btn-open-firma">Abrir simulador de firma</button>
    </div>

    <div class="card mb-12">
      <h3 class="card-title">Checklist de cierre</h3>
      <div>
        ${CHECK.map((txt, i) => `
          <label class="chk-item">
            <input type="checkbox" id="chk-c-${i}">
            <span>${esc(txt)}</span>
          </label>
        `).join('')}
      </div>
    </div>

    <div class="card mb-12">
      <h3 class="card-title">Apoyo comercial rápido</h3>
      <div style="display:grid;gap:8px">
        ${APOYO_COMERCIAL.map(item => `
          <div class="card-sub"><b>${esc(item.k)}:</b> ${esc(item.v)}</div>
        `).join('')}
      </div>
    </div>

    <div class="card">
      <h3 class="card-title">Respaldo de datos (JSON)</h3>
      ${showBackupWarn ? `<div class="alert warn">${esc(warnText)}</div>` : ''}
      <p class="muted">
        Prospectos guardados: <b>${state.clients.length}</b> ·
        Último respaldo: ${state.lastBackup ? esc(fmtDateTime(state.lastBackup)) : 'Nunca'}
      </p>
      <div class="row-acts mt-8">
        <button type="button" class="btn btn-dark" id="btn-exp-json" style="flex:1">Exportar respaldo</button>
        <label class="btn" style="flex:1;cursor:pointer">
          Importar JSON
          <input type="file" id="inp-imp-json" accept="application/json,.json" hidden>
        </label>
      </div>
    </div>
  `;

  $('#btn-open-firma')?.addEventListener('click', () => {
    onOpenFirmaCb();
  });

  $('#btn-exp-json')?.addEventListener('click', () => {
    const payload = exportBackupPayload();
    const date = new Date().toISOString().slice(0, 10);
    downloadText(`RedPulso-respaldo-${date}.json`, JSON.stringify(payload, null, 2));
    markBackupNow();
    renderCierreTab();
    toast('Respaldo descargado');
  });

  $('#inp-imp-json')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        importBackupPayload(parsed);
        renderCierreTab();
        renderNotasTab();
        onDataChangedCb();
        toast('Respaldo restaurado correctamente');
      } catch (_) {
        toast('Archivo JSON inválido', 2600);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}

export function initCierreTab({ onOpenFirma, onDataChanged } = {}) {
  if (typeof onOpenFirma === 'function') onOpenFirmaCb = onOpenFirma;
  if (typeof onDataChanged === 'function') onDataChangedCb = onDataChanged;
  renderCierreTab();
  renderNotasTab();
}
