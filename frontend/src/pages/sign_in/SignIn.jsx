import "./SignIn.css";
import InputObraznic from "../sing_up/input/input.jsx"
import emailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function SignInPage({ setUser }){
    
    const navigate = useNavigate();

    const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    const server = "http://localhost:5642";

    async function handleLogin() {
    if (!rememberEmail || !rememberPassword) {
      alert("Completează email-ul și parola!");
      return;
    }

    const response = await fetch(server + "/user-login", 
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({email: rememberEmail, parola: rememberPassword,
      }),
    });

    const data = await response.json();

    if (response.ok)
    {
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      navigate("/");
    } 
    else 
    {
      alert(data.error || "Email sau parolă greșită!");
    }
  }

    return(
    <div className="signup-container">
        <div className="signin-title-wrapper">
            <p>Bine ai reveniti </p>
            <p>influencer IT</p>
        </div>
        <div className="signin-inputs-wrapper">
            <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail}/>
            <InputObraznic text={'password'} image={lockImage} setThing={setRememberPassword}/>
        </div>
        <div className="signin-button-wrapper">
            <button
            onClick={()=>{
                console.log(rememberEmail, ">>>>", rememberPassword)
                handleLogin();
            }}
            >
                Log in
            </button>
            <div className="forgot-password">
                <p>Forgot Password?</p>
            </div>
            <div className="new-account">
                <p>No account? Press here to sign up.</p>
            </div>
        </div>
    </div>
    )
}