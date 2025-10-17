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

function App() {
  return (
    <div className="nombre">
      {/* <HelloWorld />
      <UsoHooks />
      <Dollars />
      <EurDollar />
      <FarenheitCen />
      <Rectangulo />
      <Estados /> */}

      <FirtsProp title="Pepito" />
      <SecondProp />
    </div>
  );
}

export default App;
