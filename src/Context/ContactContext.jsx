import { createContext, useState } from "react";
import { Outlet, useParams } from "react-router-dom";

const ContactContext = createContext();

const server_contacts = [
    {
        id: 1,
        name: "Sofía Benítez",
        photo: "https://i.pravatar.cc/150?u=sofia.benitez",
        lastMessage: "Nos vemos mañana!",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "Buenas! ¿Al final a qué hora nos juntamos?",
                timestamp: "17:40"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Hola Sofi. Yo calculo que a las 8 ya estoy libre.",
                timestamp: "17:42"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Dale, perfecto. Llevo algo para tomar?",
                timestamp: "17:43"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Nos vemos mañana!",
                timestamp: "17:45"
            }
        ]
    },
    {
        id: 2,
        name: "Mateo Espinoza",
        photo: "https://i.pravatar.cc/150?u=mateo.espinoza",
        lastMessage: "Dale, gracias 🙏",
        messages: [
            {
                id: 1,
                sendByMe: true,
                content: "Che, pudiste revisar el código que te mandé?",
                timestamp: "14:10"
            },
            {
                id: 2,
                sendByMe: false,
                content: "Uf, colgué. Bancame que lo miro en 5.",
                timestamp: "14:12"
            },
            {
                id: 3,
                sendByMe: true,
                content: "Tranca, no hay apuro, solo fijate el archivo de rutas.",
                timestamp: "14:15"
            },
            {
                id: 4,
                sendByMe: false,
                content: "Dale, gracias 🙏",
                timestamp: "14:16"
            }
        ]
    },
    {
        id: 3,
        name: "Elena Rostova",
        photo: "https://i.pravatar.cc/150?u=elena.rostova",
        lastMessage: "Te mando el archivo",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "Hola, tenías los apuntes de la clase pasada?",
                timestamp: "10:05"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Sí, los escaneé ayer. ¿Querés que te los pase por acá?",
                timestamp: "10:08"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Por favor, me salvarías la vida.",
                timestamp: "10:10"
            },
            {
                id: 4,
                sendByMe: false,
                content: "Te mando el archivo",
                timestamp: "10:12"
            }
        ]
    },
    {
        id: 4,
        name: "Lucas Alarcón",
        photo: "https://i.pravatar.cc/150?u=lucas.alarcon",
        lastMessage: "Jajaja sí",
        messages: [
            {
                id: 1,
                sendByMe: true,
                content: "No sabés lo que pasó en la oficina hoy.",
                timestamp: "09:30"
            },  
            {
                id: 2,
                sendByMe: false,
                content: "¿Qué pasó? Contá",
                timestamp: "09:32"
            },
            {
                id: 3,
                sendByMe: true,
                content: "El jefe mandó el mail de reproche al grupo general por error.",
                timestamp: "09:35"
            },
            {
                id: 4,
                sendByMe: false,
                content: "Jajaja sí",
                timestamp: "09:36"
            }
        ]
    }
];

const autoReplyTemplates = [
    "¡Genial! Muchas gracias por el mensaje 👍",
    "¡Dale, impecable! Nos mantenemos en contacto.",
    "¡Excelente! En un ratito lo reviso y te aviso.",
    "Totalmente de acuerdo contigo 😄",
    "¡Buenísimo, coordinamos así entonces!",
    "Recibido, gracias por avisar 🙌"
];

