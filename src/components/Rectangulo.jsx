import React, { useRef } from "react";

function Rectangulo() {
  //Ejercion 15 - Superficie de un rectángulo
  const baseRef = useRef();
  const alturaRef = useRef();
  const superficieRef = useRef();

  const calcularSuperficie = () => {
    const base = parseFloat(baseRef.current.value);
    const altura = parseFloat(alturaRef.current.value);
    if (isNaN(base) || isNaN(altura)) {
      superficieRef.current.value = "Entrada no válida";
    } else {
      const superficie = (base * altura).toFixed(2);
      superficieRef.current.value = superficie;
    }
  };
  return (
    <div>
      <p>Ejecicio #15 - Superficie de un rectángulo</p>
      <input type="text" ref={baseRef} placeholder="Base" />
      <input type="text" ref={alturaRef} placeholder="Altura" />
      <button onClick={calcularSuperficie}>Calcular Superficie</button>
      <input type="text" ref={superficieRef} placeholder="Superficie" />
    </div>
  );
}

export default Rectangulo;
