import React from "react";

function PropsHijoPadre({ onSomeEvent }) {
  return (
    <div>
      <button onClick={() => onSomeEvent("Hola Papá!")}>
        Enviar mensaje al padre
      </button>
    </div>
  );
}

export default PropsHijoPadre;
