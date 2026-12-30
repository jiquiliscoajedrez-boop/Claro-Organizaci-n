/* =====================================================================
 * RedPulso — Campo: Lista y gestión de clientes (v4.1)
 * ===================================================================== */

import { ESTADOS } from './data-listas.js';
import { state, deleteClient, addClientHistory } from './core-state.js';
import { $, esc, formatPhone, fmtDateTime, onlyDigits, toast } from './core-utils.js';
import { ICONS } from './ui-icons.js';
import { openDetailModal, confirmDialog, closeModal } from './ui-modal.js';
import { openClientWaModal } from './campo-whatsapp.js';

const FILTER_ESTADOS = ['Todos', ...ESTADOS];

let filterEstado = 'Todos';
let searchQ = '';
let onEditCb = () => {};

function tagClassForEstado(est) {
  if (est === 'Caliente') return 'red';
  if (est === 'Cerrado') return 'ok';
  if (est === 'Seguimiento') return 'pur';
  if (est === 'Frío') return 'info';
  return 'warn';
}

function openClientDetail(client) {
  const hist = Array.isArray(client.history) ? client.history : [];
  const chips = Array.isArray(client.chips) ? client.chips : [];
  const extras = Array.isArray(client.extras) ? client.extras : [];

  const body = `
    <div class="hero-sheet">
      <div>
        <div class="tags mb-8"><span class="tag ${tagClassForEstado(client.estado)}">${esc(client.estado || 'Tibio')}</span></div>
        <div style="font-size:1.05rem;font-weight:700">${esc(client.nombre)}</div>
        <p class="muted">${esc(client.zona || 'Sin zona')} · ${esc(client.plan || 'Sin plan')}</p>
      </div>
    </div>
    <div class="blk">
      <div class="blk-h"><h4>Contacto</h4></div>
      <div class="card-sub"><b>Teléfono:</b> ${esc(formatPhone(client.tel) || '—')}</div>
      ${client.dui ? `<div class="card-sub"><b>DUI:</b> ${esc(client.dui)}</div>` : ''}
      ${client.direccion ? `<div class="card-sub"><b>Dirección:</b> ${esc(client.direccion)}</div>` : ''}
      ${client.recordatorio ? `<div class="card-sub"><b>Recordatorio:</b> ${esc(fmtDateTime(client.recordatorio))}</div>` : ''}
    </div>
    ${chips.length ? `<div class="blk"><div class="blk-h"><h4>Contexto / etiquetas</h4></div><div class="tags">${chips.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div></div>` : ''}
    ${extras.length ? `<div class="blk"><div class="blk-h"><h4>Extras de interés</h4></div><div class="tags">${extras.map(x => `<span class="tag pur">${esc(x)}</span>`).join('')}</div></div>` : ''}
    ${client.notas ? `<div class="blk"><div class="blk-h"><h4>Notas</h4></div><p class="card-sub">${esc(client.notas)}</p></div>` : ''}
    <div class="blk">
      <div class="blk-h"><h4>Historial</h4></div>
      ${hist.length ? `
        <div class="tl">
          ${hist.map(h => `
            <div class="tl-item">
              <div class="tl-time">${esc(fmtDateTime(h.at))}</div>
              <div>${esc(h.text)}</div>
            </div>
          `).join('')}
        </div>
      ` : '<p class="muted">Sin movimientos registrados.</p>'}
      <div class="row-acts mt-8">
        <input type="text" id="cl-hist-inp" class="inp" placeholder="Agregar nota al historial..." style="flex:1">
        <button type="button" class="btn btn-sm btn-primary" id="cl-hist-add">Guardar</button>
      </div>
    </div>
  `;
  const foot = `
    <div class="row-acts">
      <button type="button" class="btn btn-wa" id="cl-det-wa" style="flex:1">WhatsApp</button>
      <button type="button" class="btn" id="cl-det-edit">Editar</button>
      <button type="button" class="btn btn-danger" id="cl-det-del">Eliminar</button>
    </div>
  `;

  openDetailModal(client.nombre, body, foot);

  $('#cl-hist-add')?.addEventListener('click', () => {
    const inp = $('#cl-hist-inp');
    const txt = (inp?.value || '').trim();
    if (!txt) return;
    addClientHistory(client.id, txt);
    openClientDetail(client);
    renderClientesTab();
    toast('Nota agregada');
  });

  $('#cl-det-wa')?.addEventListener('click', () => {
    closeModal('m-det');
    openClientWaModal(client, { onHistoryChange: renderClientesTab });
  });

  $('#cl-det-edit')?.addEventListener('click', () => {
    closeModal('m-det');
    onEditCb(client);
  });

  $('#cl-det-del')?.addEventListener('click', () => {
    confirmDialog({
      title: 'Eliminar prospecto',
      message: `¿Eliminar a <b>${esc(client.nombre)}</b> de tu lista local?`,
      okText: 'Eliminar',
      danger: true,
      onConfirm: () => {
        deleteClient(client.id);
        closeModal('m-det');
        renderClientesTab();
        toast('Prospecto eliminado');
      }
    });
  });
}

export function renderClientesTab() {
  const wrap = $('#cp-clientes');
  if (!wrap) return;

  const total = state.clients.length;
  const calientes = state.clients.filter(c => c.estado === 'Caliente').length;
  const cerrados = state.clients.filter(c => c.estado === 'Cerrado').length;

  const q = searchQ.trim().toLowerCase();
  const filtered = state.clients.filter(c => {
    if (filterEstado !== 'Todos' && c.estado !== filterEstado) return false;
    if (!q) return true;
    const hay = [
      c.nombre, c.tel, c.zona, c.plan, c.notas,
      ...(Array.isArray(c.chips) ? c.chips : []),
      ...(Array.isArray(c.extras) ? c.extras : [])
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });

  wrap.innerHTML = `
    <div class="kpi-bar">
      <div class="kpi-item"><div class="kpi-val">${total}</div><div class="kpi-lbl">Total</div></div>
      <div class="kpi-item"><div class="kpi-val">${calientes}</div><div class="kpi-lbl">Calientes</div></div>
      <div class="kpi-item"><div class="kpi-val">${cerrados}</div><div class="kpi-lbl">Cerrados</div></div>
    </div>

    <div class="search-wrap">
      <input type="search" id="q-clientes" class="inp" placeholder="Buscar cliente por nombre, zona, plan o teléfono..." value="${esc(searchQ)}">
    </div>

    <div class="chips-row" id="cl-est-chips">
      ${FILTER_ESTADOS.map(est => `<button type="button" class="chip ${filterEstado === est ? 'on' : ''}" data-est="${esc(est)}">${esc(est)}</button>`).join('')}
    </div>

    <div class="grid-cards" id="cl-list">
      ${filtered.length ? filtered.map(c => {
        const telDigits = onlyDigits(c.tel);
        return `
          <article class="card cl-card">
            <div class="cl-body" data-cl-open="${esc(c.id)}" style="cursor:pointer">
              <div class="card-top">
                <div>
                  <h3 class="card-title">${esc(c.nombre)}</h3>
                  <div class="muted">${esc(c.zona || 'Sin zona')} · ${esc(c.plan || 'Sin plan')}</div>
                </div>
                <span class="tag ${tagClassForEstado(c.estado)}">${esc(c.estado || 'Tibio')}</span>
              </div>
              ${c.tel ? `<div class="card-sub">${esc(formatPhone(c.tel))}</div>` : ''}
              ${c.notas ? `<div class="muted">${esc(c.notas)}</div>` : ''}
              ${c.recordatorio ? `<div class="tag info" style="width:fit-content">Recordar: ${esc(fmtDateTime(c.recordatorio))}</div>` : ''}
            </div>
            <div class="cl-acts">
              <button type="button" data-cl-wa="${esc(c.id)}">${ICONS.wa}<span>WA</span></button>
              ${telDigits ? `<a href="tel:${esc(telDigits)}">${ICONS.phone}<span>Llamar</span></a>` : `<button type="button" disabled style="opacity:.45">${ICONS.phone}<span>Llamar</span></button>`}
              <button type="button" data-cl-edit="${esc(c.id)}">${ICONS.edit}<span>Editar</span></button>
              <button type="button" data-cl-del="${esc(c.id)}">${ICONS.trash}<span>Borrar</span></button>
            </div>
          </article>
        `;
      }).join('') : '<div class="empty">No hay prospectos registrados con este filtro.</div>'}
    </div>
  `;

  $('#q-clientes')?.addEventListener('input', e => {
    searchQ = e.target.value || '';
    const pos = e.target.selectionStart;
    renderClientesTab();
    const next = $('#q-clientes');
    if (next) {
      next.focus();
      try { next.setSelectionRange(pos, pos); } catch (_) {}
    }
  });

  $('#cl-est-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-est]');
    if (!btn) return;
    filterEstado = btn.dataset.est;
    renderClientesTab();
  });

  wrap.querySelectorAll('[data-cl-open]').forEach(el => {
    el.addEventListener('click', () => {
      const c = state.clients.find(x => x.id === el.dataset.clOpen);
      if (c) openClientDetail(c);
    });
  });

  wrap.querySelectorAll('[data-cl-wa]').forEach(el => {
    el.addEventListener('click', () => {
      const c = state.clients.find(x => x.id === el.dataset.clWa);
      if (c) openClientWaModal(c, { onHistoryChange: renderClientesTab });
    });
  });

  wrap.querySelectorAll('[data-cl-edit]').forEach(el => {
    el.addEventListener('click', () => {
      const c = state.clients.find(x => x.id === el.dataset.clEdit);
      if (c) onEditCb(c);
    });
  });

  wrap.querySelectorAll('[data-cl-del]').forEach(el => {
    el.addEventListener('click', () => {
      const c = state.clients.find(x => x.id === el.dataset.clDel);
      if (!c) return;
      confirmDialog({
        title: 'Eliminar prospecto',
        message: `¿Eliminar a <b>${esc(c.nombre)}</b>?`,
        okText: 'Eliminar',
        danger: true,
        onConfirm: () => {
          deleteClient(c.id);
          renderClientesTab();
          toast('Prospecto eliminado');
        }
      });
    });
  });
}

export function initClientesTab({ onEdit } = {}) {
  if (typeof onEdit === 'function') onEditCb = onEdit;
  renderClientesTab();
}
