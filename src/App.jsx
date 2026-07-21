import React, { useState } from 'react'

import Messages from './Components/Messages/Messages'

import HomeScreen from './Screens/HomeScreen/HomeScreen'

import { Route, Routes } from 'react-router-dom'


import ContactChatScreen from './Screens/ContactChatScreen/ContactChatScreen'
import { ContactContextProvider } from './Context/ContactContext'
import AddContactScreen from './Screens/AddContactScreen/AddContactScreen'


function App() {

  return (
      <div>
        <Routes>
          <Route element={<ContactContextProvider/>}>
            <Route path="/" element={<HomeScreen />} />
            <Route path='/home' element={<HomeScreen />} />
            <Route path='/contact/:contact_id' element={<ContactChatScreen />} />
            <Route path='/contact/new' element={<AddContactScreen />} />
          </Route>
        </Routes>
      </div>
  )
}



export default App