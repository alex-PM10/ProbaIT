import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/person.png"
import phoneImage from "../../assets/phone.png"
import emailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function SignUpPage({ setUser }){

    const navigate = useNavigate();

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()
    const [confirmPassword, setconfirmPassword] = useState()

     const server = 'http://localhost:5642'
    async function handlesignUp(nume, phone, email, parola) {

        if (parola !== confirmPassword) {
       alert("Parolele nu coincid!");
       return;
       }

        const requestBody = {
            name: nume,
            phone: phone,
            email: email,
            parola: parola,
  };
        const SignUp = await fetch(server + '/user-post', {
            method: 'POST',
            headers:{'content-type': 'application/json'},
            body: JSON.stringify(requestBody)
        })
        
        if (SignUp.ok)
         {
          const loggedUser = { name: nume, email: email };
          localStorage.setItem("user", JSON.stringify(loggedUser)); // salvează la refresh
          setUser(loggedUser); // actualizează starea globală (inclusiv Topbar-ul)
          navigate("/"); // trimite utilizatorul în Home Page
        } else 
          {
            alert("Eroare la înregistrare!");
           }

        console.log(SignUp);
    }

    return(
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <InputObraznic text={'full name'} image={nameImage} setThing={setRememberName}/>
            <InputObraznic text={'phon numba'} image={phoneImage} setThing={setRememberPhon}/>
            <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail}/>
            <InputObraznic text={'password'} image={lockImage} setThing={setRememberPassword}/>
            <InputObraznic text={'confirmpassword'} image={lockImage} setThing={setconfirmPassword}/>
        </div>
        <div className="button-wrapper">
            <button
            onClick={()=>{
                handlesignUp(remembername, rememberPhon, rememberEmail, rememberPassword)
                console.log(remembername, ">>>>", rememberPassword)
            }}
            >
                Sign Up
            </button>
        </div>
    </div>
    )
}