function ContactContextProvider() {
    const [contacts, setContacts] = useState(server_contacts);
    const [isTyping, setIsTyping] = useState(false);
    const { contact_id } = useParams();

    let contact_selected = null;
    if (contact_id) {
        contact_selected = contacts.find(contact => contact.id === Number(contact_id));
    }

    function getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function deleteMessageById(message_id) {
        if (!contact_id) return;
        const currentId = Number(contact_id);
        const contacts_modified = contacts.map((contact) => {
            if (contact.id === currentId) {
                const updatedMessages = contact.messages.filter(m => m.id !== Number(message_id));
                const lastMsg = updatedMessages.length > 0 ? updatedMessages[updatedMessages.length - 1].content : "";
                return { ...contact, messages: updatedMessages, lastMessage: lastMsg };
            }
            return contact;
        });
        setContacts(contacts_modified);
    }

    function createMessage(value, sendByMe = true, imageUrl = null) {
        if (!contact_id) return;
        const currentId = Number(contact_id);
        const time = getCurrentTime();

        const contacts_modified = contacts.map((contact) => {
            if (contact.id === currentId) {
                const nextId = contact.messages.length > 0 ? Math.max(...contact.messages.map(m => m.id)) + 1 : 1;
                const new_message = {
                    id: nextId,
                    sendByMe: sendByMe,
                    content: value,
                    image: imageUrl,
                    timestamp: time,
                    edited: false
                };
                const updatedMessages = [...contact.messages, new_message];
                return {
                    ...contact,
                    messages: updatedMessages,
                    lastMessage: imageUrl ? "📷 Imagen" : value
                };
            }
            return contact;
        });

        setContacts(contacts_modified);

        // Simulated Auto-Reply if message was sent by current user
        if (sendByMe) {
            setIsTyping(true);
            setTimeout(() => {
                const replyText = autoReplyTemplates[Math.floor(Math.random() * autoReplyTemplates.length)];
                const replyTime = getCurrentTime();

                setContacts(prevContacts => prevContacts.map(contact => {
                    if (contact.id === currentId) {
                        const nextId = contact.messages.length > 0 ? Math.max(...contact.messages.map(m => m.id)) + 1 : 1;
                        const replyMessage = {
                            id: nextId,
                            sendByMe: false,
                            content: replyText,
                            image: null,
                            timestamp: replyTime,
                            edited: false
                        };
                        return {
                            ...contact,
                            messages: [...contact.messages, replyMessage],
                            lastMessage: replyText
                        };
                    }
                    return contact;
                }));
                setIsTyping(false);
            }, 1500);
        }
    }

    function deleteAllMessages() {
        if (!contact_id) return;
        const currentId = Number(contact_id);
        const contacts_modified = contacts.map((contact) => {
            if (contact.id === currentId) {
                return { ...contact, messages: [], lastMessage: "" };
            }
            return contact;
        });
        setContacts(contacts_modified);
    }

    function createContact({ name = "Nuevo contacto", photo } = {}) {
        const nextId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1;
        const new_contact = {
            id: nextId,
            name: name,
            photo: photo || `https://i.pravatar.cc/150?u=contact_${nextId}`,
            lastMessage: "",
            messages: []
        };
        setContacts([...contacts, new_contact]);
        return new_contact.id;
    }

    function deleteContactById(target_id) {
        const idToDelete = Number(target_id || contact_id);
        const contacts_modified = contacts.filter(contact => contact.id !== idToDelete);
        setContacts(contacts_modified);
    }

    function updateContactById(target_id, new_name) {
        const idToUpdate = Number(target_id || contact_id);
        const contacts_modified = contacts.map((contact) => {
            if (contact.id === idToUpdate) {
                return { ...contact, name: new_name };
            }
            return contact;
        });
        setContacts(contacts_modified);
    }

    function updateMessageById(message_id, new_content) {
        if (!contact_id) return;
        const currentId = Number(contact_id);
        const contacts_modified = contacts.map((contact) => {
            if (contact.id === currentId) {
                const updatedMessages = contact.messages.map(msg => {
                    if (msg.id === Number(message_id)) {
                        return { ...msg, content: new_content, edited: true };
                    }
                    return msg;
                });
                const lastMsg = updatedMessages[updatedMessages.length - 1]?.content || "";
                return { ...contact, messages: updatedMessages, lastMessage: lastMsg };
            }
            return contact;
        });
        setContacts(contacts_modified);
    }

    const provider_values = {
        contacts,
        contact_selected,
        isTyping,
        deleteMessageById,
        createMessage,
        deleteAllMessages,
        createContact,
        deleteContactById,
        updateContactById,
        updateMessageById
    };

    return (
        <ContactContext.Provider value={provider_values}>
            <Outlet />
        </ContactContext.Provider>
    );
}

export { ContactContext, ContactContextProvider };