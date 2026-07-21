import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ContactContext } from "../../Context/ContactContext";
import './WhatsappSidebar.css'

const WhatsappSidebar = () => {
  const { contacts } = useContext(ContactContext);
  const navigate = useNavigate();

  function handleAddContact(){
    // navigate to the dedicated AddContact screen
    navigate('/contact/new');
  }

  return (
    <aside className="whatsapp-sidebar">
      <header className="whatsapp-sidebar__header">
        <div className="whatsapp-brand">
          <span className="whatsapp-brand__badge" />
          <Link className="whats_home" to="/Home"><h1>WhatsApp</h1></Link>
        </div>
      </header>

      <div className="whatsapp-sidebar__search">
        <input
          type="text"
          placeholder="Buscar o comenzar un chat"
          aria-label="Buscar contactos"
        />
      </div>

      <div className="whatsapp-contacts">
        {contacts.map((contact) => (
          <Link className="contac_rend"
            to={`/contact/${contact.id}`}
            key={contact.id}
          >
            <article className="whatsapp-contact-card">
              <div className="whatsapp-contact-card__avatar">
                {contact.photo ? (
                  <img src={contact.photo} alt={contact.name} />
                ) : (
                  contact.name.charAt(0)
                )}
              </div>
              <div className="whatsapp-contact-card__info">
                <strong>{contact.name}</strong>
                <span>{contact.lastMessage}</span>
              </div>
            </article>
          </Link>
        ))}
      </div>

      <button onClick={handleAddContact} type="button" className="whatsapp-add-button">
        Agregar contacto
      </button>
    </aside>
  );
};

export default WhatsappSidebar;
