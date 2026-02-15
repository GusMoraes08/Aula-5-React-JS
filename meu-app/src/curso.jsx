import React from "react";
import "./curso.css";

class Curso extends React.Component {
  render() {
    const { curso } = this.props;
    return (
      <div className="card-curso">
        <h3>{curso.nome}</h3>
        <p><strong>Carga Horária:</strong> {curso.cargaHoraria} horas</p>
        <p><strong>Professor:</strong> {curso.professor}</p>
    </div>
        );
    }
}
export default Curso;