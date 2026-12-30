/* =====================================================================
 * RedPulso — Vista 1: Combos Full Claro (v4.0)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { COMBOS } from './data-combos.js';
import { IPTV_BENEFITS } from './data-reglas.js';
import { $, $$, esc, copyText, openWhatsApp, toast } from './core-utils.js';
import { openDetailModal, closeModal } from './ui-modal.js';

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'oriente', label: 'Oriente' },
  { id: 'competencia', label: 'Competencia' },
  { id: 'regular', label: 'Regular / Promo' }
];

let activeFilter = 'all';
let query = '';

function buildWaPitch(item) {
  const wp = CONFIG.WA_PITCH || {};
  const useEmoji = wp.useEmojis !== false;
  const vendor = wp.vendorName || 'Alejo';
  const greeting = (useEmoji ? wp.greeting : wp.greetingPlain || wp.greeting || '')
    .replace('{vendor}', vendor);
  const title = useEmoji
    ? `🔥 ${item.waTitle || item.titulo.toUpperCase()} 🔥`
    : (item.waTitle || item.titulo.toUpperCase());
  const lines = useEmoji
    ? (item.waLines || [])
    : (item.waLinesPlain || item.waLines || []);
  const iptvTitle = useEmoji
    ? (wp.iptvTitle || '')
    : (wp.iptvTitlePlain || '');
  const iptvLines = useEmoji
    ? (wp.iptvLines || [])
    : (wp.iptvPlainLines || wp.iptvLines || []);
  const tagline = useEmoji
    ? (item.waTagline || '')
    : (item.waTaglinePlain || '');
  const closing = useEmoji
    ? (wp.closing || '')
    : (wp.closingPlain || '');

  const parts = [greeting, '', title, ...lines];
  if (item.iptv && iptvLines.length) {
    parts.push('', iptvTitle, ...iptvLines);
  }
  if (tagline) parts.push('', tagline);
  if (closing) parts.push('', closing);
  return parts.join('\n').trim();
}

function openComboDetail(item) {
  const pills = (item.pills || []).map(p => `<span class="tag">${esc(p)}</span>`).join('');
  const movilLi = (item.movil || []).map(x => `<li>${esc(x)}</li>`).join('');
  const fijoLi = (item.fijo || []).map(x => `<li>${esc(x)}</li>`).join('');
  const iptvLi = IPTV_BENEFITS.map(x => `<li>${esc(x)}</li>`).join('');

  const body = `
    <div class="hero-sheet">
      <div>
        <div class="tags mb-8"><span class="tag ${esc(item.tagCls || '')}">${esc(item.perfil)}</span></div>
        <div style="font-size:1.05rem;font-weight:700">${esc(item.titulo)}</div>
        <p class="muted">${esc(item.pitch || item.golden)}</p>
      </div>
      <b>${esc(item.precio)}</b>
    </div>
    ${item.waWarning ? `<div class="alert warn">${esc(item.waWarning)}</div>` : ''}
    <div class="tags">${pills}</div>
    <div class="blk">
      <div class="blk-h"><h4>Plan Móvil Pospago</h4><em>${esc(item.movilPrecio || '')}</em></div>
      <ul>${movilLi}</ul>
    </div>
    <div class="blk">
      <div class="blk-h"><h4>Servicio Hogar (Fijo)</h4><em>${esc(item.fijoPrecio || '')}</em></div>
      <ul>${fijoLi}</ul>
    </div>
    ${item.iptv ? `
      <div class="blk">
        <div class="blk-h"><h4>Beneficios IPTV+ incluidos</h4></div>
        <ul>${iptvLi}</ul>
      </div>
    ` : ''}
    ${item.extra ? `<div class="blk"><div class="blk-h"><h4>Detalles adicionales</h4></div><p class="card-sub">${esc(item.extra)}</p></div>` : ''}
  `;

  const foot = `
    <div class="row-acts">
      <button type="button" class="btn btn-wa" id="cb-wa" style="flex:1">Enviar por WhatsApp</button>
      <button type="button" class="btn" id="cb-copy">Copiar pitch</button>
    </div>
  `;

  openDetailModal(item.titulo, body, foot);
  const pitch = buildWaPitch(item);

  $('#cb-wa')?.addEventListener('click', () => {
    openWhatsApp(pitch);
    toast('Abriendo WhatsApp...');
  });
  $('#cb-copy')?.addEventListener('click', () => {
    copyText(pitch, 'Pitch copiado');
  });
}

function renderChips() {
  const wrap = $('#combo-chips');
  if (!wrap) return;
  wrap.innerHTML = FILTERS.map(f =>
    `<button type="button" class="chip ${f.id === activeFilter ? 'on' : ''}" data-cf="${f.id}">${esc(f.label)}</button>`
  ).join('');
}

export function renderCombos() {
  const list = $('#list-combos');
  if (!list) return;
  const q = query.trim().toLowerCase();

  const items = COMBOS.filter(c => {
    if (activeFilter !== 'all' && c.filtro !== activeFilter) return false;
    if (!q) return true;
    const hay = [
      c.titulo, c.precio, c.perfil, c.pitch, c.golden,
      ...(c.pills || []), ...(c.movil || []), ...(c.fijo || [])
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });

  if (!items.length) {
    list.innerHTML = '<div class="empty">No hay combos que coincidan con ese filtro o búsqueda.</div>';
    return;
  }

  list.innerHTML = items.map(c => `
    <article class="card tap" data-combo-id="${esc(c.id)}">
      <div class="card-top">
        <div>
          <div class="tags mb-8">
            <span class="tag ${esc(c.tagCls || '')}">${esc(c.perfil)}</span>
            ${c.hbo ? '<span class="tag pur">HBO Max</span>' : ''}
          </div>
          <h3 class="card-title">${esc(c.titulo)}</h3>
        </div>
        <div class="card-price">${esc(c.precio)}</div>
      </div>
      <p class="card-sub">${esc(c.pitch || c.golden)}</p>
      <div class="tags">${(c.pills || []).map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div>
      <div class="card-foot">
        <span class="muted">Móvil ${esc(c.movilPrecio || '')} · Fijo ${esc(c.fijoPrecio || '')}</span>
        <button type="button" class="btn-ghost" data-combo-id="${esc(c.id)}">Ver detalle</button>
      </div>
    </article>
  `).join('');
}

export function initCombosView() {
  renderChips();
  renderCombos();

  $('#combo-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-cf]');
    if (!btn) return;
    activeFilter = btn.dataset.cf;
    $$('#combo-chips .chip').forEach(c => c.classList.toggle('on', c.dataset.cf === activeFilter));
    renderCombos();
  });

  $('#q-combos')?.addEventListener('input', e => {
    query = e.target.value || '';
    renderCombos();
  });

  $('#list-combos')?.addEventListener('click', e => {
    const el = e.target.closest('[data-combo-id]');
    if (!el) return;
    const item = COMBOS.find(c => c.id === el.dataset.comboId);
    if (item) openComboDetail(item);
  });
}
