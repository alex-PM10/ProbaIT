import "./SignIn.css";
import InputObraznic from "../sing_up/input/input.jsx"
import emailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import { useState } from "react"

export default function SignInPage(){

    const [rememberEmail, setRememberEmail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    return(
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Bine ai reveniti </p>
            <p>influencer IT</p>
        </div>
        <div className="inputs-wrapper">
            <InputObraznic text={'email'} image={emailImage} setThing={setRememberEmail}/>
            <InputObraznic text={'password'} image={lockImage} setThing={setRememberPassword}/>
        </div>
        <div className="button-wrapper">
            <button
            onClick={()=>{
                console.log(rememberEmail, ">>>>", rememberPassword)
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