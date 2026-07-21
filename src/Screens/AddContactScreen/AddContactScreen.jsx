import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ContactContext } from '../../Context/ContactContext'
import '../../Components/WhatsappSidebar/WhatsappSidebar.css'

function AddContactScreen(){
    const { createContact } = useContext(ContactContext)
    const navigate = useNavigate()
    const [name, setName] = useState('')

    function handleSubmit(e){
        e.preventDefault()
        const payload = {
            name: name.trim() || 'Nuevo contacto'
        }
        const newId = createContact(payload)
        if(newId) navigate(`/contact/${newId}`)
    }

    return (
        <div style={{padding: 24}}>
            <h1>Crear contacto</h1>
            <form className="contact-form" onSubmit={handleSubmit}>
                <label className="contact-form__field">
                    <span>Nombre de contacto</span>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nombre del contacto" required />
                </label>
                <div className="contact-form__actions">
                    <button type="submit" className="contact-form__save">Guardar</button>
                </div>
            </form>
        </div>
    )
}

export default AddContactScreen