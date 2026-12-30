/* =====================================================================
 * RedPulso — Vista 4: Reglas, GPON, Guías y Depurar (v4.0)
 * ===================================================================== */

import { IPTV_BENEFITS, CONVERGENCIA, GPON, GUIAS } from './data-reglas.js';
import { state, saveDep } from './core-state.js';
import { $, $$, esc, uid, toast } from './core-utils.js';

let onDepChangeCb = () => {};

function renderConv() {
  const wrap = $('#rp-conv');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="card mb-12">
      <h3 class="card-title">Beneficios IPTV+ (todos los Triples)</h3>
      <ul style="padding-left:18px;font-size:.83rem;color:var(--ink-2);display:grid;gap:4px">
        ${IPTV_BENEFITS.map(b => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </div>
    <div class="acc-list">
      ${CONVERGENCIA.map(c => `
        <details class="acc" ${c.open ? 'open' : ''}>
          <summary>
            <span>${esc(c.titulo)}</span>
            <span class="tags">${(c.badges || []).map(([t, cls]) => `<span class="tag ${esc(cls)}">${esc(t)}</span>`).join('')}</span>
          </summary>
          <div class="acc-body">
            <div><b>Móvil:</b> ${esc(c.movil)}</div>
            <div><b>Fijo:</b> ${esc(c.fijo)}</div>
            <div><b>Extra:</b> ${esc(c.extra)}</div>
          </div>
        </details>
      `).join('')}
    </div>
  `;
}

function renderGpon() {
  const wrap = $('#rp-gpon');
  if (!wrap) return;
  const rows = Object.entries(GPON);
  wrap.innerHTML = `
    <div class="card">
      <h3 class="card-title">Tabla de instalación GPON por plazo</h3>
      <div class="tbl-wrap">
        <table class="tbl">
          <thead>
            <tr>
              <th>Servicio</th>
              <th class="num">36m</th>
              <th class="num">24m</th>
              <th class="num">18m</th>
              <th class="num">12m</th>
              <th class="num">6m</th>
              <th class="num">3m</th>
              <th class="num">0m</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(([k, v]) => `
              <tr>
                <td><b>${esc(k)}</b></td>
                <td class="num">${esc(v.p36)}</td>
                <td class="num">${esc(v.p24)}</td>
                <td class="num">${esc(v.p18)}</td>
                <td class="num">${esc(v.p12)}</td>
                <td class="num">${esc(v.p6)}</td>
                <td class="num">${esc(v.p3)}</td>
                <td class="num">${esc(v.p0)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="alert info">Confirmar siempre con supervisor si aplica instalación gratis promocional ($0) vs tabla GPON ($10).</div>
    </div>
  `;
}

function renderGuias() {
  const wrap = $('#rp-guias');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="acc-list">
      ${GUIAS.map((g, i) => `
        <details class="acc" ${i === 0 ? 'open' : ''}>
          <summary><span>${esc(g.t)}</span></summary>
          <div class="acc-body"><div>${g.b}</div></div>
        </details>
      `).join('')}
    </div>
  `;
}

export function renderDepTab() {
  const wrap = $('#rp-dep');
  if (!wrap) return;
  const pend = state.dep.filter(d => d.st === 'Pendiente').length;
  wrap.innerHTML = `
    <div class="card mb-12">
      <div class="card-top">
        <div>
          <h3 class="card-title">Puntos por depurar</h3>
          <p class="muted">${pend} pendiente(s) por confirmar con supervisor</p>
        </div>
      </div>
      <div class="row-acts mt-8">
        <input type="text" id="dep-new-inp" class="inp" placeholder="Agregar nuevo punto por confirmar..." style="flex:1">
        <button type="button" class="btn btn-primary" id="dep-add-btn">Añadir</button>
      </div>
    </div>
    <div class="card">
      ${state.dep.length ? state.dep.map(d => `
        <div class="dep-row" data-dep-id="${esc(d.id)}">
          <div style="flex:1">${esc(d.text)}</div>
          <select class="inp" data-dep-st="${esc(d.id)}">
            <option value="Pendiente" ${d.st === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
            <option value="Resuelto" ${d.st === 'Resuelto' ? 'selected' : ''}>Resuelto</option>
          </select>
        </div>
      `).join('') : '<div class="empty">Sin puntos registrados.</div>'}
    </div>
  `;

  $('#dep-add-btn')?.addEventListener('click', () => {
    const inp = $('#dep-new-inp');
    const txt = (inp?.value || '').trim();
    if (!txt) return;
    state.dep.unshift({ id: uid('dep'), text: txt, st: 'Pendiente' });
    saveDep();
    renderDepTab();
    onDepChangeCb();
    toast('Punto añadido');
  });

  wrap.querySelectorAll('[data-dep-st]').forEach(sel => {
    sel.addEventListener('change', () => {
      const item = state.dep.find(x => x.id === sel.dataset.depSt);
      if (!item) return;
      item.st = sel.value;
      saveDep();
      renderDepTab();
      onDepChangeCb();
    });
  });
}

export function setReglasTab(sub) {
  const valid = ['conv', 'gpon', 'guias', 'dep'];
  const next = valid.includes(sub) ? sub : 'conv';
  state.activeReglasTab = next;
  $$('#r-tabs button').forEach(b => b.classList.toggle('on', b.dataset.rt === next));
  $$('.r-pane').forEach(p => { p.hidden = p.id !== `rp-${next}`; });
  if (next === 'dep') renderDepTab();
}

export function initReglasView({ onDepChange } = {}) {
  if (typeof onDepChange === 'function') onDepChangeCb = onDepChange;
  renderConv();
  renderGpon();
  renderGuias();
  renderDepTab();

  $$('#r-tabs button').forEach(btn => {
    btn.addEventListener('click', () => setReglasTab(btn.dataset.rt));
  });
}
