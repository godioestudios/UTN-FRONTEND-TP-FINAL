import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ContactContext } from '../../Context/ContactContext';
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar';
import '../HomeScreen/HomeScreen.css';
import './AddContactScreen.css';

function AddContactScreen() {
    const { createContact } = useContext(ContactContext);
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [status, setStatus] = useState('En línea');

    function handleSubmit(e) {
        e.preventDefault();
        const payload = {
            name: name.trim() || 'Nuevo contacto',
            phone: phone.trim(),
            whatsapp: whatsapp.trim(),
            status: status
        };
        const newId = createContact(payload);
        if (newId) navigate(`/contact/${newId}`);
    }

    return (
        <div className="whatsapp-app-container">
            <div className="whatsapp-top-stripe" />
            <div className="whatsapp-shell is-chat-active">
                <div className="div-left">
                    <WhatsappSidebar />
                </div>
                <div className="div-right">
                    <main className="whatsapp-chat-panel add-contact-screen">
                        <header className="chat-window__header">
                            <div className="chat-window__user-info">
                                <Link to="/home" className="icon-btn" title="Volver">
                                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                                    </svg>
                                </Link>
                                <h2 className="chat-window__name">Nuevo contacto</h2>
                            </div>
                        </header>

                        <div className="add-contact-screen__content">
                            <div className="add-contact-screen__card">
                                <div className="add-contact-screen__avatar-section">
                                    <div className="add-contact-screen__avatar">
                                        {name ? name.charAt(0).toUpperCase() : '?'}
                                    </div>
                                    <h3 className="add-contact-screen__title">
                                        Añadir un contacto
                                    </h3>
                                </div>

                                <form onSubmit={handleSubmit} className="add-contact-screen__form">
                                    <div className="add-contact-screen__field">
                                        <label className="add-contact-screen__label">
                                            Nombre completo
                                        </label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            placeholder="Ej. María García"
                                            required
                                            className="add-contact-screen__input"
                                        />
                                    </div>

                                    <div className="add-contact-screen__field">
                                        <label className="add-contact-screen__label">
                                            Número de teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={e => setPhone(e.target.value)}
                                            placeholder="Ej. +54 11 5555-1234"
                                            className="add-contact-screen__input"
                                        />
                                    </div>

                                    <div className="add-contact-screen__field">
                                        <label className="add-contact-screen__label">
                                            WhatsApp
                                        </label>
                                        <input
                                            type="tel"
                                            value={whatsapp}
                                            onChange={e => setWhatsapp(e.target.value)}
                                            placeholder="Ej. +54 11 5555-1234"
                                            className="add-contact-screen__input"
                                        />
                                    </div>

                                    <div className="add-contact-screen__field">
                                        <label className="add-contact-screen__label">
                                            Estado
                                        </label>
                                        <select
                                            value={status}
                                            onChange={e => setStatus(e.target.value)}
                                            className="add-contact-screen__select"
                                        >
                                            <option value="En línea">En línea</option>
                                            <option value="Ocupado">Ocupado</option>
                                            <option value="Ausente">Ausente</option>
                                            <option value="Disponible">Disponible</option>
                                        </select>
                                    </div>

                                    <div className="add-contact-screen__actions">
                                        <button
                                            type="button"
                                            onClick={() => navigate('/home')}
                                            className="add-contact-screen__btn-cancel"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            className="add-contact-screen__btn-save"
                                        >
                                            Guardar contacto
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default AddContactScreen;