    import "./topbar.css"
    import logo from "../../../assets/logo.png";
    import group from "../../../assets/group.png";

   

    export default function topbar(){
    return(
    <div className="topbar-container">
       <div className="topbar-wrapper">
        <img src={group} alt="group" />
        <img src={logo} alt="logo" />     
       </div>       
        <div className="topbar-buttonsw">
         <button className="topbar-buttons">Search</button>
         <button className="topbar-buttons">Login</button>
         <button className="topbar-buttons">Register</button>
        </div>  
    </div>
    )
    }