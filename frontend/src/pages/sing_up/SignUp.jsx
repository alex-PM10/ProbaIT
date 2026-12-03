import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import nameImage from "../../assets/person.png"
import phoneImage from "../../assets/phone.png"
import emailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"

export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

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
            <InputObraznic text={'confirmpassword'} image={lockImage} setThing={setRememberPassword}/>
        </div>
        <div className="button-wrapper">
            <button
            onClick={()=>{
                console.log(remembername, ">>>>", rememberPhon)
            }}
            >
                Sign Up
            </button>
        </div>
    </div>
    )
}