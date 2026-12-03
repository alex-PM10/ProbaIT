import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sing_up/SignUp.jsx'
import Topbar from './pages/sing_up/topbar/topbar.jsx'

function App() {

  return (
    <div className="App">
    <div className='topbar'>
      <Topbar />
    </div>
    <div className='container'>
      <SignUpPage />
    </div>
  </div>
  )
}

export default App