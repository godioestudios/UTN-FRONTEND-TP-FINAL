import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar';
import WhatsappChatPanel from '../../Components/WhatsappChatPanel/WhatsappChatPanel';
import { ContactContext } from '../../Context/ContactContext';
import '../HomeScreen/HomeScreen.css';
import './ContactChatScreen.css';

const ContactChatScreen = () => {
    const { contact_selected } = useContext(ContactContext);

    return (
        <div className="whatsapp-app-container">
            <div className="whatsapp-top-stripe" />
            <div className="whatsapp-shell is-chat-active">
                <div className="div-left">
                    <WhatsappSidebar />
                </div>
                <div className="div-right">
                    {!contact_selected ? (
                        <main className="whatsapp-chat-panel whatsapp-chat-panel--empty">
                            <div className="whatsapp-chat-placeholder">
                                <h2>Contacto no encontrado</h2>
                                <p className="whatsapp-chat-placeholder__description">El contacto seleccionado no existe o fue eliminado.</p>
                                <Link to="/home" className="whatsapp-back-link">Volver a inicio</Link>
                            </div>
                        </main>
                    ) : (
                        <WhatsappChatPanel />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactChatScreen;