import React, { useContext } from 'react';
import { ContactContext } from '../../Context/ContactContext'; 
import Messages from '../Messages/Messages';
import './WhatsappChatPanel.css';

function WhatsappChatPanel() {
  const { contact_selected } = useContext(ContactContext);

  if (!contact_selected) {
    return (
      <main className="whatsapp-chat-panel whatsapp-chat-panel--empty">
        <div className="whatsapp-chat-placeholder">
          <div className="whatsapp-hero-icon">
            <svg viewBox="0 0 24 24" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.82.49 3.53 1.35 5L2 22l5.1-1.32C8.5 21.52 10.2 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
              <path d="M8.5 9.5c.5-1 2-1 2.5 0s1.5 2.5 1 3-2 1.5-3 1-1.5-2.5-1.5-3.5"/>
            </svg>
          </div>
          <h1 className="whatsapp-hero-title">WhatsApp Web</h1>
          <p className="whatsapp-hero-desc">
            Envía y recibe mensajes de forma segura. Selecciona un chat para comenzar a conversar.
          </p>
          <div className="whatsapp-hero-security">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
            <span>Cifrado de extremo a extremo</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="whatsapp-chat-panel">
      <Messages />
    </main>
  );
}

export default WhatsappChatPanel;