import { useState } from 'react'
import './App.css'
import SignInPage from './pages/sign_in/SignIn.jsx'
//import SignUpPage from './pages/sing_up/SignUp.jsx'
import Topbar from './pages/sing_up/topbar/topbar.jsx'
import Background from './pages/background/background.jsx'

function App() {

  return (
  <div className="App">
    <div className='topbar'>
      <Topbar />
    </div>
    <div>
      <Background />
    </div>
    <div className='container'>
      <SignInPage />
    </div>
  </div>
  )
}

export default App