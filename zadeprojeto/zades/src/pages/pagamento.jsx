import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import estilos from "./Pagamento.module.css";

export default function Pagamento() {
  const navigate = useNavigate();
  const [metodo, setMetodo] = useState("");
  const [carregando, setCarregando] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  async function finalizarPagamento() {
    if (!metodo) {
      alert("Selecione um método de pagamento!");
      return;
    }

    if (!usuario) {
      alert("Você precisa estar logado para finalizar a compra.");
      return;
    }

    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }

    try {
      setCarregando(true);

      // 💾 Envia o pedido ao backend
      const pedido = await axios.post("http://localhost:5000/pedidos", {
        usuarioId: usuario.id,
        enderecoEntrega: usuario.endereco || "Endereço não informado",
        itens: carrinho.map((item) => ({
          produtoId: item.produto?.id || item.id,
          quantidade: item.quantidade || item.qtd || 1,
          precoUnitario: item.preco || item.produto?.preco || 0, // 🔹 importante!
        })),
      });

      console.log("Pedido criado com sucesso:", pedido.data);

      // 🧹 Limpa o carrinho local
      localStorage.removeItem("carrinho");

      alert("Pagamento realizado com sucesso!");
      navigate("/andamentopedido");
    } catch (erro) {
      console.error("Erro ao finalizar pagamento:", erro);
      alert("Ocorreu um erro ao processar o pagamento.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <Topo />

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

          <button
            className={estilos.botao}
            onClick={finalizarPagamento}
            disabled={carregando}
          >
            {carregando ? "Processando..." : "Pagar Agora"}
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
