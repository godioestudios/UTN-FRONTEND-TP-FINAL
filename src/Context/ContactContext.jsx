import { createContext, useState } from "react";
import { Outlet, useParams } from "react-router-dom";

const ContactContext = createContext()
const server_contacts = [
    {
        id: 1,
        name: "Sofía Benítez",
        lastMessage: "Nos vemos mañana!",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "Buenas! ¿Al final a qué hora nos juntamos?"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Hola Sofi. Yo calculo que a las 8 ya estoy libre."
            },
            {
                id: 3,
                sendByMe: false,
                content: "Dale, perfecto. Llevo algo para tomar?"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Dale, genial. Nos vemos mañana!"
            }
        ]
    },
    {
        id: 2,
        name: "Mateo Espinoza",
        lastMessage: "Dale, gracias 🙏",
        messages: [
            {
                id: 1,
                sendByMe: true,
                content: "Che, pudiste revisar el código que te mandé?"
            },
            {
                id: 2,
                sendByMe: false,
                content: "Uf, colgué. Bancame que lo miro en 5."
            },
            {
                id: 3,
                sendByMe: true,
                content: "Tranca, no hay apuro, solo fijate el archivo de rutas."
            },
            {
                id: 4,
                sendByMe: false,
                content: "Dale, gracias 🙏"
            }
        ]
    },
    {
        id: 3,
        name: "Elena Rostova",
        lastMessage: "Te mando el archivo",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "Hola, tenías los apuntes de la clase pasada?"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Sí, los escaneé ayer. ¿Querés que te los pase por acá?"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Por favor, me salvarías la vida."
            },
            {
                id: 4,
                sendByMe: false,
                content: "Te mando el archivo"
            }
        ]
    },
    {
        id: 4,
        name: "Lucas Alarcón",
        lastMessage: "Jajaja sí",
        messages: [
            {
                id: 1,
                sendByMe: true,
                content: "No sabés lo que pasó en la oficina hoy."
            },  
            {
                id: 2,
                sendByMe: false,
                content: "¿Qué pasó? Contá"
            },
            {
                id: 3,
                sendByMe: true,
                content: "El jefe mandó el mail de reproche al grupo general por error."
            },
            {
                id: 4,
                sendByMe: false,
                content: "Jajaja sí"
            }
        ]
    }
]

function ContactContextProvider() {
    const [contacts, setContacts] = useState(server_contacts)

    const { contact_id } = useParams()

    let contact_selected = null

    if (contact_id) {
        contact_selected = contacts.find(contact => contact.id === Number(contact_id))
    }

    function deleteMessageById(message_id) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    const message_index = contact.messages.findIndex(message => message.id === Number(message_id))
                    contact.messages.splice(message_index, 1)
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function createMessage(value, sendByMe) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {

                    const new_message = {
                        content: value,
                        sendByMe: sendByMe,
                        id: contact.messages.length + 1
                    }
                    contact.messages.push(new_message)
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function deleteAllMessages() {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    contact.messages = []
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function createContact() {
        const new_contact = {
            id: contacts.length + 1,
            name: "Nuevo contacto",
            lastMessage: "",
            messages: []
        }
        setContacts(
            [...contacts, new_contact]
        )
    }

    function deleteContactById(contact_id) {
        const contacts_modified = contacts.filter(contact => contact.id !== Number(contact_id))
        setContacts(
            contacts_modified
        )
    }

    function updateContactById(contact_id, new_name) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    contact.name = new_name
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function updateMessageById(message_id, new_content) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    const message_index = contact.messages.findIndex(message => message.id === Number(message_id))
                    contact.messages[message_index].content = new_content
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    /* 
    createContact

    deleteContactById
    updateContactById
    updateMessageById
    */



    const provider_values = {
        contacts: contacts,
        contact_selected,
        deleteMessageById,
        createMessage,
        deleteAllMessages
    }
    return (
        <ContactContext.Provider value={provider_values}>
            {/* 
            el outlet hace referencia a las subrutas
            */}
            <Outlet />
        </ContactContext.Provider>
    )
}


export { ContactContext, ContactContextProvider }