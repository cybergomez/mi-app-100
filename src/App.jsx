import Estados from "./components/Estados";
import HelloWorld from "./components/HelloWorld";
import UsoHooks from "./components/UsoHooks";
import EurDollar from "./components/EurDollar";
import FarenheitCen from "./components/FarenheitCen";
import Rectangulo from "./components/Rectangulo";
import Dollars from "./components/Dollars";
import FirtsProp from "./components/FirtsProp";
import BoxChildren from "./components/BoxChildren";
import PropsHijoPadre from "./components/PropsHijoPadre";
import Post from "./components/Post";
import SecondProp from "./components/SecondProp";
import { useState } from "react";
import ComponenteMultiple from "./components/ComponenteMultiple";

function App() {
  const valor = "";
  const [datos1, setDatos1] = useState(0);
  const [datos2, setDatos2] = useState(0);

  return (
    <div>
      {/* <HelloWorld />
      <UsoHooks />
      <Dollars />
      <EurDollar />
      <FarenheitCen />
      <Rectangulo />
      <Estados /> */}
      {/* <FirtsProp title="Pepito" />
      <SecondProp /> */}
      {valor ? <div>{valor}</div> : <div>No hay valor</div>}
      <h1>Ejercicio 28</h1>
      <input
        type="text"
        name="datos1"
        id="datos1"
        onChange={(e) => setDatos1(e.target.value)}
      />
      <input
        type="text"
        name="datos2"
        id="datos2"
        onChange={(e) => setDatos2(e.target.value)}
      />
      <ComponenteMultiple opcion={1} datos1={datos1} />
      <ComponenteMultiple opcion={2} datos2={datos2} />
      <ComponenteMultiple opcion={3} datos1={datos1} datos2={datos2} />
    </div>
  );
}

export default App;
