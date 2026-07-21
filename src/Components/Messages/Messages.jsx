import { useContext, useState } from "react"
//import useMessages from "../../hooks/useMessages"
import MessagesList from "./MessagesList"
import { ContactContext } from "../../Context/ContactContext"
import './Messages.css'

function Messages() {


    const {contact_selected, deleteMessageById, deleteAllMessages, createMessage} = useContext(ContactContext)

    function handleCreateMessage (event) {
        event.preventDefault()
        createMessage(event.target.message.value, true)

        
        event.target.reset()
    }
    return (
        <div className="chat-window">
            <div className="chat-window__controls">
                <button onClick={deleteAllMessages}>Eliminar historial</button>
            </div>
            <h1 className="chat-window__title">Mensajes:</h1>
            <MessagesList  />

            <form className="chat-window__composer" onSubmit={handleCreateMessage}>
                <label htmlFor="message" className="sr-only">Envia un mensaje:</label>
                <textarea id="message" name="message" />
                <button type="submit">Enviar</button>
            </form>

        </div>
    )
}

export default Messages



