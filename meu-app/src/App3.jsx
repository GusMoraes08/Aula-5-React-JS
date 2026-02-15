import React from "react";
import Curso from "./components/Curso";
import "./App3.css";

class App extends React.Component {
    render() {
  const cursos = [
    {
      id: 1,
      nome: "React JS",
      cargaHoraria: 40,
      professor: "Carlos Souza"
    },
    {
      id: 2,
      nome: "JavaScript Avançado",
      cargaHoraria: 30,
      professor: "Mariana Lima"
    },
    {
      id: 3,
      nome: "Node.js",
      cargaHoraria: 35,
      professor: "Ricardo Alves"
    }
  ];

  return (
    <div className="app">
      <h1>📚 Lista de Cursos</h1>

      <div className="lista-cursos">
        {cursos.map((curso) => (
          <Curso key={curso.id} curso={curso} />
        ))}
      </div>
    </div>
        );
    }
}
export default App;