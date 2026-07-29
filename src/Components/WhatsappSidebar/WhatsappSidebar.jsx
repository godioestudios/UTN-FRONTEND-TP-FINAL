import React, { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ContactContext } from "../../Context/ContactContext";
import './WhatsappSidebar.css';

const WhatsappSidebar = () => {
  const { contacts, isTyping, toggleFavorite, toggleUnread } = useContext(ContactContext);
  const { contact_id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTab, setFilterTab] = useState("all"); // "all" | "unread" | "favorites"

  function handleAddContact() {
    navigate('/contact/new');
  }

  const unreadTotal = contacts ? contacts.reduce((acc, c) => acc + (c.unreadCount > 0 ? 1 : 0), 0) : 0;
  const favoritesTotal = contacts ? contacts.filter(c => c.isFavorite).length : 0;

  const filteredContacts = contacts ? contacts.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (c.lastMessage && c.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (!matchesSearch) return false;
    
    if (filterTab === "unread") {
      return c.unreadCount > 0;
    }
    if (filterTab === "favorites") {
      return c.isFavorite;
    }
    return true;
  }) : [];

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
          <button className="icon-btn" title="Menú de opciones">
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
            placeholder="Buscar un chat"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar contactos"
          />
          {searchTerm && (
            <button className="search-clear-btn" onClick={() => setSearchTerm("")}>✕</button>
          )}
        </div>
      </div>

      {/* Filter Tabs Bar (WhatsApp Web Style) */}
      <div className="whatsapp-sidebar__filters">
        <button
          className={`filter-pill ${filterTab === 'all' ? 'is-active' : ''}`}
          onClick={() => setFilterTab('all')}
        >
          Todos
        </button>
        <button
          className={`filter-pill ${filterTab === 'unread' ? 'is-active' : ''}`}
          onClick={() => setFilterTab('unread')}
        >
          No leídos
          {unreadTotal > 0 && <span className="filter-pill-badge">{unreadTotal}</span>}
        </button>
        <button
          className={`filter-pill ${filterTab === 'favorites' ? 'is-active' : ''}`}
          onClick={() => setFilterTab('favorites')}
        >
          Favoritos
          {favoritesTotal > 0 && <span className="filter-pill-badge filter-pill-badge--star">★ {favoritesTotal}</span>}
        </button>
      </div>

    
      

      {/* Contacts List */}
      <div className="whatsapp-contacts-list">
        {filteredContacts.length === 0 ? (
          <div className="whatsapp-no-contacts">
            {filterTab === 'unread' ? 'No tienes mensajes sin leer' :
             filterTab === 'favorites' ? 'No tienes contactos favoritos' :
             'No se encontraron contactos'}
          </div>
        ) : (
          filteredContacts.map((contact) => {
            const isActive = Number(contact_id) === contact.id;
            const hasMessages = contact.messages && contact.messages.length > 0;
            const lastMsgObj = hasMessages ? contact.messages[contact.messages.length - 1] : null;
            const lastMsg = contact.lastMessage || (lastMsgObj ? lastMsgObj.content : "Sin mensajes");
            const lastTime = lastMsgObj?.timestamp || "12:34";
            const unread = contact.unreadCount || 0;

            return (
              <div
                key={contact.id}
                className={`whatsapp-contact-item-wrapper ${isActive ? 'is-active' : ''}`}
              >
                <Link
                  className="whatsapp-contact-item"
                  to={`/contact/${contact.id}`}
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
                          <span className={`whatsapp-contact-time ${unread > 0 ? 'is-unread-time' : ''}`}>{lastTime}</span>
                        </div>
                        <div className="whatsapp-contact-row">
                          <span className="whatsapp-contact-status">{contact.status || 'En línea'}</span>
                        </div>
                    <div className="whatsapp-contact-row">
                      <p className={`whatsapp-contact-message ${isActive && isTyping ? 'is-typing-text' : ''} ${unread > 0 ? 'is-unread-msg' : ''}`}>
                        {isActive && isTyping ? 'escribiendo...' : lastMsg}
                      </p>
                      <div className="whatsapp-contact-meta">
                        {contact.isFavorite && (
                          <span className="favorite-star-icon" title="Contacto favorito">★</span>
                        )}
                        {unread > 0 && (
                          <span className="unread-badge">{unread}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Quick Item Actions (Star / Mark Read Toggle) */}
                <div className="whatsapp-contact-quick-actions">
                  <button
                    className={`quick-action-btn ${contact.isFavorite ? 'is-fav' : ''}`}
                    onClick={(e) => { e.preventDefault(); toggleFavorite(contact.id); }}
                    title={contact.isFavorite ? "Quitar de favoritos" : "Marcar como favorito"}
                  >
                    ★
                  </button>
                  <button
                    className={`quick-action-btn ${unread > 0 ? 'is-unread' : ''}`}
                    onClick={(e) => { e.preventDefault(); toggleUnread(contact.id); }}
                    title={unread > 0 ? "Marcar como leído" : "Marcar como no leído"}
                  >
                    ●
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default WhatsappSidebar;

