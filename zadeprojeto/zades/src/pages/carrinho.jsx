import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import estilos from "./Carrinho.module.css";
import Footer from "../components/Footer";
import Topo from "../components/Topo";

const API_URL = "http://localhost:5000";

export default function Carrinho() {
  const navigate = useNavigate();
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(true);
  const usuarioId = localStorage.getItem("usuarioId");

  // 🔹 Carrega o carrinho
  async function carregarCarrinho() {
    try {
      if (!usuarioId) {
        setItens(JSON.parse(localStorage.getItem("carrinho")) || []);
        setLoading(false);
        return;
      }

      const resposta = await axios.get(`${API_URL}/carrinho/${usuarioId}`);
      setItens(resposta.data);
    } catch (erro) {
      console.error("Erro ao carregar carrinho:", erro);
    } finally {
      setLoading(false);
    }
  }

  // 🔹 Alterar quantidade
  async function alterarQuantidade(itemId, novaQtd) {
    if (novaQtd < 1) return;
    try {
      await axios.put(`${API_URL}/carrinho/${itemId}`, { quantidade: novaQtd });
      setItens((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantidade: novaQtd } : item
        )
      );
    } catch (erro) {
      console.error("Erro ao atualizar quantidade:", erro);
    }
  }

  // 🔹 Remover item
  async function removerItem(itemId) {
    try {
      await axios.delete(`${API_URL}/carrinho/${itemId}`);
      setItens((prev) => prev.filter((item) => item.id !== itemId));
    } catch (erro) {
      console.error("Erro ao remover item:", erro);
    }
  }

  // 🔹 Calcular total
  const total = itens.reduce(
    (soma, item) => soma + (item.produto?.preco || 0) * item.quantidade,
    0
  );

  // 🔹 Ir para pagamento
  function irParaPagamento() {
    localStorage.setItem("carrinho", JSON.stringify(itens));
    navigate("/pagamento");
  }

  useEffect(() => {
    carregarCarrinho();
  }, []);

  if (loading) return <p>Carregando carrinho...</p>;

  return (
    <>
          <Topo />
    <div className={estilos.container}>
      <h1 className={estilos.titulo}>Seu Carrinho</h1>

      {itens.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        <>
          <div className={estilos.listaProdutos}>
            {itens.map((item) => (
              <div key={item.id} className={estilos.itemCarrinho}>
                <img
                  src={item.produto?.imagem || "/sem-imagem.png"}
                  alt={item.produto?.nome}
                  className={estilos.imgProduto}
                />

                <div className={estilos.infoProduto}>
                  <h2>{item.produto?.nome}</h2>
                  <p className={estilos.preco}>
                    R$ {item.produto?.preco?.toFixed(2)}
                  </p>

                  <div className={estilos.quantidade}>
                    <label>Quantidade:</label>
                    <div className={estilos.controleQtd}>
                      <button onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}>-</button>
                      <span>{item.quantidade}</span>
                      <button onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}>+</button>
                    </div>
                  </div>

                  <button
                    className={estilos.remover}
                    onClick={() => removerItem(item.id)}
                  >
                    Remover
                  </button>
                </div>

                <div className={estilos.resumo}>
                  <h3>Subtotal</h3>
                  <p>
                    R${" "}
                    {(item.produto?.preco * item.quantidade).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <hr className={estilos.divisor} />

          <div className={estilos.resumoFinal}>
            <span>Total: <strong>R$ {total.toFixed(2)}</strong></span>
            <button className={estilos.botaoComprar} onClick={irParaPagamento}>
              Finalizar Compra
            </button>
          </div>
        </>
      )}
    </div>
    <Footer />
    </>
  );
}