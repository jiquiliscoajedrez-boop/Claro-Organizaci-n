/* =====================================================================
 * RedPulso — Feedback y reporte de errores (v4.0)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { $, esc, copyText, openWhatsApp, toast } from './core-utils.js';
import { openGenModal, closeModal } from './ui-modal.js';

export function openFeedbackModal() {
  const body = `
    <div class="fld">
      <label for="fb-tipo">Tipo de mensaje</label>
      <select id="fb-tipo" class="inp">
        <option value="Sugerencia">Sugerencia de mejora</option>
        <option value="Error">Reporte de error</option>
        <option value="Precio">Cambio de precio / promo</option>
      </select>
    </div>
    <div class="fld">
      <label for="fb-msg">Detalle</label>
      <textarea id="fb-msg" class="inp" placeholder="Escribe qué mejorar, corregir o actualizar..."></textarea>
    </div>
    <p class="muted">Se enviará sin incluir datos personales de clientes.</p>
  `;
  const foot = `
    <div class="row-acts">
      <button type="button" class="btn btn-wa" id="fb-send-wa" style="flex:1">WhatsApp</button>
      <button type="button" class="btn btn-primary" id="fb-send-mail" style="flex:1">Correo</button>
      <button type="button" class="btn" id="fb-copy">Copiar</button>
    </div>
  `;
  openGenModal(`Feedback · ${esc(CONFIG.APP_NAME)}`, body, foot);

  const buildMsg = () => {
    const tipo = $('#fb-tipo')?.value || 'Sugerencia';
    const msg = ($('#fb-msg')?.value || '').trim();
    if (!msg) {
      toast('Escribe un mensaje primero');
      return '';
    }
    return `[${CONFIG.APP_NAME} ${CONFIG.APP_VERSION}] ${tipo}\n\n${msg}`;
  };

  $('#fb-send-wa')?.addEventListener('click', () => {
    const txt = buildMsg();
    if (!txt) return;
    openWhatsApp(txt, CONFIG.FB_WHATSAPP || '');
    closeModal('m-gen');
  });

  $('#fb-send-mail')?.addEventListener('click', () => {
    const txt = buildMsg();
    if (!txt) return;
    const subj = encodeURIComponent(`${CONFIG.APP_NAME} ${CONFIG.APP_VERSION} — ${$('#fb-tipo')?.value || 'Feedback'}`);
    const b = encodeURIComponent(txt);
    window.location.href = `mailto:${CONFIG.FB_EMAIL}?subject=${subj}&body=${b}`;
    closeModal('m-gen');
  });

  $('#fb-copy')?.addEventListener('click', () => {
    const txt = buildMsg();
    if (!txt) return;
    copyText(txt, 'Feedback copiado');
  });
}
