import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import MessagesList from "./MessagesList";
import { ContactContext } from "../../Context/ContactContext";
import './Messages.css';

const EMOJI_LIST = ["😊", "😂", "👍", "❤️", "🙏", "🔥", "🎉", "🚀", "😍", "😎", "👏", "🥳", "💡", "💯", "🙈", "💬", "✨", "🙌", "🤩", "🤝"];

function Messages() {
    const {
        contact_selected,
        createMessage,
        deleteAllMessages,
        deleteContactById,
        updateContactById,
        toggleFavorite,
        toggleUnread,
        isTyping,
        toggleMute,
        setDisappearingMessages,
        toggleStarMessage
    } = useContext(ContactContext);

    const navigate = useNavigate();

    const [messageText, setMessageText] = useState("");
    const [showMenu, setShowMenu] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [chatSearchQuery, setChatSearchQuery] = useState("");
    const [imageUrlInput, setImageUrlInput] = useState("");
    const [isEditingContact, setIsEditingContact] = useState(false);
    const [newContactName, setNewContactName] = useState("");
    const [showContactInfo, setShowContactInfo] = useState(false);

    // Call and Contact Info modals state
    const [activeCall, setActiveCall] = useState(null); // 'video' | 'audio' | null
    const [isMicMuted, setIsMicMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [callTimer, setCallTimer] = useState(0);
    const [showStarredMessagesModal, setShowStarredMessagesModal] = useState(false);
    const [showDisappearingModal, setShowDisappearingModal] = useState(false);

    useEffect(() => {
        let interval = null;
        if (activeCall) {
            setCallTimer(0);
            interval = setInterval(() => {
                setCallTimer(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [activeCall]);

    if (!contact_selected) return null;

    function handleStartCall(type) {
        setIsMicMuted(false);
        setIsVideoOff(false);
        setActiveCall(type);
    }

    function handleCreateMessage(event) {
        event.preventDefault();
        if (!messageText.trim()) return;
        createMessage(messageText.trim(), true);
        setMessageText("");
        setShowEmojiPicker(false);
        setShowAttachmentMenu(false);
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleCreateMessage(e);
        }
    }

    function handleAddEmoji(emoji) {
        setMessageText(prev => prev + emoji);
    }

    function handleSendImage(e) {
        e.preventDefault();
        const url = imageUrlInput.trim() || "https://picsum.photos/400/300";
        createMessage("📷 Imagen", true, url);
        setImageUrlInput("");
        setShowAttachmentMenu(false);
    }

    function handleOpenEditContact() {
        setNewContactName(contact_selected.name);
        setIsEditingContact(true);
        setShowMenu(false);
    }

    function handleSaveContactName(e) {
        e.preventDefault();
        if (newContactName.trim()) {
            updateContactById(contact_selected.id, newContactName.trim());
        }
        setIsEditingContact(false);
    }

    function handleDeleteContact() {
        if (window.confirm(`¿Estás seguro de eliminar a ${contact_selected.name}?`)) {
            deleteContactById(contact_selected.id);
            setShowMenu(false);
            navigate('/home');
        }
    }

    return (
        <div className="chat-window">
            {/* Header of Active Chat */}
            <header className="chat-window__header">
                <div className="chat-window__user-info">
                    <Link to="/home" className="chat-window__back-btn" title="Volver a chats">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                        </svg>
                    </Link>
                    <div className="chat-window__avatar" onClick={() => setShowContactInfo(true)}>
                        {contact_selected.photo ? (
                            <img src={contact_selected.photo} alt={contact_selected.name} />
                        ) : (
                            <span>{contact_selected.name.charAt(0).toUpperCase()}</span>
                        )}
                    </div>
                    <div className="chat-window__details" onClick={() => setShowContactInfo(true)} style={{ cursor: 'pointer' }}>
                        <div className="chat-window__name-row">
                            <h2 className="chat-window__name">{contact_selected.name}</h2>
                            {contact_selected.isFavorite && (
                                <span className="header-favorite-star" title="Contacto favorito">★</span>
                            )}
                            {contact_selected.isMuted && (
                                <span className="header-mute-icon" title="Notificaciones silenciadas">🔕</span>
                            )}
                        </div>


                        <span className={`chat-window__status ${isTyping ? 'is-typing' : ''}`}>
                            {isTyping ? 'escribiendo...' : (contact_selected.status || 'En línea')}
                        </span>
                    </div>
                </div>

                <div className="chat-window__actions">
                    {/* Botón Videollamada */}
                    <button
                        className="icon-btn"
                        onClick={() => handleStartCall('video')}
                        title="Videollamada"
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                        </svg>
                    </button>

                    {/* Botón Llamada de voz */}
                    <button
                        className="icon-btn"
                        onClick={() => handleStartCall('audio')}
                        title="Llamada de voz"
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
                        </svg>
                    </button>

                    <button
                        className={`icon-btn ${contact_selected.isFavorite ? 'is-favorite-active' : ''}`}
                        onClick={() => toggleFavorite(contact_selected.id)}
                        title={contact_selected.isFavorite ? "Quitar de favoritos" : "Marcar como favorito"}
                    >
                        <span className="favorite-star-icon">
                            {contact_selected.isFavorite ? '★' : '☆'}
                        </span>
                    </button>

                    <button
                        className={`icon-btn ${showSearch ? 'is-active' : ''}`}
                        onClick={() => setShowSearch(!showSearch)}
                        title="Buscar en el chat"
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M21 21l-4.35-4.35" />
                        </svg>
                    </button>

                    <div className="chat-window__menu-wrapper">
                        <button className="icon-btn" onClick={() => setShowMenu(!showMenu)} title="Opciones">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                <path d="M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                            </svg>
                        </button>
                        {showMenu && (
                            <div className="chat-window__dropdown">
                                <button onClick={() => { setShowContactInfo(true); setShowMenu(false); }}>
                                    ℹ️ Info. del contacto
                                </button>
                                <button onClick={() => { toggleFavorite(contact_selected.id); setShowMenu(false); }}>
                                    {contact_selected.isFavorite ? '⭐ Quitar de favoritos' : '⭐ Marcar como favorito'}
                                </button>
                                <button onClick={() => { toggleUnread(contact_selected.id); setShowMenu(false); }}>
                                    📩 Marcar como no leído
                                </button>
                                <button onClick={handleOpenEditContact}>
                                    ✏️ Editar contacto
                                </button>
                                <button onClick={() => { deleteAllMessages(); setShowMenu(false); }}>
                                    🧹 Vaciar chat
                                </button>
                                <button className="danger" onClick={handleDeleteContact}>
                                    🗑️ Eliminar contacto
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Call Overlay Window */}
            {activeCall && (
                <div className="call-overlay">
                    <div className="call-container">
                        <div className="call-avatar-wrapper">
                            {contact_selected.photo ? (
                                <img src={contact_selected.photo} alt={contact_selected.name} className="call-avatar" />
                            ) : (
                                <div className="call-avatar-placeholder">{contact_selected.name.charAt(0).toUpperCase()}</div>
                            )}
                            <div className="call-pulse-ring" />
                        </div>
                        <h3 className="call-user-name">{contact_selected.name}</h3>
                        <p className="call-status">
                            {activeCall === 'video' ? '📹 Videollamada en curso' : '📞 Llamada de voz en curso'} • 00:{callTimer < 10 ? `0${callTimer}` : callTimer}
                        </p>
                        <div className="call-actions">
                            <button
                                className={`call-btn ${isMicMuted ? 'is-disabled' : ''}`}
                                onClick={() => setIsMicMuted(!isMicMuted)}
                                title={isMicMuted ? "Activar micrófono" : "Silenciar micrófono"}
                            >
                                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                                    <path d={isMicMuted ? "M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17l2.54 2.54c.3-.82.48-1.7.48-2.71h-2a4.996 4.996 0 0 0-1.02.17zM12 4c1.66 0 3 1.34 3 3v4c0 .35-.07.68-.18 1l2.07 2.07c.7-.92 1.11-2.07 1.11-3.32V7c0-3.31-2.69-6-6-6-2.76 0-5.08 1.87-5.77 4.41l2.06 2.06c.38-2.02 2.15-3.47 4.21-3.47zM4.27 3L3 4.27l4.19 4.19C7.07 8.81 7 9.15 7 9.5V11c0 2.76 2.24 5 5 5 1.05 0 2.01-.33 2.82-.89l3.41 3.41L19.5 17.25 4.27 3zM12 14c-1.66 0-3-1.34-3-3V9.5c0-.1.02-.2.04-.3l3.26 3.26c-.1.02-.2.04-.3.04z" : "M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"} />
                                </svg>
                            </button>

                            {activeCall === 'video' && (
                                <button
                                    className={`call-btn ${isVideoOff ? 'is-disabled' : ''}`}
                                    onClick={() => setIsVideoOff(!isVideoOff)}
                                    title={isVideoOff ? "Activar cámara" : "Desactivar cámara"}
                                >
                                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                                        <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                                    </svg>
                                </button>
                            )}

                            <button
                                className="call-btn call-btn--end"
                                onClick={() => setActiveCall(null)}
                                title="Finalizar llamada"
                            >
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                    <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.61 7.46 7 12 7s8.66 1.61 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* In-Chat Search Bar */}
            {showSearch && (
                <div className="chat-window__search-bar">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="7" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar mensajes en este chat..."
                        value={chatSearchQuery}
                        onChange={(e) => setChatSearchQuery(e.target.value)}
                        autoFocus
                    />
                    {chatSearchQuery && (
                        <button onClick={() => setChatSearchQuery("")}>✕</button>
                    )}
                </div>
            )}

            {/* Contact Info Modal */}
            {showContactInfo && (
                <div className="modal-overlay" onClick={() => setShowContactInfo(false)}>
                    <div className="modal-content contact-info-modal" onClick={e => e.stopPropagation()}>
                        <div className="contact-info-header">
                            <div className="contact-info-avatar">
                                {contact_selected.photo ? (
                                    <img src={contact_selected.photo} alt={contact_selected.name} />
                                ) : (
                                    <span>{contact_selected.name.charAt(0).toUpperCase()}</span>
                                )}
                            </div>
                            <h2>{contact_selected.name}</h2>
                            <span className="contact-info-status">{contact_selected.status || 'En línea'}</span>
                            <span className="contact-info-phone">{contact_selected.phone}</span>
                        </div>

                        {/* Botones de acción rápida en info de contacto: Videollamada, Llamar, Buscar */}
                        <div className="contact-info-quick-actions">
                            <button
                                className="contact-info-action-btn"
                                onClick={() => { setShowContactInfo(false); handleStartCall('video'); }}
                                title="Videollamada"
                            >
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                    <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                                </svg>
                                <span>Videollamada</span>
                            </button>

                            <button
                                className="contact-info-action-btn"
                                onClick={() => { setShowContactInfo(false); handleStartCall('audio'); }}
                                title="Llamar"
                            >
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.053 15.053 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
                                </svg>
                                <span>Llamar</span>
                            </button>

                            <button
                                className="contact-info-action-btn"
                                onClick={() => { setShowContactInfo(false); setShowSearch(true); }}
                                title="Buscar"
                            >
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                                <span>Buscar</span>
                            </button>
                        </div>

                        {/* Opciones adicionales: Silenciar notificaciones, Mensajes destacados, Mensajes temporales */}
                        <div className="contact-info-sections">
                            <div className="contact-info-item" onClick={() => toggleMute(contact_selected.id)}>
                                <div className="contact-info-item__left">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M20 18.69L4.31 3 3 4.31 5.8 7.11C5.3 8.01 5 9.07 5 10.2v4.8L3 17v1h13.18l2.51 2.51 1.31-1.31zM7 15v-4.8c0-.6.18-1.16.48-1.63L14.7 15H7zm5 6c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6.3-4.11L19 16.2V10.2c0-3.07-1.63-5.64-4.5-6.32V3.25C14.5 2.56 13.94 2 13.25 2S12 2.56 12 3.25v.63c-.47.11-.92.27-1.34.48l1.49 1.49c.35-.07.71-.1 1.1-.1 2.21 0 4 1.79 4 4v4.56l1.05 1.05z" />
                                    </svg>
                                    <div className="contact-info-item__text">
                                        <span>Silenciar notificaciones</span>
                                        <small>{contact_selected.isMuted ? "Silenciado" : "Notificaciones activas"}</small>
                                    </div>
                                </div>
                                <label className="toggle-switch" onClick={e => e.stopPropagation()}>
                                    <input
                                        type="checkbox"
                                        checked={Boolean(contact_selected.isMuted)}
                                        onChange={() => toggleMute(contact_selected.id)}
                                    />
                                    <span className="toggle-slider" />
                                </label>
                            </div>

                            <div className="contact-info-item" onClick={() => { setShowContactInfo(false); setShowStarredMessagesModal(true); }}>
                                <div className="contact-info-item__left">
                                    <span className="info-icon-star">★</span>
                                    <div className="contact-info-item__text">
                                        <span>Mensajes destacados</span>
                                        <small>
                                            {(contact_selected.messages || []).filter(m => m.starred).length} destacados
                                        </small>
                                    </div>
                                </div>
                                <span className="chevron-right">›</span>
                            </div>

                            <div className="contact-info-item" onClick={() => { setShowContactInfo(false); setShowDisappearingModal(true); }}>
                                <div className="contact-info-item__left">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z" />
                                    </svg>
                                    <div className="contact-info-item__text">
                                        <span>Mensajes temporales</span>
                                        <small>{contact_selected.disappearingMessages || "Desactivados"}</small>
                                    </div>
                                </div>
                                <span className="chevron-right">›</span>
                            </div>
                        </div>

                        <button className="contact-info-close" onClick={() => setShowContactInfo(false)}>Cerrar</button>
                    </div>
                </div>
            )}

            {/* Modal Mensajes Destacados */}
            {showStarredMessagesModal && (
                <div className="modal-overlay" onClick={() => setShowStarredMessagesModal(false)}>
                    <div className="modal-content starred-modal" onClick={e => e.stopPropagation()}>
                        <div className="starred-modal-header">
                            <h3>⭐ Mensajes destacados</h3>
                            <button className="close-modal-btn" onClick={() => setShowStarredMessagesModal(false)}>✕</button>
                        </div>
                        <div className="starred-modal-body">
                            {(contact_selected.messages || []).filter(m => m.starred).length === 0 ? (
                                <p className="starred-empty">No hay mensajes destacados en este chat.</p>
                            ) : (
                                (contact_selected.messages || []).filter(m => m.starred).map(msg => (
                                    <div key={msg.id} className="starred-message-card">
                                        <div className="starred-message-header">
                                            <span className="starred-sender">{msg.sendByMe ? 'Tú' : contact_selected.name}</span>
                                            <span className="starred-time">{msg.timestamp}</span>
                                        </div>
                                        <p className="starred-text">{msg.content}</p>
                                        <button className="starred-unstar-btn" onClick={() => toggleStarMessage(msg.id)}>
                                            Quitar destacado
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Mensajes Temporales */}
            {showDisappearingModal && (
                <div className="modal-overlay" onClick={() => setShowDisappearingModal(false)}>
                    <div className="modal-content disappearing-modal" onClick={e => e.stopPropagation()}>
                        <h3>⏱ Mensajes temporales</h3>
                        <p className="disappearing-desc">Para mayor privacidad, los nuevos mensajes desaparecerán de este chat después de la duración seleccionada.</p>
                        <div className="disappearing-options">
                            {["Desactivados", "24 horas", "7 días", "90 días"].map(opt => (
                                <label key={opt} className="disappearing-option-row">
                                    <span>{opt}</span>
                                    <input
                                        type="radio"
                                        name="disappearing"
                                        checked={(contact_selected.disappearingMessages || "Desactivados") === opt}
                                        onChange={() => {
                                            setDisappearingMessages(contact_selected.id, opt);
                                            setShowDisappearingModal(false);
                                        }}
                                    />
                                </label>
                            ))}
                        </div>
                        <div className="modal-actions">
                            <button type="button" onClick={() => setShowDisappearingModal(false)}>Cerrar</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Contact Modal Popup */}
            {isEditingContact && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Editar nombre del contacto</h3>
                        <form onSubmit={handleSaveContactName}>
                            <input
                                type="text"
                                value={newContactName}
                                onChange={e => setNewContactName(e.target.value)}
                                required
                            />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setIsEditingContact(false)}>Cancelar</button>
                                <button type="submit" className="primary">Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Messages List Area */}
            <div className="chat-window__body">
                <MessagesList searchQuery={chatSearchQuery} />
            </div>

            {/* Emoji Picker Box */}
            {showEmojiPicker && (
                <div className="emoji-picker-container">
                    <div className="emoji-picker-grid">
                        {EMOJI_LIST.map((emoji, idx) => (
                            <button key={idx} type="button" onClick={() => handleAddEmoji(emoji)}>
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Attachment Box */}
            {showAttachmentMenu && (
                <div className="attachment-menu-container">
                    <h4>Enviar imagen</h4>
                    <form onSubmit={handleSendImage}>
                        <input
                            type="url"
                            placeholder="URL de la imagen (ej. https://...)"
                            value={imageUrlInput}
                            onChange={e => setImageUrlInput(e.target.value)}
                        />
                        <div className="attachment-actions">
                            <button type="button" onClick={() => handleSendImage({ preventDefault: () => { } })}>
                                Usar imagen aleatoria
                            </button>
                            <button type="submit" className="primary">Enviar</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Composer Footer */}
            <form className="chat-window__composer" onSubmit={handleCreateMessage}>
                <button
                    type="button"
                    className={`icon-btn ${showEmojiPicker ? 'is-active' : ''}`}
                    onClick={() => { setShowEmojiPicker(!showEmojiPicker); setShowAttachmentMenu(false); }}
                    title="Emojis"
                >
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5s.67 1.5 1.5 1.5zm7 0c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                    </svg>
                </button>
                <button
                    type="button"
                    className={`icon-btn ${showAttachmentMenu ? 'is-active' : ''}`}
                    onClick={() => { setShowAttachmentMenu(!showAttachmentMenu); setShowEmojiPicker(false); }}
                    title="Adjuntar imagen"
                >
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5V6H9v9.5a3 3 0 0 0 6 0V5a4 4 0 0 0-8 0v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z" />
                    </svg>
                </button>
                <input
                    type="text"
                    className="chat-window__input"
                    placeholder="Escribe un mensaje aquí"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button type="submit" className="chat-window__send-btn" title="Enviar mensaje">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                </button>
            </form>
        </div>
    );
}

export default Messages;
