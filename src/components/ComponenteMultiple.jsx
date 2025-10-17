import React from "react";

function ComponenteMultiple({ opcion, datos1, datos2 }) {
  const calculaDolares = () => <p>Dolares: {datos1 * 2}</p>;
  const calculaFahrenheit = () => <p>Fahrenheit: {(datos2 * 9) / 5 + 32}</p>;
  const calculaAreaRectangulo = () => (
    <p>Area Rectangulo: {datos1 * datos2} </p>
  );
  return (
    <div>
      {opcion === 1 ? (
        calculaDolares()
      ) : opcion === 2 ? (
        calculaFahrenheit()
      ) : opcion === 3 ? (
        calculaAreaRectangulo()
      ) : (
        <p>Opcion no valida</p>
      )}
    </div>
  );
}

export default ComponenteMultiple;
