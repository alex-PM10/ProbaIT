import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Profile from './pages/sign_in/profile/Profile.jsx'
import Home from './pages/homepage/HomePage.jsx'
import SearchPage from './pages/vlogpage/VlogPage.jsx'
import SignInPage from './pages/sign_in/SignIn.jsx'
import SignUpPage from './pages/sing_up/SignUp.jsx'
import Topbar from './pages/topbar/topbar.jsx'
import Background from './pages/background/background.jsx'

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  return (
    <BrowserRouter>
      <div className="App">
        <div className="topbar">
          <Topbar user={user} setUser={setUser} />
        </div>

        <Background />

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/signin" element={<SignInPage setUser={setUser} />} />
            <Route path="/signup" element={<SignUpPage setUser={setUser} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App