import { useState } from "react";

function App() {
  //STATE atualiza a tela, util para mudar algo com interação do usuario
  const [message, setMessage] = useState("Olá Mundo");
  //STATE
  return (
    <div>
      <h1>{message}</h1>
      <button
        onClick={() => {
          setMessage("Olá foi clicado");
        }}
      >
        Mudar Mensagem
      </button>
    </div>
  );
}

export default App;
