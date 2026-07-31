import React, { useContext, useState } from "react";
import { ContactContext } from "../../Context/ContactContext";

function MessagesList({ searchQuery = "" }) {
    const { contact_selected, deleteMessageById, updateMessageById, toggleStarMessage } = useContext(ContactContext);

    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");

    if (!contact_selected || !contact_selected.messages || contact_selected.messages.length === 0) {
        return (
            <div className="messages-list messages-list--empty">
                <div className="messages-security-banner">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                    </svg>
                    <span>Los mensajes están cifrados de extremo a extremo. Nadie fuera de este chat puede leerlos ni escucharlos.</span>
                </div>
            </div>
        );
    }

    const filteredMessages = contact_selected.messages.filter(msg => {
        if (!searchQuery) return true;
        return msg.content.toLowerCase().includes(searchQuery.toLowerCase());
    });

    function handleStartEdit(msg) {
        setEditingId(msg.id);
        setEditText(msg.content);
    }

    function handleSaveEdit(msgId) {
        if (editText.trim()) {
            updateMessageById(msgId, editText.trim());
        }
        setEditingId(null);
    }

    return (
        <div className="messages-list">
            <div className="messages-security-banner">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                </svg>
                <span>Los mensajes están cifrados de extremo a extremo. Nadie fuera de este chat puede leerlos ni escucharlos.</span>
            </div>

            {filteredMessages.length === 0 ? (
                <div className="messages-no-match">No se encontraron mensajes que coincidan</div>
            ) : (
                filteredMessages.map((message) => {
                    const isMe = message.sendByMe;
                    const whoClass = isMe ? 'message--me' : 'message--them';
                    const isEditing = editingId === message.id;

                    return (
                        <div className={`message ${whoClass}`} key={message.id}>
                            <div className="message__bubble">
                                {!isMe && (
                                    <span className="message__sender">{contact_selected.name}</span>
                                )}

                                {message.image && (
                                    <div className="message__image-wrapper">
                                        <img src={message.image} alt="Adjunto" className="message__image" />
                                    </div>
                                )}

                                {isEditing ? (
                                    <div className="message__edit-box">
                                        <input
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            autoFocus
                                        />
                                        <div className="message__edit-actions">
                                            <button onClick={() => setEditingId(null)}>Cancelar</button>
                                            <button className="primary" onClick={() => handleSaveEdit(message.id)}>Guardar</button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="message__text">{message.content}</p>
                                )}

                                <div className="message__footer">
                                    {message.starred && (
                                        <span className="message__starred-icon" title="Mensaje destacado">★</span>
                                    )}
                                    {message.edited && <span className="message__edited-tag">(editado)</span>}
                                    <span className="message__time">{message.timestamp || "12:35"}</span>
                                    {isMe && (
                                        <span className="message__ticks" title="Entregado">
                                            <svg viewBox="0 0 16 11" width="16" height="11" fill="#53bdeb">
                                                <path d="M11.05 1.2L4.65 7.6 1.95 4.9.55 6.3l4.1 4.1 7.8-7.8-1.4-1.4zM15.45 1.2L9.05 7.6 7.75 6.3l-1.4 1.4 2.7 2.7 7.8-7.8-1.4-1.4z"/>
                                            </svg>
                                        </span>
                                    )}

                                    {!isEditing && (
                                        <div className="message__bubble-actions">
                                            <button className={`message__action-btn ${message.starred ? 'is-starred' : ''}`} onClick={() => toggleStarMessage(message.id)} title={message.starred ? "Quitar destacado" : "Destacar mensaje"}>
                                                ★
                                            </button>
                                            <button className="message__action-btn" onClick={() => handleStartEdit(message)} title="Editar mensaje">
                                                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                                                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                                                </svg>
                                            </button>
                                            <button className="message__action-btn danger" onClick={() => deleteMessageById(message.id)} title="Eliminar mensaje">
                                                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                                                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                                </svg>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default MessagesList;