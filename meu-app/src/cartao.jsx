import React from "react";
import "./cartao.css";

class Cartao extends React.Component {
  render() {
    const { produto } = this.props;
    return (
      <div className="cartao">
        <h3>{produto.nome}</h3>
        <p>Preço: R$ {produto.preco.toFixed(2)}</p>
        <p>Categoria: {produto.categoria}</p>
    </div>
    );
    }
}
export default Cartao;