/* =====================================================================
 * RedPulso — Estado persistente (v4.0)
 * Mantiene intactas las claves de localStorage previas para no perder
 * datos de clientes, notas, tema ni depuración.
 * ===================================================================== */

import { CONFIG } from './config.js';
import { DEFAULT_DEP } from './data-listas.js';
import { uid } from './core-utils.js';

const K = CONFIG.STORAGE_KEYS;

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (_) {
    return fallback;
  }
}

function writeJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch (_) {
    return false;
  }
}

export const state = {
  clients: [],
  notes: '',
  dep: [],
  lastBackup: '',
  theme: 'light',
  editingClientId: null,
  activeTab: 'combos',
  activeHogarTab: 'focalizada',
  activeMovilTab: 'dex',
  activeReglasTab: 'conv',
  activeCampoTab: 'rapido'
};

export function loadState() {
  const primary = readJSON(K.CLIENTS, null);
  if (Array.isArray(primary)) {
    state.clients = primary;
  } else {
    const legacy = readJSON(K.CLIENTS_LEGACY, []);
    state.clients = Array.isArray(legacy) ? legacy : [];
    if (state.clients.length) writeJSON(K.CLIENTS, state.clients);
  }

  try {
    state.notes = localStorage.getItem(K.NOTES) || '';
  } catch (_) {
    state.notes = '';
  }

  const dep = readJSON(K.DEP, null);
  state.dep = Array.isArray(dep) && dep.length
    ? dep
    : DEFAULT_DEP.map(item => ({ ...item }));

  try {
    state.lastBackup = localStorage.getItem(K.BACKUP) || '';
  } catch (_) {
    state.lastBackup = '';
  }

  try {
    const savedTheme = localStorage.getItem(K.THEME);
    state.theme = savedTheme === 'dark' ? 'dark' : 'light';
  } catch (_) {
    state.theme = 'light';
  }
}

export function saveClients() {
  return writeJSON(K.CLIENTS, state.clients);
}

export function saveNotes(text) {
  state.notes = String(text ?? '');
  try {
    localStorage.setItem(K.NOTES, state.notes);
    return true;
  } catch (_) {
    return false;
  }
}

export function saveDep() {
  return writeJSON(K.DEP, state.dep);
}

export function setTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  const meta = document.getElementById('meta-theme');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#14171D' : '#DA291C');
  try {
    localStorage.setItem(K.THEME, state.theme);
  } catch (_) {}
}

export function markBackupNow() {
  state.lastBackup = new Date().toISOString();
  try {
    localStorage.setItem(K.BACKUP, state.lastBackup);
  } catch (_) {}
}

export function upsertClient(data) {
  const now = new Date().toISOString();
  if (data.id) {
    const idx = state.clients.findIndex(c => c.id === data.id);
    if (idx !== -1) {
      const prev = state.clients[idx];
      const updated = {
        ...prev,
        ...data,
        updatedAt: now,
        history: Array.isArray(prev.history) ? [...prev.history] : []
      };
      state.clients[idx] = updated;
      saveClients();
      return updated;
    }
  }
  const created = {
    id: data.id || uid('cl'),
    nombre: (data.nombre || '').trim() || 'Prospecto sin nombre',
    tel: (data.tel || '').trim(),
    zona: (data.zona || '').trim(),
    plan: (data.plan || '').trim(),
    estado: data.estado || 'Tibio',
    chips: Array.isArray(data.chips) ? data.chips : [],
    notas: (data.notas || '').trim(),
    dui: (data.dui || '').trim(),
    direccion: (data.direccion || '').trim(),
    extras: Array.isArray(data.extras) ? data.extras : [],
    recordatorio: data.recordatorio || '',
    origen: data.origen || 'campo',
    createdAt: now,
    updatedAt: now,
    history: [
      { at: now, text: data.origen === 'rapido' ? 'Anotado desde Rápido' : 'Prospecto registrado' }
    ]
  };
  state.clients.unshift(created);
  saveClients();
  return created;
}

export function addClientHistory(id, text) {
  const c = state.clients.find(x => x.id === id);
  if (!c) return;
  if (!Array.isArray(c.history)) c.history = [];
  c.history.unshift({ at: new Date().toISOString(), text: String(text || '').trim() });
  c.updatedAt = new Date().toISOString();
  saveClients();
}

export function deleteClient(id) {
  const before = state.clients.length;
  state.clients = state.clients.filter(c => c.id !== id);
  if (state.clients.length !== before) saveClients();
}

export function exportBackupPayload() {
  return {
    app: CONFIG.APP_NAME,
    version: CONFIG.APP_VERSION,
    exportedAt: new Date().toISOString(),
    clients: state.clients,
    notes: state.notes,
    dep: state.dep
  };
}

export function importBackupPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Archivo JSON inválido.');
  }
  if (Array.isArray(payload.clients)) {
    state.clients = payload.clients;
    saveClients();
  }
  if (typeof payload.notes === 'string') {
    saveNotes(payload.notes);
  }
  if (Array.isArray(payload.dep)) {
    state.dep = payload.dep;
    saveDep();
  }
}

export function countPendingDep() {
  return state.dep.filter(d => d.st === 'Pendiente').length;
}
