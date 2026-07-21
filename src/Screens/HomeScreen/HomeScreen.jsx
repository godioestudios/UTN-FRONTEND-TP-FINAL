import { useContext } from "react"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import { ContactContext } from "../../Context/ContactContext"
import './HomeScreen.css'
import WhatsappChatPanel from "../../Components/WhatsappChatPanel/WhatsappChatPanel"
import MessagesList from "../../Components/Messages/MessagesList"

function HomeScreen (){

    return (
        <div className="whatsapp-shell">
            <div className="div-left">
            <WhatsappSidebar/>
            
        </div>
        <div className="div-right">
            <WhatsappChatPanel/>
        </div>

        </div>
    )
}

export default HomeScreen

