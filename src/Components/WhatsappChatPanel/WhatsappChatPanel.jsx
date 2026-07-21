import { useContext } from 'react';
import { ContactContext } from '../../Context/ContactContext'; 
import Messages from '../Messages/Messages';

function WhatsappChatPanel() {
  const { activeContact } = useContext(ContactContext);

  if (!activeContact) {
    return (
      <main className="whatsapp-chat-panel">
        <div className="whatsapp-chat-placeholder">
          <p>Selecciona un chat para comenzar a chatear.</p>
        </div>
      </main>
    );
  }

  return (
  <div className="whatsapp-container">
    <div className="whatsapp-chat-main">
      <h1>{contact_selected.name}</h1>
      <Messages />
    </div>
  </div>

  );
}

export default WhatsappChatPanel;