import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar'
import Messages from '../../Components/Messages/Messages'
import { ContactContext } from '../../Context/ContactContext'

// Reuse the layout and panel styles so the chat appears to the right of the sidebar
import '../HomeScreen/HomeScreen.css'
import '../../Components/WhatsappChatPanel/WhatsappChatPanel.css'

const ContactChatScreen = () => {
    const {contact_selected} = useContext(ContactContext)
    if (!contact_selected) {
        return (
            <div className="whatsapp-shell">
                <WhatsappSidebar />
                <main className="whatsapp-chat-panel">
                    <div className="whatsapp-chat-placeholder">
                        <h2>Contacto no encontrado</h2>
                        <Link to="/">Volver a inicio</Link>
                    </div>
                </main>
            </div>
        )
    }
    return (
        <div className="whatsapp-shell">
            <WhatsappSidebar />
            <main className="whatsapp-chat-panel">
                <div className="chat-content">
                    <h1 className="whatsapp-chat-main__title">{contact_selected.name}</h1>
                    <Messages/>
                </div>
            </main>
        </div>
    )
}

export default ContactChatScreen