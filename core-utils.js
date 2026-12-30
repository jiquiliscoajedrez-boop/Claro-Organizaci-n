/* =====================================================================
 * RedPulso — Utilidades generales (v4.0)
 * ===================================================================== */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

let toastTimer = null;
export function toast(msg, ms = 2200) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, ms);
}

export async function copyText(text, okMsg = 'Copiado al portapapeles') {
  const value = String(text ?? '');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      toast(okMsg);
      return true;
    }
  } catch (_) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (ok) {
      toast(okMsg);
      return true;
    }
  } catch (_) {}
  toast('No se pudo copiar automáticamente', 2600);
  return false;
}

export function onlyDigits(v) {
  return String(v ?? '').replace(/\D+/g, '');
}

export function normPhone(raw) {
  const d = onlyDigits(raw);
  if (!d) return '';
  if (d.length === 8) return '503' + d;
  return d;
}

export function formatPhone(raw) {
  const d = onlyDigits(raw);
  if (d.length === 8) return `${d.slice(0, 4)}-${d.slice(4)}`;
  if (d.length === 11 && d.startsWith('503')) return `${d.slice(3, 7)}-${d.slice(7)}`;
  return String(raw ?? '').trim();
}

export function openWhatsApp(text, phone = '') {
  const clean = normPhone(phone);
  const enc = encodeURIComponent(String(text ?? ''));
  const url = clean
    ? `https://wa.me/${clean}?text=${enc}`
    : `https://wa.me/?text=${enc}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function fmtDateShort(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('es-SV', { day: '2-digit', month: 'short' });
}

export function fmtDateTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('es-SV', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function daysSince(iso) {
  if (!iso) return Infinity;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return Infinity;
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}

export function buildReminderIso(rem) {
  const now = new Date();
  const target = new Date(now);
  if (rem && rem.tipo === 'dias') {
    target.setDate(target.getDate() + (rem.days || 1));
  }
  target.setHours(rem?.hour ?? 9, rem?.minute ?? 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target.toISOString();
}

export function downloadText(filename, content, mime = 'application/json;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
