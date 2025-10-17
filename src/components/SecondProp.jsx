import React from "react";
import BoxChildren from "./BoxChildren";
import PropsHijoPadre from "./PropsHijoPadre";
import Post from "./Post";

function SecondProp() {
  const changePadre = (param) => {
    alert(`El hijo me ha enviado este parametro: ${param}`);
  };

  return (
    <div>
      <BoxChildren>Texto 1</BoxChildren>
      <PropsHijoPadre onSomeEvent={changePadre} />
      <Post title="Aprendiendo React" author="Pepito" date="01/01/2024">
        Texto 1
      </Post>
      <Post title="Aprendiendo Vue" author="Juanito" date="02/02/2024">
        Texto 2
      </Post>
      <Post title="Aprendiendo Angular" author="Carlitos" date="03/03/2024">
        Texto 3
      </Post>
    </div>
  );
}

export default SecondProp;
