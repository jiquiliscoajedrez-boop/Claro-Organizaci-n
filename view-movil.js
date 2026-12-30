/* =====================================================================
 * RedPulso — Vista 3: Pospago Móvil y Ultra WiFi AX3 (v4.0)
 * ===================================================================== */

import { MOVIL, ULTRA_WIFI } from './data-movil.js';
import { state } from './core-state.js';
import { $, $$, esc } from './core-utils.js';

function renderMovilList() {
  const wrap = $('#m-list');
  if (!wrap) return;
  const list = MOVIL[state.activeMovilTab] || MOVIL.dex;

  wrap.innerHTML = list.map(m => `
    <article class="card">
      <div class="card-top">
        <div>
          <h3 class="card-title">${esc(m.titulo)}</h3>
          ${m.antes ? `<span class="muted">Antes ${esc(m.antes)}</span>` : ''}
        </div>
        <div class="card-price">${esc(m.precio)}</div>
      </div>
      <div class="tags">
        <span class="tag ok">${esc(m.datos)}</span>
        <span class="tag">${esc(m.min)}</span>
      </div>
      <p class="card-sub"><b>Streaming:</b> ${esc(m.stream)}</p>
      <p class="card-sub"><b>Apps:</b> ${esc(m.apps)}</p>
      ${m.nota ? `<div class="muted">${esc(m.nota)}</div>` : ''}
    </article>
  `).join('');
}

function renderUltraWifi() {
  const wrap = $('#m-ultrawifi');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="card-top">
      <div>
        <div class="tags mb-8"><span class="tag info">Ultra WiFi</span></div>
        <h3 class="card-title">${esc(ULTRA_WIFI.titulo)}</h3>
        <p class="muted">${esc(ULTRA_WIFI.sub)}</p>
      </div>
      <div class="card-price">${esc(ULTRA_WIFI.contado)}</div>
    </div>
    <div class="tbl-wrap">
      <table class="tbl">
        <thead>
          <tr>
            <th>Perfil</th>
            <th class="num">Prima</th>
            <th class="num">3m</th>
            <th class="num">6m</th>
            <th class="num">12m</th>
            <th class="num">18m</th>
            <th class="num">24m</th>
          </tr>
        </thead>
        <tbody>
          ${ULTRA_WIFI.filas.map(f => `
            <tr>
              <td><b>${esc(f.perfil)}</b></td>
              <td class="num">${esc(f.prima)}</td>
              <td class="num">${esc(f.m3)}</td>
              <td class="num">${esc(f.m6)}</td>
              <td class="num">${esc(f.m12)}</td>
              <td class="num">${esc(f.m18)}</td>
              <td class="num">${esc(f.m24)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <p class="muted">${esc(ULTRA_WIFI.nota)}</p>
  `;
}

export function initMovilView() {
  renderMovilList();
  renderUltraWifi();
  $$('#m-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeMovilTab = btn.dataset.mt || 'dex';
      $$('#m-tabs button').forEach(b => b.classList.toggle('on', b.dataset.mt === state.activeMovilTab));
      renderMovilList();
    });
  });
}
