import React from "react";
import Cartao from "./components/Cartao";
import "./App.css";

class App extends React.Component {
  render() {
    const produtos = [
      { id: 1, nome: "Brigadeiro", preco: 3.5, categoria: "Chocolate" },
      { id: 2, nome: "Beijinho", preco: 3.0, categoria: "Coco" },
      { id: 3, nome: "Bolo de Cenoura", preco: 25.0, categoria: "Bolos" },
    { id: 4, nome: "Cupcake", preco: 7.5, categoria: "Bolos" },
  ];

  return (
    <div className="app">
      <h1>🍭 Loja de Doces</h1>

      <div className="vitrine">
        {produtos.map((produto) => (
          <Cartao key={produto.id} produto={produto} />
        ))}
      </div>
    </div>
    );
  }
}
export default App;