import React, { useEffect } from "react";
import "aframe";
import "./App.css";
import DescriptionText from "./components/description"; 

function App() {
  useEffect(() => {
    const box = document.querySelector("#box");
    if (box) {
      box.addEventListener("click", () => {
        box.setAttribute("color", "blue");
      });
    }
  }, []);

  return (
    <a-scene>
      <a-sky src="/imagen360.jpg" rotation="0 -90 0"></a-sky>

      <a-entity position="0 1.6 0">
        <a-camera>
          <a-cursor></a-cursor>
        </a-camera>
      </a-entity>

      <a-box
        id="box"
        position="0 1.5 -3"
        depth="1"
        height="1"
        width="1"
        color="red"
      ></a-box>

<a-plane
  id="evo"
  src="/evo.jpg"
  height="2"    
  width="4"     
  position="2 1 -3"
  rotation="0 0 0"
></a-plane>

      <DescriptionText
        id="evo"
        text="Evo Morales en el Chapare representa una figura de poder que ha concentrado gran influencia política y sindical durante décadas, pero también ha generado fuertes divisiones dentro del país. Aunque sus seguidores lo consideran un defensor de los campesinos y productores de coca, muchos críticos sostienen que en el Chapare ha consolidado un liderazgo autoritario, donde las decisiones se toman sin oposición real y el control sobre las organizaciones sociales es casi total. Su permanencia en la zona se ha interpretado como un intento de mantener una base de poder personal, más allá de las estructuras institucionales del Estado. Además, se le cuestiona por promover la expansión de los cultivos de coca con fines no siempre legales, lo que ha derivado en tensiones con otros sectores sociales y con las políticas de control antidrogas."
        position="2 2 -3"
      />
    </a-scene>
  );
}

export default App;
