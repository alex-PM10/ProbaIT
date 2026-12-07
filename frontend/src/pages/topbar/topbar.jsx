    import "./topbar.css"
    import logo from "../../assets/logo.png";
    import group from "../../assets/group.png";
    import { useNavigate } from "react-router-dom";

   

    export default function topbar({ user, setUser }){
        const navigate = useNavigate();

        function handleLogout()
        {
         localStorage.removeItem("user"); // șterge din browser
         setUser(null); // resetează starea
         navigate("/"); // te duce pe Home
        }

    return(
    <div className="topbar-container">
       <div className="topbar-wrapper">
        <img src={group} alt="group" />
        <img src={logo} alt="logo" />     
       </div>       
        <div className="topbar-buttonsw">
         <button className="topbar-buttons" onClick={() => navigate('/search')}>Search</button>
         {user ?(
            <>
            <button className="topbar-buttons" onClick={() => navigate('/profile')}>Profil</button>
            <button className="topbar-buttons" onClick={handleLogout}>
              Logout
            </button>
          </> ) : (
            <>
            <button className="topbar-buttons" onClick={() => navigate('/signin')}>Login</button>
             <button className="topbar-buttons" onClick={() => navigate('/signup')}>Register</button>
            </>
          )}
        </div>  
    </div>
    )
    }