import React, { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ContactContext } from "../../Context/ContactContext";
import './WhatsappSidebar.css';

const WhatsappSidebar = () => {
  const { contacts, isTyping } = useContext(ContactContext);
  const { contact_id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  function handleAddContact() {
    navigate('/contact/new');
  }

  const filteredContacts = contacts ? contacts.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <aside className="whatsapp-sidebar">
      {/* Sidebar Header */}
      <header className="whatsapp-sidebar__header">
        <Link to="/home" className="whatsapp-user-profile" title="WhatsApp - Inicio">
          <div className="whatsapp-sidebar__avatar">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-7.07 17.07l-1.42 4.26a.5.5 0 0 0 .63.63l4.26-1.42A10 10 0 1 0 12 2zm0 18a7.95 7.95 0 0 1-4.07-1.12l-.29-.17-2.7.9.9-2.7-.17-.29A7.96 7.96 0 1 1 12 20z"/>
            </svg>
          </div>
          <span className="whatsapp-sidebar__title">WhatsApp</span>
        </Link>
        <div className="whatsapp-sidebar__actions">
          <button className="icon-btn" onClick={handleAddContact} title="Nuevo contacto">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2z"/>
            </svg>
          </button>
          <button className="icon-btn" title="Menú">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="whatsapp-sidebar__search-container">
        <div className="whatsapp-sidebar__search-box">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Buscar o empezar un nuevo chat"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar contactos"
          />
        </div>
      </div>

      {/* Action to Add New Contact */}
      <div className="whatsapp-new-chat-bar" onClick={handleAddContact}>
        <div className="whatsapp-new-chat-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <span>Nuevo contacto</span>
      </div>

      {/* Contacts List */}
      <div className="whatsapp-contacts-list">
        {filteredContacts.length === 0 ? (
          <div className="whatsapp-no-contacts">No se encontraron contactos</div>
        ) : (
          filteredContacts.map((contact) => {
            const isActive = Number(contact_id) === contact.id;
            const hasMessages = contact.messages && contact.messages.length > 0;
            const lastMsgObj = hasMessages ? contact.messages[contact.messages.length - 1] : null;
            const lastMsg = contact.lastMessage || (lastMsgObj ? lastMsgObj.content : "Sin mensajes");
            const lastTime = lastMsgObj?.timestamp || "12:34";

            return (
              <Link
                className={`whatsapp-contact-item ${isActive ? 'is-active' : ''}`}
                to={`/contact/${contact.id}`}
                key={contact.id}
              >
                <div className="whatsapp-contact-avatar">
                  {contact.photo ? (
                    <img src={contact.photo} alt={contact.name} />
                  ) : (
                    <span>{contact.name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div className="whatsapp-contact-details">
                  <div className="whatsapp-contact-row">
                    <span className="whatsapp-contact-name">{contact.name}</span>
                    <span className="whatsapp-contact-time">{lastTime}</span>
                  </div>
                  <div className="whatsapp-contact-row">
                    <p className={`whatsapp-contact-message ${isActive && isTyping ? 'is-typing-text' : ''}`}>
                      {isActive && isTyping ? 'escribiendo...' : lastMsg}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default WhatsappSidebar;
