import React, { useEffect, useState } from "react";
import estilos from "./HistoricoPedidos.module.css";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import Topo from "../components/Topo";
import axios from "axios";

export default function HistoricoPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [curtidos, setCurtidos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const usuarioId = localStorage.getItem("usuarioId");

  // 🧩 Buscar pedidos do backend
  useEffect(() => {
    async function carregarPedidos() {
      if (!usuarioId) {
        alert("Você precisa estar logado para ver seus pedidos.");
        setCarregando(false);
        return;
      }

      try {
        const resposta = await axios.get(
          `http://localhost:5000/pedidos?usuarioId=${usuarioId}`
        );
        setPedidos(resposta.data);
      } catch (erro) {
        console.error("Erro ao carregar pedidos:", erro);
        alert("Não foi possível carregar seus pedidos.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPedidos();
  }, [usuarioId]);

  // 💖 Curtir/descurtir pedidos (localStorage)
  useEffect(() => {
    const curtidosSalvos = JSON.parse(localStorage.getItem("pedidosCurtidos")) || [];
    setCurtidos(curtidosSalvos);
  }, []);

  const alternarCurtida = (id) => {
    let atualizados;
    if (curtidos.includes(id)) {
      atualizados = curtidos.filter((c) => c !== id);
    } else {
      atualizados = [...curtidos, id];
    }
    setCurtidos(atualizados);
    localStorage.setItem("pedidosCurtidos", JSON.stringify(atualizados));
  };

  if (carregando) return <p className={estilos.carregando}>Carregando pedidos...</p>;

  return (
    <>
      <Topo />
      <div className={estilos.container}>
        <h1 className={estilos.titulo}>Histórico de Pedidos</h1>

        {pedidos.length === 0 ? (
          <p className={estilos.semPedidos}>Você ainda não fez nenhum pedido.</p>
        ) : (
          <div className={estilos.gridPedidos}>
            {pedidos.map((pedido) => (
              <div key={pedido.id} className={estilos.cardPedido}>
                <button
                  className={`${estilos.coracao} ${
                    curtidos.includes(pedido.id) ? estilos.curtido : ""
                  }`}
                  onClick={() => alternarCurtida(pedido.id)}
                >
                  ♥
                </button>

                <div className={estilos.info}>
                  <h2>Pedido #{pedido.id}</h2>
                  <p><strong>Status:</strong> {pedido.status}</p>
                  <p><strong>Total:</strong> R$ {pedido.total.toFixed(2)}</p>
                  <p><strong>Data:</strong> {new Date(pedido.dataPedido).toLocaleDateString()}</p>

                  <div className={estilos.resumo}>
                    <h3>Itens do Pedido:</h3>
                    <ul>
                      {pedido.itempedido.map((item) => (
                        <li key={item.id} className={estilos.itemPedido}>
                          <img
                            src={item.produto?.imagem || "/sem-imagem.png"}
                            alt={item.produto?.nome}
                            className={estilos.imgProduto}
                          />
                          <div>
                            <p>{item.produto?.nome}</p>
                            <p>
                              {item.quantidade}x R$ {item.precoUnitario.toFixed(2)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/carrinho" className={estilos.botaoComprar}>
                    Comprar Novamente
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
