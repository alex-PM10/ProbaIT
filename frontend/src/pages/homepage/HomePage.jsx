import "./HomePage.css";
import frog from "../../assets/frog.png";
import camera from "../../assets/camera.png";
import frog_2 from "../../assets/2frog.png";
import itLogo from "../../assets/logoalbastru.png";
import frogo from "../../assets/orizontal.png";
import icons from "../../assets/icons.png";
import margini from "../../assets/margini.png";

export default function Home() {
  return (
    <div className="home-container">
      {/* Secțiunea de sus (Hero) */}
      <div className="top-section">
        <div className="top-margini">
           <img src={margini} alt="margini" /> 
        </div>
        <div className="top-frog">
          <img src={frog} alt="frog" />
        </div>

        <div className="top-logo">
          <img src={itLogo} alt="IT Vlogs" />
        </div>
         <div>
            <h1 className="top-title">
                 Vlogs
            </h1>
         </div>
          <div className="top-camera">
          <img src={camera} alt="camera" />
          </div>
       
           <div className="top-frog_2">
          <img src={frog_2} alt="frog_2" />
        </div>
      </div>

      {/* Banda albastră din mijloc */}
      <div className="welcome-banner">
        <h2>
          Bine ai venit la platforma de vloguri a
          <br />
          departamentului de IT!
        </h2>
      </div>

      {/* Secțiunea de jos */}
      <div className="bottom-section">
        <div className="bottom-camera">
          <img src={camera} alt="camera" />
        </div>

        <div className="bottom-frog">
          <img src={frog} alt="frog" />
        </div>

        <div className="bottom-frog-2">
          <img src={frogo} alt="frogorizontala" />
        </div>

        {/* Iconițe social media */}
        <div className="social-icons">
          <img src={icons} alt="Social Media Icons" />
        </div>
      </div>
    </div>
  );
}