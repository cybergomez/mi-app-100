import { useRef, useState } from "react";

function Dollars() {
  // Ejercicio 17 - Convertir Euros a Dolares con useState
  const eurosRef = useRef();
  const [dolares, setDolares] = useState(0);

  const convertirEuros = () => {
    const eurosValue = parseFloat(eurosRef.current.value);
    if (isNaN(eurosValue)) {
      setDolares("Entrada no válida");
    } else {
      const dolaresValue = (eurosValue * 2).toFixed(2);
      setDolares(dolaresValue);
    }
  };

  return (
    <div>
      <p>Ejecicio 17 - Convertir Euros a Dolares con useState</p>
      <input type="text" ref={eurosRef} placeholder="Euros" />
      <button onClick={convertirEuros}>Convertir</button>
      <input type="text" value={dolares} readOnly placeholder="Dolares" />
    </div>
  );
}

export default Dollars;
