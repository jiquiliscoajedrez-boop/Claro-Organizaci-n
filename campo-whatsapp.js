/* =====================================================================
 * RedPulso — Plantillas y acciones WhatsApp para Campo (v4.0)
 * ===================================================================== */

import { CONFIG } from './config.js';
import { addClientHistory } from './core-state.js';
import { $, esc, copyText, openWhatsApp, toast } from './core-utils.js';
import { openGenModal, closeModal } from './ui-modal.js';

function getVendor() {
  return (CONFIG.WA_PITCH && CONFIG.WA_PITCH.vendorName) || 'Alejo';
}

export function buildClientTemplates(client) {
  const nombre = (client.nombre || 'cliente').trim();
  const plan = (client.plan || 'el plan de internet y móvil').trim();
  const zona = (client.zona || 'tu zona').trim();
  const vendor = getVendor();

  return [
    {
      id: 'saludo',
      label: 'Saludo inicial',
      text: `Hola ${nombre}, te saluda ${vendor}. Con gusto te comparto la información de ${plan} disponible para ${zona}. ¿Tienes un minuto para revisarlo?`
    },
    {
      id: 'seguimiento',
      label: 'Seguimiento',
      text: `Hola ${nombre}, te escribo para dar seguimiento a la cotización de ${plan}. ¿Te surgió alguna duda o te gustaría que coordinemos la verificación de cobertura?`
    },
    {
      id: 'requisitos',
      label: 'Requisitos',
      text: `Hola ${nombre}, para validar tu solicitud de ${plan} solo necesitamos:\n- DUI vigente (ambos lados)\n- Ubicación exacta o referencia en ${zona}\n- Número de contacto adicional\nQuedo atento.`
    },
    {
      id: 'cierre',
      label: 'Coordinar instalación',
      text: `Hola ${nombre}, gracias por confirmar ${plan}. ¿Qué día y horario te queda mejor para coordinar la instalación en ${zona}?`
    }
  ];
}

export function openClientWaModal(client, { onHistoryChange } = {}) {
  const templates = buildClientTemplates(client);
  const body = `
    <p class="muted">Selecciona una plantilla o personaliza el mensaje para <b>${esc(client.nombre)}</b>.</p>
    <div class="chips-row" id="wa-tpl-chips">
      ${templates.map((t, i) => `
        <button type="button" class="chip ${i === 0 ? 'on' : ''}" data-tpl-id="${esc(t.id)}">${esc(t.label)}</button>
      `).join('')}
    </div>
    <div class="fld">
      <label for="wa-tpl-txt">Mensaje</label>
      <textarea id="wa-tpl-txt" class="inp" rows="5">${esc(templates[0].text)}</textarea>
    </div>
  `;
  const foot = `
    <div class="row-acts">
      <button type="button" class="btn btn-wa" id="wa-send-btn" style="flex:1">Abrir WhatsApp</button>
      <button type="button" class="btn" id="wa-copy-btn">Copiar</button>
    </div>
  `;

  openGenModal(`WhatsApp · ${client.nombre}`, body, foot);

  $('#wa-tpl-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-tpl-id]');
    if (!btn) return;
    const tpl = templates.find(t => t.id === btn.dataset.tplId);
    if (!tpl) return;
    document.querySelectorAll('#wa-tpl-chips .chip').forEach(c => {
      c.classList.toggle('on', c.dataset.tplId === tpl.id);
    });
    const ta = $('#wa-tpl-txt');
    if (ta) ta.value = tpl.text;
  });

  $('#wa-send-btn')?.addEventListener('click', () => {
    const msg = ($('#wa-tpl-txt')?.value || '').trim();
    if (!msg) return toast('Escribe un mensaje primero');
    openWhatsApp(msg, client.tel || '');
    addClientHistory(client.id, 'Mensaje enviado por WhatsApp');
    if (typeof onHistoryChange === 'function') onHistoryChange();
    closeModal('m-gen');
  });

  $('#wa-copy-btn')?.addEventListener('click', () => {
    const msg = ($('#wa-tpl-txt')?.value || '').trim();
    if (!msg) return toast('Escribe un mensaje primero');
    copyText(msg, 'Mensaje copiado');
  });
}
