import { createContext, useState, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

const ContactContext = createContext();

const server_contacts = [
    {
        id: 1,
        name: "Sofía Benítez",
        phone: "+54 11 5555-0101",
        whatsapp: "+54 11 5555-0101",
        status: "En línea",
        photo: "https://i.pravatar.cc/150?u=sofia.benitez",
        unreadCount: 0,
        isFavorite: true,
        lastMessage: "¡Excelente! Nos vemos mañana a las 8.",
        messages: [
            { id: 1, sendByMe: false, content: "¡Hola Fede! ¿Cómo estás?", timestamp: "17:30" },
            { id: 2, sendByMe: true, content: "¡Buenas Sofi! Todo bien por suerte, ¿vos?", timestamp: "17:32" },
            { id: 3, sendByMe: false, content: "Todo tranquilo. Quería preguntarte si al final nos juntamos a estudiar.", timestamp: "17:35" },
            { id: 4, sendByMe: true, content: "Sí, de una. ¿Tenés los ejercicios del TP de React?", timestamp: "17:38" },
            { id: 5, sendByMe: false, content: "Sí, estuve avanzando bastante con los Context y los Reducers.", timestamp: "17:40" },
            { id: 6, sendByMe: true, content: "Buenísimo. Yo calculo que a las 8 ya estoy libre.", timestamp: "17:42" },
            { id: 7, sendByMe: false, content: "Dale, perfecto. ¿Llevo algo para tomar?", timestamp: "17:43" },
            { id: 8, sendByMe: true, content: "Traete unas facturas o unos mates si querés 😄", timestamp: "17:44" },
            { id: 9, sendByMe: false, content: "Jaja dale, paso por la panadería antes.", timestamp: "17:45" },
            { id: 10, sendByMe: true, content: "¡Excelente! Nos vemos mañana a las 8.", timestamp: "17:46" }
        ]
    },
    {
        id: 2,
        name: "Mateo Espinoza",
        phone: "+54 11 5555-0202",
        whatsapp: "+54 11 5555-0202",
        status: "Ocupado",
        photo: "https://i.pravatar.cc/150?u=mateo.espinoza",
        unreadCount: 2,
        isFavorite: true,
        lastMessage: "Avisame apenas entres a Discord así lo probamos juntos 👍",
        messages: [
            { id: 1, sendByMe: true, content: "Che Mateo, ¿pudiste revisar el bug de las rutas?", timestamp: "14:10" },
            { id: 2, sendByMe: false, content: "Uf, colgué mal. Bancame que prendo la compu y lo miro.", timestamp: "14:12" },
            { id: 3, sendByMe: true, content: "Tranca, no hay apuro. Fijate más que nada en el ContactContext.", timestamp: "14:15" },
            { id: 4, sendByMe: false, content: "Ahí lo abrí. Me parece que faltaba envolver la app en el Provider.", timestamp: "14:20" },
            { id: 5, sendByMe: true, content: "Ahhh tenés razón, qué distraído. ¿Ahí compiló bien?", timestamp: "14:22" },
            { id: 6, sendByMe: false, content: "Sí perfecto, levantó en el puerto 5173 sin ningún warning.", timestamp: "14:25" },
            { id: 7, sendByMe: true, content: "¡Golazo! Gracias bro.", timestamp: "14:26" },
            { id: 8, sendByMe: false, content: "Dale, de nada 🙏. Che, ¿después hacemos un toque de gaming?", timestamp: "14:30" },
            { id: 9, sendByMe: false, content: "Avisame apenas entres a Discord así lo probamos juntos 👍", timestamp: "14:31" }
        ]
    },
    {
        id: 3,
        name: "Elena Rostova",
        phone: "+54 11 5555-0303",
        whatsapp: "+54 11 5555-0303",
        status: "Ausente",
        photo: "https://i.pravatar.cc/150?u=elena.rostova",
        unreadCount: 0,
        isFavorite: false,
        lastMessage: "Cualquier duda decime y lo repasamos por llamada.",
        messages: [
            { id: 1, sendByMe: false, content: "Hola Fede, ¿tenías los apuntes de la clase de CSS GRID?", timestamp: "10:05" },
            { id: 2, sendByMe: true, content: "Sí, los escaneé ayer. ¿Querés que te los pase por acá?", timestamp: "10:08" },
            { id: 3, sendByMe: false, content: "Por favor, me salvarías la vida para el examen.", timestamp: "10:10" },
            { id: 4, sendByMe: true, content: "Ahí te adjunto una imagen del resumen.", timestamp: "10:11" },
            { id: 5, sendByMe: true, content: "📷 Apuntes CSS Grid", image: "https://picsum.photos/seed/cssnotes/400/250", timestamp: "10:12" },
            { id: 6, sendByMe: false, content: "¡Qué impecables que están! Muchísimas gracias.", timestamp: "10:15" },
            { id: 7, sendByMe: true, content: "De nada Elena. Prestale atención a grid-template-areas que suele entrar.", timestamp: "10:18" },
            { id: 8, sendByMe: false, content: "Anotado 📝. Mañana me pongo a practicar temprano.", timestamp: "10:20" },
            { id: 9, sendByMe: false, content: "Cualquier duda decime y lo repasamos por llamada.", timestamp: "10:22" }
        ]
    },
    {
        id: 4,
        name: "Lucas Alarcón",
        phone: "+54 11 5555-0404",
        whatsapp: "+54 11 5555-0404",
        status: "En línea",
        photo: "https://i.pravatar.cc/150?u=lucas.alarcon",
        unreadCount: 1,
        isFavorite: false,
        lastMessage: "No lo puedo creer 🤣 tenés que contarme todo",
        messages: [
            { id: 1, sendByMe: true, content: "No sabés lo que pasó en la reunión de hoy.", timestamp: "09:30" },
            { id: 2, sendByMe: false, content: "¿Qué pasó? Contá dale jaja", timestamp: "09:32" },
            { id: 3, sendByMe: true, content: "El PM compartió pantalla y se le vio la solapa con los memes del proyecto.", timestamp: "09:35" },
            { id: 4, sendByMe: false, content: "JAJAJAJA ¡no te puedo creer!", timestamp: "09:36" },
            { id: 5, sendByMe: false, content: "¿Y qué dijo? ¿Se dio cuenta?", timestamp: "09:37" },
            { id: 6, sendByMe: true, content: "Se puso rojo como un tomate y cerró Zoom sin querer 😂", timestamp: "09:40" },
            { id: 7, sendByMe: false, content: "Naaaa epiquísimo. Hoy se habla de esto en el almuerzo seguro.", timestamp: "09:42" },
            { id: 8, sendByMe: false, content: "No lo puedo creer 🤣 tenés que contarme todo", timestamp: "09:45" }
        ]
    },
    {
        id: 5,
        name: "Camila Fernández",
        phone: "+54 11 5555-0505",
        whatsapp: "+54 11 5555-0505",
        status: "Disponible",
        photo: "https://i.pravatar.cc/150?u=camila.fernandez",
        unreadCount: 3,
        isFavorite: true,
        lastMessage: "Te mandé los mockups en Figma para que los revises 😉",
        messages: [
            { id: 1, sendByMe: false, content: "Hola Fede! ¿Cómo viene la maqueta del trabajo final?", timestamp: "11:15" },
            { id: 2, sendByMe: true, content: "Hola Cami! Bastante avanzada, armé los componentes principales en React.", timestamp: "11:18" },
            { id: 3, sendByMe: false, content: "¡Qué bueno! Yo estuve perfeccionando los colores y las fuentes.", timestamp: "11:20" },
            { id: 4, sendByMe: false, content: "Usamos el verde institucional de WhatsApp Web (#00a884) con modo claro y oscuro.", timestamp: "11:22" },
            { id: 5, sendByMe: true, content: "Me encanta esa paleta. Queda super moderna y limpia.", timestamp: "11:25" },
            { id: 6, sendByMe: false, content: "Acá tenés una vista previa del diseño que armé:", timestamp: "11:28" },
            { id: 7, sendByMe: false, content: "📷 Mockup Figma UI", image: "https://picsum.photos/seed/whatsappui/400/250", timestamp: "11:29" },
            { id: 8, sendByMe: true, content: "¡Uff quedó increíble Cami! Te pasaste 🔥", timestamp: "11:32" },
            { id: 9, sendByMe: false, content: "¡Gracias! Te mandé los mockups en Figma para que los revises 😉", timestamp: "11:35" }
        ]
    },
    {
        id: 6,
        name: "Joaquín Ramírez",
        phone: "+54 11 5555-0606",
        whatsapp: "+54 11 5555-0606",
        status: "En línea",
        photo: "https://i.pravatar.cc/150?u=joaquin.ramirez",
        unreadCount: 0,
        isFavorite: false,
        lastMessage: "Perfecto, mañana a las 15 horas estoy por allá.",
        messages: [
            { id: 1, sendByMe: true, content: "Joaco, ¿tenés por casualidad el adaptador HDMI que te presté?", timestamp: "16:00" },
            { id: 2, sendByMe: false, content: "¡Buenas! Sí, lo tengo en la mochila justamente.", timestamp: "16:05" },
            { id: 3, sendByMe: true, content: "¿Mañana te das una vuelta por la facultad?", timestamp: "16:08" },
            { id: 4, sendByMe: false, content: "Sí, tengo clase de Laboratorio a las 14:00.", timestamp: "16:10" },
            { id: 5, sendByMe: true, content: "Joya, yo salgo del lab a las 15. Nos cruzamos en el patio central.", timestamp: "16:12" },
            { id: 6, sendByMe: false, content: "Dale buenísimo. ¿Querés que te lleve también el libro de Sistemas Operativos?", timestamp: "16:15" },
            { id: 7, sendByMe: true, content: "Uf si podés me re sirve para preparar el parcial.", timestamp: "16:18" },
            { id: 8, sendByMe: false, content: "Perfecto, mañana a las 15 horas estoy por allá.", timestamp: "16:20" }
        ]
    },
    {
        id: 7,
        name: "Valentina Rossi",
        phone: "+54 11 5555-0707",
        whatsapp: "+54 11 5555-0707",
        status: "Ocupado",
        photo: "https://i.pravatar.cc/150?u=valentina.rossi",
        unreadCount: 0,
        isFavorite: false,
        lastMessage: "Dale, mirate los primeros dos capítulos y decime qué te pareció 🍿",
        messages: [
            { id: 1, sendByMe: false, content: "¡Fede! ¿Viste el final de temporada de la serie que me recomendaste?", timestamp: "20:10" },
            { id: 2, sendByMe: true, content: "¡Hola Vale! Síii, me dejó re manija el plot twist final 🤯", timestamp: "20:15" },
            { id: 3, sendByMe: false, content: "¡Mal! No me esperaba para nada lo del protagonista.", timestamp: "20:18" },
            { id: 4, sendByMe: true, content: "Ahora sale otra serie parecida en Netflix la semana que viene.", timestamp: "20:20" },
            { id: 5, sendByMe: false, content: "Pásame el título así la agrego a mi lista.", timestamp: "20:22" },
            { id: 6, sendByMe: true, content: "Se llama 'Cyber Mind', es un thriller de tecnología e IA.", timestamp: "20:25" },
            { id: 7, sendByMe: false, content: "Suena re interesante. Hoy a la noche la empiezo.", timestamp: "20:28" },
            { id: 8, sendByMe: false, content: "Dale, mirate los primeros dos capítulos y decime qué te pareció 🍿", timestamp: "20:30" }
        ]
    },
    {
        id: 8,
        name: "Gabriel Mendonça",
        phone: "+54 11 5555-0808",
        whatsapp: "+54 11 5555-0808",
        status: "Ausente",
        photo: "https://i.pravatar.cc/150?u=gabriel.mendonca",
        unreadCount: 0,
        isFavorite: false,
        lastMessage: "Revisalo cuando puedas y decime si le damos luz verde.",
        messages: [
            { id: 1, sendByMe: false, content: "Estimado Fede, ¿cómo estás?", timestamp: "08:45" },
            { id: 2, sendByMe: false, content: "Te escribo para enviarte el desglose de tareas del nuevo sprint.", timestamp: "08:46" },
            { id: 3, sendByMe: true, content: "Hola Gabi, buen día. Dale, mandamelo que lo reviso.", timestamp: "08:50" },
            { id: 4, sendByMe: false, content: "Incluimos las mejoras de accesibilidad, botones interactivos y filtros de contactos.", timestamp: "08:52" },
            { id: 5, sendByMe: true, content: "Excelente. La interfaz va quedando muy similar al cliente oficial de WhatsApp Web.", timestamp: "08:55" },
            { id: 6, sendByMe: false, content: "Totalmente. El feedback del equipo cliente fue muy positivo.", timestamp: "08:58" },
            { id: 7, sendByMe: false, content: "Revisalo cuando puedas y decime si le damos luz verde.", timestamp: "09:00" }
        ]
    },
    {
        id: 9,
        name: "Martina Silva",
        phone: "+54 11 5555-0909",
        whatsapp: "+54 11 5555-0909",
        status: "Disponible",
        photo: "https://i.pravatar.cc/150?u=martina.silva",
        unreadCount: 2,
        isFavorite: true,
        lastMessage: "¡Contá conmigo para la pizza party! 🍕🎉",
        messages: [
            { id: 1, sendByMe: false, content: "¡Fede feliz cumple retrasado! 🎂🥳", timestamp: "18:00" },
            { id: 2, sendByMe: true, content: "¡Hola Marti! Muchísimas gracias, ¿cómo andás?", timestamp: "18:05" },
            { id: 3, sendByMe: false, content: "Bien todo tranqui. ¿Vas a hacer alguna juntada el finde?", timestamp: "18:08" },
            { id: 4, sendByMe: true, content: "Sí, el sábado a la noche hacemos unas pizzas caseras en casa.", timestamp: "18:10" },
            { id: 5, sendByMe: false, content: "¡Qué planazo! ¿A qué hora nos caemos?", timestamp: "18:12" },
            { id: 6, sendByMe: true, content: "A partir de las 21:00 ya están todos invitados.", timestamp: "18:15" },
            { id: 7, sendByMe: false, content: "Joya, yo me encargo del postre. Hago un tiramisú casero 😋", timestamp: "18:18" },
            { id: 8, sendByMe: false, content: "¡Contá conmigo para la pizza party! 🍕🎉", timestamp: "18:20" }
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

    // Automatically mark active contact as read
    useEffect(() => {
        if (contact_id) {
            const currentId = Number(contact_id);
            setContacts(prevContacts => prevContacts.map(c => {
                if (c.id === currentId && c.unreadCount > 0) {
                    return { ...c, unreadCount: 0 };
                }
                return c;
            }));
        }
    }, [contact_id]);

    function getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function toggleFavorite(target_id) {
        const idToToggle = Number(target_id || contact_id);
        setContacts(prevContacts => prevContacts.map(contact => {
            if (contact.id === idToToggle) {
                return { ...contact, isFavorite: !contact.isFavorite };
            }
            return contact;
        }));
    }

    function toggleUnread(target_id) {
        const idToToggle = Number(target_id || contact_id);
        setContacts(prevContacts => prevContacts.map(contact => {
            if (contact.id === idToToggle) {
                const newUnread = contact.unreadCount > 0 ? 0 : 1;
                return { ...contact, unreadCount: newUnread };
            }
            return contact;
        }));
    }

    function markAsRead(target_id) {
        const idToUpdate = Number(target_id || contact_id);
        setContacts(prevContacts => prevContacts.map(contact => {
            if (contact.id === idToUpdate) {
                return { ...contact, unreadCount: 0 };
            }
            return contact;
        }));
    }

    function markAsUnread(target_id) {
        const idToUpdate = Number(target_id || contact_id);
        setContacts(prevContacts => prevContacts.map(contact => {
            if (contact.id === idToUpdate) {
                return { ...contact, unreadCount: contact.unreadCount > 0 ? contact.unreadCount : 1 };
            }
            return contact;
        }));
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
                    lastMessage: imageUrl ? "📷 Imagen" : value,
                    unreadCount: 0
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

    function createContact({ name = "Nuevo contacto", phone = "", whatsapp = "", status = "En línea", photo } = {}) {
        const nextId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1;
        const new_contact = {
            id: nextId,
            name: name,
            phone: phone,
            whatsapp: whatsapp,
            status: status,
            photo: photo || `https://i.pravatar.cc/150?u=contact_${nextId}`,
            lastMessage: "",
            messages: [],
            unreadCount: 0,
            isFavorite: false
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
        toggleFavorite,
        toggleUnread,
        markAsRead,
        markAsUnread,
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