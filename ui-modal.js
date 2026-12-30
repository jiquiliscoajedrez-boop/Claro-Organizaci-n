/* =====================================================================
 * RedPulso — Modales y drawers (v4.0)
 * ===================================================================== */

import { $ } from './core-utils.js';
import { ICONS } from './ui-icons.js';

export function initModals() {
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.innerHTML = ICONS.close;
    btn.addEventListener('click', () => {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  ['m-det', 'm-gen'].forEach(id => {
    const bd = document.getElementById(id);
    if (!bd) return;
    bd.addEventListener('click', e => {
      if (e.target === bd) closeModal(id);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal('m-det');
      closeModal('m-gen');
    }
  });
}

export function openDetailModal(title, bodyHtml, footerHtml = '') {
  const m = $('#m-det');
  if (!m) return;
  $('#md-t').textContent = title || 'Detalle';
  $('#md-b').innerHTML = bodyHtml || '';
  $('#md-f').innerHTML = footerHtml || '';
  m.hidden = false;
  return m;
}

export function openGenModal(title, bodyHtml, footerHtml = '') {
  const m = $('#m-gen');
  if (!m) return;
  $('#mg-t').textContent = title || 'Acción';
  $('#mg-b').innerHTML = bodyHtml || '';
  $('#mg-f').innerHTML = footerHtml || '';
  m.hidden = false;
  return m;
}

export function closeModal(id = 'm-det') {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

export function confirmDialog({ title = 'Confirmar', message = '', okText = 'Confirmar', danger = false, onConfirm }) {
  const body = `<p class="card-sub">${message}</p>`;
  const foot = `
    <div class="row-acts" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="dlg-cancel">Cancelar</button>
      <button type="button" class="btn btn-sm ${danger ? 'btn-danger' : 'btn-primary'}" id="dlg-ok">${okText}</button>
    </div>
  `;
  openGenModal(title, body, foot);
  $('#dlg-cancel')?.addEventListener('click', () => closeModal('m-gen'));
  $('#dlg-ok')?.addEventListener('click', () => {
    closeModal('m-gen');
    if (typeof onConfirm === 'function') onConfirm();
  });
}
