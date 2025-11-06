import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import estilos from "./Curtidos.module.css";
import Footer from "../components/Footer";
import Topo from "../components/Topo";

export default function Curtidos() {

  // Inicializa todos como curtidos (id dos produtos)
  const produtosIniciais = [
    { id: 1, nome: "Blazer Clássico", preco: "R$320,00", imagem: "../../blazer1.jpg" },
    { id: 2, nome: "Calça Social", preco: "R$310,00", imagem: "../../calca1.jpg" },
    { id: 3, nome: "Vestido Elegante", preco: "R$450,00", imagem: "../../vestido1.jpg" },
    { id: 4, nome: "Camisa Casual", preco: "R$150,00", imagem: "../../camisas1.jpg" },
  ];

  // Começa com todos os produtos curtidos
  const [curtidos, setCurtidos] = useState(produtosIniciais);

  // Ao clicar, o card é removido
  const descurtirProduto = (id) => {
    setCurtidos(curtidos.filter((p) => p.id !== id));
  };

  return (
    <>
    <Topo />
    <div className={estilos.container}>
      <h1 className={estilos.titulo}>Meus Curtidos</h1>

      <div className={estilos.gridProdutos}>
        {curtidos.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555", fontSize: "1.1rem" }}>
            Nenhum produto curtido no momento 💔
          </p>
        ) : (
          curtidos.map((p) => (
            <div key={p.id} className={estilos.cardProduto}>
              <button
                className={estilos.botaoCurtir}
                onClick={() => descurtirProduto(p.id)}
              >
                <FaHeart className={estilos.iconeCurtirPreenchido} />
              </button>

              <img src={p.imagem} alt={p.nome} className={estilos.imgProduto} />
              <h2>{p.nome}</h2>
              <p className={estilos.preco}>{p.preco}</p>
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
    </>
  );
}
