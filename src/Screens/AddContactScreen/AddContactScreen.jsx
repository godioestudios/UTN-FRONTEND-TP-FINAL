import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ContactContext } from '../../Context/ContactContext';
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar';
import '../HomeScreen/HomeScreen.css';

function AddContactScreen() {
    const { createContact } = useContext(ContactContext);
    const navigate = useNavigate();
    const [name, setName] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        const payload = {
            name: name.trim() || 'Nuevo contacto'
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
                    <main className="whatsapp-chat-panel" style={{ backgroundColor: 'var(--wa-bg-header)' }}>
                        <header className="chat-window__header">
                            <div className="chat-window__user-info">
                                <Link to="/home" className="icon-btn" title="Volver">
                                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                                    </svg>
                                </Link>
                                <h2 className="chat-window__name">Nuevo contacto</h2>
                            </div>
                        </header>

                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                            <div style={{
                                width: '100%',
                                maxWidth: 440,
                                backgroundColor: '#ffffff',
                                borderRadius: 12,
                                padding: 32,
                                boxShadow: '0 4px 16px rgba(11,20,26,0.08)'
                            }}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
                                    <div style={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--wa-green)',
                                        color: '#ffffff',
                                        display: 'grid',
                                        placeItems: 'center',
                                        fontSize: '2rem',
                                        fontWeight: 600,
                                        marginBottom: 12
                                    }}>
                                        {name ? name.charAt(0).toUpperCase() : '?'}
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 500, color: 'var(--wa-text-primary)' }}>
                                        Añadir un contacto
                                    </h3>
                                </div>

                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                        <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--wa-text-secondary)' }}>
                                            Nombre completo
                                        </label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            placeholder="Ej. María García"
                                            required
                                            style={{
                                                padding: '12px 14px',
                                                borderRadius: 8,
                                                border: '1px solid var(--wa-border-strong)',
                                                outline: 'none',
                                                fontSize: '0.95rem',
                                                color: 'var(--wa-text-primary)'
                                            }}
                                        />
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
                                        <button
                                            type="button"
                                            onClick={() => navigate('/home')}
                                            style={{
                                                padding: '10px 18px',
                                                borderRadius: 8,
                                                border: '1px solid var(--wa-border-strong)',
                                                backgroundColor: 'transparent',
                                                color: 'var(--wa-text-secondary)',
                                                fontWeight: 500,
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            style={{
                                                padding: '10px 20px',
                                                borderRadius: 8,
                                                border: 'none',
                                                backgroundColor: 'var(--wa-green)',
                                                color: '#ffffff',
                                                fontWeight: 500,
                                                cursor: 'pointer',
                                                transition: 'background-color 0.15s ease'
                                            }}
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