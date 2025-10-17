import React, { useRef } from "react";

function FarenheitCen() {
  //Ejercion 14 - Convertir Fahrenheit a Centígrados
  const centigradosRef = useRef();
  const fahrenheitRef = useRef();

  const convertirCenttoFahrenheit = () => {
    const centigrados = parseFloat(centigradosRef.current.value);
    if (isNaN(centigrados)) {
      centigradosRef.current.value = "Entrada no válida";
    } else {
      const fahrenheit = ((centigrados * 9) / 5 + 32).toFixed(2);
      centigradosRef.current.value = centigrados;
      fahrenheitRef.current.value = fahrenheit;
    }
  };
  return (
    <div>
      <p>Ejecicio #14 - Convertir Centígrados a Fahrenheit </p>
      <input type="text" ref={centigradosRef} placeholder="Centígrados" />
      <button onClick={convertirCenttoFahrenheit}>Convertir</button>
      <input type="text" ref={fahrenheitRef} placeholder="Fahrenheit" />
    </div>
  );
}

export default FarenheitCen;
