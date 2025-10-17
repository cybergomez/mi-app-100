import React, { useRef } from "react";

function UsoHooks() {
  //Ejercicio 12 - Uso de Hook useRef

  const nombreRef = useRef();
  const resultadoRef = useRef();

  const procesar = () => {
    resultadoRef.current.innerHTML = `Hola, ${nombreRef.current.value}`;
  };

  return (
    <div>
      <p>Ejecicio #12 - Hook useRef</p>
      <input type="text" ref={nombreRef} />
      <button onClick={procesar}>Procesar</button>
      <div ref={resultadoRef}></div>
    </div>
  );
}

export default UsoHooks;
