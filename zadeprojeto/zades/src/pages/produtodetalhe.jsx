import { useLocation, useNavigate, Link } from "react-router-dom";
import estilos from "./ProdutoDetalhe.module.css";
import { AiOutlineShoppingCart } from "react-icons/ai";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function ProdutoDetalhe() {
  const location = useLocation();
  
  const navigate = useNavigate();
  const produto = location.state; // Recebe os dados do produto clicado

  if (!produto) {
    return (
      <div className={estilos.erro}>
        <p>Produto não encontrado.</p>
        <button onClick={() => navigate("/produtos")}>Voltar</button>
      </div>
    );
  }

  return (
    <>
        <Topo />
    <div className={estilos.container}>
      <button className={estilos.voltar} onClick={() => navigate("/produtos")}>
        ← Voltar
      </button>

      <div className={estilos.card}>
        <img src={produto.img} alt={produto.nome} className={estilos.imagem} />

        <div className={estilos.info}>
          <h1>{produto.nome}</h1>
          <h2>{produto.preco}</h2>

          <p className={estilos.descricao}>
            Este é um {produto.nome.toLowerCase()}, perfeito para quem busca elegância e conforto.
            Produzido com materiais de alta qualidade, combina estilo e sofisticação para todas as ocasiões.
          </p>

          <p><strong>Quantidade disponível:</strong> 150</p>

          <div className={estilos.botoes}>
           <div className={estilos.botoes}>
  <button
    className={estilos.comprar}
    onClick={() => navigate("/finalizarcompra")}
  >
    Comprar Agora
  </button>

  <button
    className={estilos.carrinho}
    onClick={() => navigate("/carrinho")}
  >
    <AiOutlineShoppingCart size={20} /> Adicionar ao Carrinho
  </button>
</div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
