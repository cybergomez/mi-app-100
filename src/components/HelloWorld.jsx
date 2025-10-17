const HelloWorld = () => {
  //Ejercicio 11
  const numeros = [1, 2, 3, 4, 5];

  //Ejercicio 10
  const btnPulsado = () => {
    alert("Boton pulsado");
  };

  return (
    <div>
      <h1>Hello, World!</h1>
      <button onClick={btnPulsado}>Pulsame</button>
      <p>Listado de Numeros</p>
      <ul>
        {numeros.map((n, key) => (
          <li key={key}>{n}</li>
        ))}
      </ul>
    </div>
  );
};

export default HelloWorld;
