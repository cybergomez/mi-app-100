import React, { useRef, useState } from "react";

function Estados() {
  // Ejercicio 16 - Contador con useState
  const [contador, setContador] = useState(1);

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

  // Ejercicio 18 - Convertir Grados a Farenheit - useState
  const centigradosRef = useRef();
  const [farenheit, setFarenheit] = useState(0);

  const convertirCentigrados = () => {
    const centigradosValue = parseFloat(centigradosRef.current.value);
    if (isNaN(centigradosValue)) {
      setFarenheit("Entrada no válida");
    } else {
      const farenheitValue = ((centigradosValue * 9) / 5 + 32).toFixed(2);
      setFarenheit(farenheitValue);
    }
  };

  // Ejercicio 19 - Cambiar Imagen
  const ANIMAL_IMAGES = {
    img1: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
    img2: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600",
    img3: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=600",
  };

  const [imagenSeleccionada, setImagenSeleccionada] = useState("img1");

  const cambiarImagen = (imgKey) => {
    setImagenSeleccionada(imgKey);
  };

  return (
    <div>
      <p>Ejecicio 16 - Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <button onClick={() => setContador(contador - 1)}>Decrementar</button>
      <button onClick={() => setContador(0)}>Reiniciar</button>

      <p>Ejecicio 17 - Convertir Euros a Dolares con useState</p>
      <input type="text" ref={eurosRef} placeholder="Euros" />
      <button onClick={convertirEuros}>Convertir</button>
      <input type="text" value={dolares} readOnly placeholder="Dolares" />

      <p>Ejercicio 18 - Convertir Grados a Farenheit - useState</p>
      <input type="text" ref={centigradosRef} placeholder="Centigrados" />
      <button onClick={convertirCentigrados}>Convertir</button>
      <input type="text" value={farenheit} readOnly placeholder="Farenheit" />

      <p>Ejercicio 19 - Cambiar Imagen</p>
      <button onClick={() => cambiarImagen("img1")}>img1</button>
      <button onClick={() => cambiarImagen("img2")}>img2</button>
      <button onClick={() => cambiarImagen("img3")}>img3</button>
      <p>Imagen Seleccionada: {imagenSeleccionada}</p>
      <img
        src={ANIMAL_IMAGES[imagenSeleccionada]}
        alt={imagenSeleccionada}
        style={{ width: "400px", borderRadius: "10px" }}
      />
      <br />
    </div>
  );
}

export default Estados;
