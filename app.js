/* =====================================================================
 * RedPulso — Orquestador principal (v4.0)
 * Conecta navegación, tema, Service Worker, vistas y Campo.
 * ===================================================================== */

import { CONFIG } from './config.js';
import { $, $$, toast } from './core-utils.js';
import { state, loadState, setTheme, countPendingDep } from './core-state.js';
import { ICONS } from './ui-icons.js';
import { initModals } from './ui-modal.js';
import { openFeedbackModal } from './ui-feedback.js';
import { initFirmaOverlay, openFirma } from './ui-firma.js';

import { initCombosView } from './view-combos.js';
import { initHogarView, setHogarTab } from './view-hogar.js';
import { initMovilView } from './view-movil.js';
import { initReglasView, renderDepTab, setReglasTab } from './view-reglas.js';

import { initRapidoTab } from './campo-rapido.js';
import { initClientesTab, renderClientesTab } from './campo-clientes.js';
import { initFormTab, loadClientIntoForm } from './campo-form.js';
import { initCierreTab, renderCierreTab } from './campo-cierre.js';

const NAV_ITEMS = [
  { id: 'combos', label: 'Combos', icon: ICONS.combos },
  { id: 'hogar', label: 'Hogar', icon: ICONS.hogar },
  { id: 'movil', label: 'Móvil', icon: ICONS.movil },
  { id: 'reglas', label: 'Reglas', icon: ICONS.reglas },
  { id: 'campo', label: 'Campo', icon: ICONS.campo }
];

function renderHeaderAndNav() {
  const title = $('#app-title');
  if (title) title.textContent = CONFIG.APP_NAME;
  const ver = $('#hdr-ver');
  if (ver) ver.textContent = CONFIG.APP_VERSION;
  const zone = $('#hdr-zone');
  if (zone) zone.textContent = CONFIG.CATALOG_UPDATED;

  const qBtn = $('#btn-quick-hdr');
  if (qBtn) {
    qBtn.innerHTML = ICONS.bolt;
    qBtn.addEventListener('click', () => {
      switchMainTab('campo');
      switchCampoTab('rapido');
      $('#rap-nombre')?.focus();
    });
  }

  const themeBtn = $('#btn-theme');
  const syncThemeIcon = () => {
    if (themeBtn) themeBtn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
  };
  syncThemeIcon();
  themeBtn?.addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
    syncThemeIcon();
  });

  const fbBtn = $('#btn-fb');
  if (fbBtn) {
    fbBtn.innerHTML = ICONS.msg;
    fbBtn.addEventListener('click', openFeedbackModal);
  }

  NAV_ITEMS.forEach(item => {
    const btn = $(`#nav-${item.id}`);
    if (!btn) return;
    btn.innerHTML = `${item.icon}<span>${item.label}</span>`;
    btn.addEventListener('click', () => switchMainTab(item.id));
  });
  updateDepBadge();
}

export function updateDepBadge() {
  const btn = $('#nav-reglas');
  if (!btn) return;
  btn.querySelector('.nav-badge')?.remove();
  const pending = countPendingDep();
  if (pending > 0) {
    const badge = document.createElement('span');
    badge.className = 'nav-badge';
    badge.textContent = String(pending);
    badge.title = `${pending} punto(s) por depurar`;
    btn.appendChild(badge);
  }
}

export function switchMainTab(tab) {
  const valid = ['combos', 'hogar', 'movil', 'reglas', 'campo'];
  const next = valid.includes(tab) ? tab : 'combos';
  state.activeTab = next;

  $$('.view').forEach(v => v.classList.toggle('on', v.id === `v-${next}`));
  $$('.bot-nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === next));

  if (next === 'campo') {
    if (state.activeCampoTab === 'clientes') renderClientesTab();
    if (state.activeCampoTab === 'cierre') renderCierreTab();
  }
  if (next === 'reglas' && state.activeReglasTab === 'dep') {
    renderDepTab();
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function switchCampoTab(sub) {
  const valid = ['rapido', 'clientes', 'nuevo', 'cierre', 'notas'];
  const next = valid.includes(sub) ? sub : 'rapido';
  state.activeCampoTab = next;

  $$('#c-tabs button').forEach(b => b.classList.toggle('on', b.dataset.ct === next));
  $$('.c-pane').forEach(p => { p.hidden = p.id !== `cp-${next}`; });

  if (next === 'clientes') renderClientesTab();
  if (next === 'cierre') renderCierreTab();
}

function bindCampoTabs() {
  $$('#c-tabs button').forEach(btn => {
    btn.addEventListener('click', () => switchCampoTab(btn.dataset.ct));
  });
}

function applyDeepLinks() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');
  const sub = params.get('sub');
  const open = params.get('open');

  if (tab) switchMainTab(tab);
  if (tab === 'hogar' && sub) setHogarTab(sub);
  if (tab === 'reglas' && sub) setReglasTab(sub);
  if (tab === 'campo' && sub) switchCampoTab(sub);
  if (open === 'firma') openFirma();
}

function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      const showUpdate = worker => {
        const banner = $('#upd-banner');
        const btn = $('#btn-upd-now');
        if (!banner || !btn) return;
        banner.hidden = false;
        btn.onclick = () => {
          worker.postMessage({ type: 'SKIP_WAITING' });
          toast('Actualizando RedPulso...');
        };
      };

      if (reg.waiting) showUpdate(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            showUpdate(nw);
          }
        });
      });
    }).catch(() => {});

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  });
}

function boot() {
  loadState();
  setTheme(state.theme);
  initModals();
  initFirmaOverlay();
  renderHeaderAndNav();
  bindCampoTabs();

  initCombosView();
  initHogarView();
  initMovilView();
  initReglasView({ onDepChange: updateDepBadge });

  initRapidoTab({
    onSaved: () => {
      renderClientesTab();
    }
  });
  initClientesTab({
    onEdit: client => {
      loadClientIntoForm(client);
      switchCampoTab('nuevo');
    }
  });
  initFormTab({
    onSaved: () => {
      renderClientesTab();
      switchCampoTab('clientes');
    }
  });
  initCierreTab({
    onOpenFirma: openFirma,
    onDataChanged: () => {
      renderClientesTab();
      renderDepTab();
      updateDepBadge();
    }
  });

  applyDeepLinks();
  registerSW();
}

boot();
