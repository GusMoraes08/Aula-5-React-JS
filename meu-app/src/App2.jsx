import React from "react";
import Contato from "./components/Contato";
import "./App2.css";

class App extends React.Component {
    render() { 
    const contatos = [
    {
      id: 1,
      nome: "Maria Silva",
      telefone: "(21) 99999-1111",
      email: "maria@email.com"
    },
    {
      id: 2,
      nome: "João Santos",
      telefone: "(21) 98888-2222",
      email: "joao@email.com"
    },
    {
      id: 3,
      nome: "Ana Costa",
      telefone: "(21) 97777-3333",
      email: "ana@email.com"
    }
  ];

  return (
    <div className="app">
      <h1>📒 Agenda de Contatos</h1>

      <div className="lista-contatos">
        {contatos.map((contato) => (
          <Contato key={contato.id} contato={contato} />
        ))}
      </div>
    </div>
        );
    }
}
export default App;