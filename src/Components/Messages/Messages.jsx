import React, { useContext, useState } from "react";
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
        isTyping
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

    if (!contact_selected) return null;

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
                    <div className="chat-window__details">
                        <div className="chat-window__name-row">
                            <h2 className="chat-window__name">{contact_selected.name}</h2>
                            {contact_selected.isFavorite && (
                                <span className="header-favorite-star" title="Contacto favorito">★</span>
                            )}
                        </div>
                        <span className="chat-window__phone">
                            {contact_selected.phone}
                        </span>

                        <span className={`chat-window__status ${isTyping ? 'is-typing' : ''}`}>
                            {isTyping ? 'escribiendo...' : (contact_selected.status || 'En línea')}
                        </span>
                    </div>
                </div>

                <div className="chat-window__actions">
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

            {/* In-Chat Search Bar */}
            {showSearch && (
                <div className="chat-window__search-bar">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="7" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar mensajes..."
                        value={chatSearchQuery}
                        onChange={(e) => setChatSearchQuery(e.target.value)}
                        autoFocus
                    />
                    {chatSearchQuery && (
                        <button onClick={() => setChatSearchQuery("")}>✕</button>
                    )}
                </div>
            )}

            {/* Contact Info Modal Popup */}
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
                        </div>
                        <div className="contact-info-body">
                            {contact_selected.phone && (
                                <div className="contact-info-row">
                                    <span className="contact-info-label">Teléfono</span>
                                    <span className="contact-info-value">{contact_selected.phone}</span>
                                </div>
                            )}
                        </div>
                        <button className="contact-info-close" onClick={() => setShowContactInfo(false)}>Cerrar</button>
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
