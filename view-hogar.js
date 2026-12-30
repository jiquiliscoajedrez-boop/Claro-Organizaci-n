/* =====================================================================
 * RedPulso — Vista 2: Hogar (Focalizadas, Full Claro y Regular) (v4.0)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { FOCALIZADAS, HOGAR_FULL, HOGAR_REG } from './data-hogar.js';
import { IPTV_BENEFITS } from './data-reglas.js';
import { state } from './core-state.js';
import { $, $$, esc, copyText, openWhatsApp, toast } from './core-utils.js';
import { openDetailModal } from './ui-modal.js';

function buildFocPitch(item) {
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
  const iptvTitle = useEmoji ? (wp.iptvTitle || '') : (wp.iptvTitlePlain || '');
  const iptvLines = useEmoji ? (wp.iptvLines || []) : (wp.iptvPlainLines || wp.iptvLines || []);
  const tagline = useEmoji ? (item.waTagline || '') : (item.waTaglinePlain || '');
  const closing = useEmoji ? (wp.closing || '') : (wp.closingPlain || '');

  const parts = [greeting, '', title, ...lines];
  if (item.iptv && iptvLines.length) {
    parts.push('', iptvTitle, ...iptvLines);
  }
  if (tagline) parts.push('', tagline);
  if (closing) parts.push('', closing);
  return parts.join('\n').trim();
}

function openFocDetail(item) {
  const incLi = (item.incluye || []).map(x => `<li>${esc(x)}</li>`).join('');
  const iptvLi = IPTV_BENEFITS.map(x => `<li>${esc(x)}</li>`).join('');

  const body = `
    <div class="hero-sheet">
      <div>
        <div class="tags mb-8"><span class="tag ${esc(item.tagCls || '')}">${esc(item.perfil)}</span></div>
        <div style="font-size:1.05rem;font-weight:700">${esc(item.titulo)}</div>
        <p class="muted">${esc(item.vel)} · ${esc(item.cobertura)}</p>
      </div>
      <b>${esc(item.precio)}</b>
    </div>
    ${item.adv ? `<div class="alert warn">${esc(item.adv)}</div>` : ''}
    ${item.waWarning ? `<div class="alert info">${esc(item.waWarning)}</div>` : ''}
    <div class="blk">
      <div class="blk-h"><h4>Incluye</h4></div>
      <ul>${incLi}</ul>
    </div>
    ${item.iptv ? `
      <div class="blk">
        <div class="blk-h"><h4>Beneficios IPTV+ incluidos</h4></div>
        <ul>${iptvLi}</ul>
      </div>
    ` : ''}
  `;

  const foot = `
    <div class="row-acts">
      <button type="button" class="btn btn-wa" id="foc-wa" style="flex:1">Enviar por WhatsApp</button>
      <button type="button" class="btn" id="foc-copy">Copiar pitch</button>
    </div>
  `;

  openDetailModal(item.titulo, body, foot);
  const pitch = buildFocPitch(item);
  $('#foc-wa')?.addEventListener('click', () => {
    openWhatsApp(pitch);
    toast('Abriendo WhatsApp...');
  });
  $('#foc-copy')?.addEventListener('click', () => copyText(pitch, 'Pitch copiado'));
}

export function renderHogar() {
  const focWrap = $('#list-foc');
  if (focWrap) {
    focWrap.innerHTML = FOCALIZADAS.map(f => `
      <article class="card tap" data-foc-id="${esc(f.id)}">
        <div class="card-top">
          <div>
            <div class="tags mb-8"><span class="tag ${esc(f.tagCls || '')}">${esc(f.perfil)}</span></div>
            <h3 class="card-title">${esc(f.titulo)}</h3>
          </div>
          <div class="card-price">${esc(f.precio)}</div>
        </div>
        <p class="card-sub">${esc(f.pitch || f.cobertura)}</p>
        <div class="tags">
          <span class="tag">${esc(f.vel)}</span>
          ${f.iptv ? '<span class="tag ok">IPTV+</span>' : ''}
        </div>
        <div class="card-foot">
          <span class="muted">${esc(f.cobertura)}</span>
          <button type="button" class="btn-ghost" data-foc-id="${esc(f.id)}">Ver detalle</button>
        </div>
      </article>
    `).join('');
  }

  const fullWrap = $('#list-hfull');
  if (fullWrap) {
    fullWrap.innerHTML = HOGAR_FULL.map(h => `
      <article class="card">
        <div class="card-top">
          <div>
            <div class="tags mb-8">
              <span class="tag red">Full Claro Triple</span>
              ${h.hbo ? '<span class="tag pur">HBO Max</span>' : ''}
              ${h.gpon ? '<span class="tag info">GPON</span>' : ''}
            </div>
            <h3 class="card-title">Hogar ${esc(h.full)}</h3>
          </div>
          <div class="card-price">${esc(h.precio)}</div>
        </div>
        <div class="speed-strip">
          <span>Regular: ${esc(h.regular)}</span>
          <span class="arrow">→</span>
          <span>Full Claro: ${esc(h.full)}</span>
        </div>
        <p class="card-sub">${esc(h.extra)}</p>
      </article>
    `).join('');
  }

  const regWrap = $('#list-hreg');
  if (regWrap) {
    regWrap.innerHTML = `
      <div class="card full-span">
        <div class="tbl-wrap">
          <table class="tbl">
            <thead>
              <tr>
                <th>Velocidad</th>
                <th class="num">Solo Int.</th>
                <th class="num">Triple</th>
                <th>Extras incluidos</th>
              </tr>
            </thead>
            <tbody>
              ${HOGAR_REG.map(r => `
                <tr>
                  <td><b>${esc(r.vel)}</b>${r.nota ? `<div class="muted">${esc(r.nota)}</div>` : ''}</td>
                  <td class="num">${esc(r.solo)}</td>
                  <td class="num"><b>${esc(r.triple)}</b></td>
                  <td>${esc(r.extras)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
}

export function setHogarTab(sub) {
  const valid = ['focalizada', 'full', 'regular'];
  const next = valid.includes(sub) ? sub : 'focalizada';
  state.activeHogarTab = next;
  $$('#h-tabs button').forEach(b => b.classList.toggle('on', b.dataset.ht === next));
  $$('.h-pane').forEach(p => { p.hidden = p.id !== `hp-${next}`; });
}

export function initHogarView() {
  renderHogar();
  $$('#h-tabs button').forEach(btn => {
    btn.addEventListener('click', () => setHogarTab(btn.dataset.ht));
  });
  $('#list-foc')?.addEventListener('click', e => {
    const el = e.target.closest('[data-foc-id]');
    if (!el) return;
    const item = FOCALIZADAS.find(f => f.id === el.dataset.focId);
    if (item) openFocDetail(item);
  });
}
