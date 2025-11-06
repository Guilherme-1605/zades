import { useState } from "react";
import estilos from "./Carrinho.module.css";
import Footer from "../components/Footer";
import Topo from "../components/Topo";
import { Link, useNavigate } from "react-router-dom";



export default function Carrinho() {
    const navigate = useNavigate();
  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "Blazer Bege",
      preco: 380.0,
      imagem: "../../blazer1.jpg",
      descricao: "Blazer de Linho Bege com Botões Dourados, Tam M",
      qtd: 1,
    },
    {
      id: 2,
      nome: "Calça Pantalona",
      preco: 290.0,
      imagem: "../../calca1.jpg",
      descricao: "Calça Pantalona Azul Serenity, Feminina, Tam P",
      qtd: 1,
    },
  ]);

  // Aumentar ou diminuir quantidade
  const alterarQtd = (id, delta) => {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, qtd: Math.max(1, p.qtd + delta) } // mínimo 1
          : p
      )
    );
  };

  // Remover produto
  const removerProduto = (id) => {
    setProdutos(produtos.filter((p) => p.id !== id));
  };

  // Calcular total
  const total = produtos
    .reduce((acc, p) => acc + p.preco * p.qtd, 0)
    .toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  return (
    <>
      <Topo />
      
      <div className={estilos.container}>
        <h1 className={estilos.titulo}>Carrinho de Compras</h1>

        {produtos.length === 0 ? (
          <p className={estilos.vazio}>Seu carrinho está vazio 🛍️</p>
        ) : (
          <div className={estilos.listaProdutos}>
            {produtos.map((p) => (
              <div key={p.id} className={estilos.itemCarrinho}>
                <img
                  src={p.imagem}
                  alt={p.nome}
                  className={estilos.imgProduto}
                />

                <div className={estilos.infoProduto}>
                  <h2>{p.nome}</h2>
                  <p className={estilos.preco}>
                    {p.preco.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>

                  <div className={estilos.quantidade}>
                    <label>Quantidade:</label>
                    <div className={estilos.controleQtd}>
                      <button onClick={() => alterarQtd(p.id, -1)}>-</button>
                      <span>{p.qtd}</span>
                      <button onClick={() => alterarQtd(p.id, 1)}>+</button>
                    </div>
                  </div>

                  <button
                    className={estilos.remover}
                    onClick={() => removerProduto(p.id)}
                  >
                    Remover
                  </button>
                </div>

                <div className={estilos.resumo}>
                  <h3>Resumo do Pedido</h3>
                  <p>
                    <strong>Descrição:</strong> {p.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rodapé do Carrinho */}
        {produtos.length > 0 && (
          <div className={estilos.resumoFinal}>
            <p>
              Itens: <strong>{produtos.length}</strong>
            </p>
            <p>
              Total: <strong>{total}</strong>
            </p>
            <button className={estilos.botaoComprar}><Link className={estilos.atalho} to="/finalizarcompra">Finalizar Compra</Link></button>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
