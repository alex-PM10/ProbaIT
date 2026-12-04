import "./background.css";
import frog from "../../assets/frog.png";
import camera from "../../assets/camera.png";
import frog_2 from "../../assets/2frog.png";

export default function Background() {
  return (
    <div className="background-container">
      <div className="frog">
        <img src={frog} alt="frog" />
      </div>
      <div className="camera">
        <img src={camera} alt="camera" />
      </div>
      <div className="frog_2">
        <img src={frog_2} alt="frog_2" />
      </div>
    </div>
  );
}