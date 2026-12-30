/* =====================================================================
 * RedPulso — Visor del simulador de firma electrónica (v4.0)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { $, copyText, toast } from './core-utils.js';

function getFirmaUrl() {
  if (CONFIG.FIRMA_SHARE_URL && CONFIG.FIRMA_SHARE_URL.trim()) {
    return CONFIG.FIRMA_SHARE_URL.trim();
  }
  return new URL('./firma.html', window.location.href).href;
}

export function initFirmaOverlay() {
  const closeBtn = $('#btn-firma-close');
  const shareBtn = $('#btn-firma-share');

  closeBtn?.addEventListener('click', closeFirma);

  shareBtn?.addEventListener('click', async () => {
    const url = getFirmaUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Práctica de firma electrónica',
          text: 'Practica tu firma antes de la contratación:',
          url
        });
        return;
      } catch (_) {}
    }
    copyText(url, 'Enlace del simulador copiado');
  });
}

export function openFirma() {
  const ov = $('#firma-ov');
  const frame = $('#firma-frame');
  if (!ov || !frame) {
    toast('No se encontró el visor de firma');
    return;
  }
  if (!frame.getAttribute('src')) {
    frame.setAttribute('src', './firma.html');
  }
  ov.hidden = false;
}

export function closeFirma() {
  const ov = $('#firma-ov');
  if (ov) ov.hidden = true;
}
