import React from "react";
import "./Contato.css";

class Contato extends React.Component {
  render() {
    const { contato } = this.props;
    return (
      <div className="cartao-contato">
        <h3>{contato.nome}</h3>
        <p><strong>Telefone:</strong> {contato.telefone}</p>
        <p><strong>Email:</strong> {contato.email}</p>
    </div>
        );
    }
}
export default Contato;