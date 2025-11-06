import { useState } from "react";
import estilos from "./HistoricoPedidos.module.css";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import Topo from "../components/Topo";

export default function HistoricoPedidos() {
  const navigate = useNavigate();
  const [curtidos, setCurtidos] = useState([]);

  const pedidos = [
    {
      id: 1,
      nome: "Blazer Bege",
      preco: "R$320,00",
      imagem: "../../blazer1.jpg",
      descricao: "Blazer Bege de Botões, Feminino, Tam M",
    },
    {
      id: 2,
      nome: "Calça Pantalona",
      preco: "R$300,00",
      imagem: "../../calca1.jpg",
      descricao: "Calça Pantalona Azul Midi, Feminina, Tam P",
    },
    {
      id: 3,
      nome: "Blazer Branco",
      preco: "R$340,00",
      imagem: "../../blazer3.jpg",
      descricao: "Blazer Preto Elegante, Feminino, Tam G",
    },
  ];

  const alternarCurtida = (id) => {
    if (curtidos.includes(id)) {
      setCurtidos(curtidos.filter((c) => c !== id));
    } else {
      setCurtidos([...curtidos, id]);
    }
  };

  return (
    <>
    <Topo />
    <div className={estilos.container}>
      <h1 className={estilos.titulo}>Histórico de Pedidos</h1>

      <div className={estilos.gridPedidos}>
        {pedidos.map((p) => (
          <div key={p.id} className={estilos.cardPedido}>
            <button
              className={`${estilos.coracao} ${
                curtidos.includes(p.id) ? estilos.curtido : ""
              }`}
              onClick={() => alternarCurtida(p.id)}
            >
              ♥
            </button>

            <img src={p.imagem} alt={p.nome} className={estilos.imgProduto} />

            <div className={estilos.info}>
              <h2>{p.nome}</h2>
              <p className={estilos.preco}>{p.preco}</p>

              <div className={estilos.resumo}>
                <h3>Resumo do pedido</h3>
                <p>
                  <strong>Descrição:</strong> {p.descricao}
                </p>
              </div>

              <button className={estilos.botaoComprar}>
                <Link className={estilos.botao} to="/carrinho">Comprar Novamente</Link>
              </button>
            </div>
          </div>
        ))}
      </div>

      
    </div>
    <Footer />
    </>
  );
}
