import React, { useRef } from "react";

function EurDollar() {
  //Ejercicio 13 - Conversor Euros a Dólares
  const eurosRef = useRef();
  const dolaresRef = useRef();

  const convertir = () => {
    const euros = parseFloat(eurosRef.current.value);
    if (isNaN(euros)) {
      dolaresRef.current.value = "Entrada no válida";
    } else {
      const dolares = (euros * 1.1).toFixed(2);
      dolaresRef.current.value = dolares;
    }
  };

  return (
    <div>
      <p>Ejercion #13 - Conversor Euros a Dólares</p>
      <input type="text" ref={eurosRef} placeholder="Euros" />
      <button onClick={convertir}>Convertir</button>
      <input type="text" ref={dolaresRef} placeholder="Dólares" />
    </div>
  );
}

export default EurDollar;
