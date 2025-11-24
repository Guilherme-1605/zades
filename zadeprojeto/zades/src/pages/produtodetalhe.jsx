import { useEffect, useState } from "react";
import estilos from "./ProdutoDetalhe.module.css";
import { useParams } from "react-router-dom";

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarProduto() {
      try {
        const res = await fetch(`http://localhost:5000/produtos/${id}`);

        if (!res.ok) {
          setErro("Produto não encontrado");
          return;
        }

        const data = await res.json();
        setProduto(data);
      } catch (error) {
        console.error("Erro ao carregar produto:", error);
        setErro("Falha na conexão com o servidor.");
      }
    }

    carregarProduto();
  }, [id]);

  if (erro) {
    return <h2 style={{ textAlign: "center", marginTop: 40 }}>{erro}</h2>;
  }

  if (!produto) {
    return <h2 style={{ textAlign: "center", marginTop: 40 }}>Carregando...</h2>;
  }

  const precoFormatado =
    produto.preco ? Number(produto.preco).toFixed(2) : "0.00";

  return (
    <div className={estilos["produto-detalhe-container"]}>
      <div className={estilos["produto-detalhe-card"]}>
        
        <div className={estilos["produto-detalhe-imagem"]}>
          <img
            src={`http://localhost:5000${produto.imagem}`}
            alt={produto.nome}
            onError={(e) => (e.target.src = "/placeholder.png")}
          />
        </div>

        <div className={estilos["produto-detalhe-info"]}>
          <h1>{produto.nome}</h1>
          <h2>R$ {precoFormatado}</h2>
          <p>{produto.descricao}</p>

          <div className={estilos["produto-detalhe-botoes"]}>
            <button className={estilos["btn-comprar"]}>Comprar Agora</button>
            <button className={estilos["btn-carrinho"]}>
              🛒 Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
