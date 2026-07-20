import { useContext } from "react"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import { ContactContext } from "../../Context/ContactContext"
import './HomeScreen.css'
import WhatsappChatPanel from "../../Components/WhatsappChatPanel/WhatsappChatPanel"

function HomeScreen (){

    return (
        <div className="whatsapp-shell">
            <WhatsappSidebar/>
            <WhatsappChatPanel/>
        </div>
    )
}

export default HomeScreen

