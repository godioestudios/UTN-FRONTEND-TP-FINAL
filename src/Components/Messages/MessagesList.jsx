import { useContext } from "react"
import { ContactContext } from "../../Context/ContactContext"

function MessagesList() {
    const {contact_selected, deleteMessageById} = useContext(ContactContext)
    if(contact_selected.messages.length === 0){
        return (
            <div className="messages-list messages-list--empty">
                <h2>Aun no hay historial de mensajes</h2>
            </div>
        )
    }
    return (
        <div className="messages-list">
            {contact_selected.messages.map((message) => {
                const whoClass = message.sendByMe ? 'message--me' : 'message--them'
                return (
                    <div className={`message ${whoClass}`} key={message.id}>
                        <div className="message__meta">
                            <h3 className="message__sender">{message.sendByMe ? 'Tú' : contact_selected.name}</h3>
                        </div>
                        <div className="message__bubble">
                            <p className="message__text">{message.content}</p>
                        </div>
                        <div className="message__actions">
                            <button className="message__delete" onClick={() => { deleteMessageById(message.id) }}>Eliminar</button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default MessagesList