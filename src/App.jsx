import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './user/pages/Home'
import Auth from './pages/Auth'
import EventList from './admin/EventList'


function App() {


  return (
    <>
      
      <Routes>
        <Route path='' element={<HomePage/>}/>
        <Route path='/register' element={<Auth register/>}/>
        <Route path='/login' element={<Auth/>}/>
          <Route path='/adminEvents' element={<EventList/>}/>
         
          
      </Routes>

    </>
  )
}

export default App
