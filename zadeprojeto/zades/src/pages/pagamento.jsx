import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import estilos from "./Pagamento.module.css";

export default function Pagamento() {
  const navigate = useNavigate();
  const [metodo, setMetodo] = useState("");

  const finalizarPagamento = () => {
    if (!metodo) {
      alert("Selecione um método de pagamento!");
      return;
    }
    navigate("/andamentopedido");
  };

  return (
    <><Topo />  
    <div className={estilos.container}>
     
      <h1 className={estilos.titulo}>Pagamento</h1>

      <div className={estilos.caixa}>
        <h2>Escolha o método de pagamento:</h2>

        <div className={estilos.opcoes}>
          <label>
            <input
              type="radio"
              name="metodo"
              value="cartao"
              onChange={(e) => setMetodo(e.target.value)}
            />
            💳 Cartão de Crédito
          </label>

          <label>
            <input
              type="radio"
              name="metodo"
              value="pix"
              onChange={(e) => setMetodo(e.target.value)}
            />
            ⚡ PIX
          </label>

          <label>
            <input
              type="radio"
              name="metodo"
              value="boleto"
              onChange={(e) => setMetodo(e.target.value)}
            />
            🧾 Boleto Bancário
          </label>
        </div>

        <button className={estilos.botao} onClick={finalizarPagamento}>
          Pagar Agora
        </button>
      </div>
    </div>
    <Footer /></>
  );
}
