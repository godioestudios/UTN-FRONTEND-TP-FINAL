import React from "react"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import WhatsappChatPanel from "../../Components/WhatsappChatPanel/WhatsappChatPanel"
import './HomeScreen.css'

function HomeScreen () {
    return (
        <div className="whatsapp-app-container">
            <div className="whatsapp-top-stripe" />
            <div className="whatsapp-shell">
                <div className="div-left">
                    <WhatsappSidebar />
                </div>
                <div className="div-right">
                    <WhatsappChatPanel />
                </div>
            </div>
        </div>
    )
}

export default HomeScreen
