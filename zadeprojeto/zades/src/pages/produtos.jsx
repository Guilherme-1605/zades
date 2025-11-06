import { useNavigate } from "react-router-dom";
import estilos from "./Produtos.module.css";
import Topo from "../components/Topo";
import { useRef, useState } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

export default function Produtos() {
  const navigate = useNavigate();
  const [curtidos, setCurtidos] = useState([]);

  const carrosselRefs = {
    blazers: useRef(null),
    camisas: useRef(null),
    vestidos: useRef(null),
    joias: useRef(null),
  };

  const produtos = {
    blazers: [
      { id: 1, nome: "Blazer Elegance", preco: "R$390,00", img: "../../../blazer1.jpg" },
      { id: 2, nome: "Blazer Ivory", preco: "R$410,00", img: "../../../blazer2.jpg" },
      { id: 3, nome: "Blazer Classic", preco: "R$380,00", img: "../../../blazer4.jpg" },
    ],
    camisas: [
      { id: 4, nome: "Camisa Seda", preco: "R$260,00", img: "../../../camisas1.jpg" },
      { id: 5, nome: "Camisa Pérola", preco: "R$280,00", img: "../../../camisas2.jpg" },
      { id: 6, nome: "Camisa Drapeada", preco: "R$300,00", img: "../../../camisas3.jpg" },
    ],
    vestidos: [
      { id: 7, nome: "Vestido Noite", preco: "R$520,00", img: "../../../vestido1.jpg" },
      { id: 8, nome: "Vestido Seda", preco: "R$580,00", img: "../../../vestido2.jpg" },
      { id: 9, nome: "Vestido Champagne", preco: "R$620,00", img: "../../../vestido1.jpg" },
    ],
    joias: [
      { id: 10, nome: "Colar Dourado", preco: "R$480,00", img: "../../../joias1.jpg" },
      { id: 11, nome: "Brinco Pérola", preco: "R$350,00", img: "../../../joias2.jpg" },
      { id: 12, nome: "Pulseira Elegance", preco: "R$520,00", img: "../../../joias3.jpg" },
    ],
  };

  const curtirProduto = (produto) => {
    if (curtidos.includes(produto.id)) {
      setCurtidos(curtidos.filter((id) => id !== produto.id));
    } else {
      setCurtidos([...curtidos, produto.id]);
    }
  };

  const scroll = (categoria, direction) => {
    const ref = carrosselRefs[categoria];
    if (ref.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <>
      <Topo />
      <div className={estilos.container}>
        {/* HERO */}
        <section className={estilos.hero}>
          <div className={estilos.overlay}></div>
          <div className={estilos.textoHero}>
            <h1>Nova Coleção Zade’s</h1>
            <p>Luxo, sofisticação e elegância em cada detalhe.</p>
            <button className={estilos.botaoHero}>Explorar Coleção</button>
          </div>
        </section>

        {/* SEÇÕES DE PRODUTOS */}
        {Object.entries(produtos).map(([categoria, itens]) => (
          <section key={categoria} className={estilos.secao}>
            <div className={estilos.titulos}>
              <h2>{categoria.charAt(0).toUpperCase() + categoria.slice(1)}</h2>
              <p>
                {categoria === "blazers" &&
                  "Peças que unem estrutura e estilo para qualquer ocasião."}
                {categoria === "camisas" &&
                  "Versatilidade e elegância com toque de modernidade."}
                {categoria === "vestidos" &&
                  "Fluidez e charme para momentos inesquecíveis."}
                {categoria === "joias" &&
                  "Toque final de luxo para qualquer look."}
              </p>
            </div>

            {/* Botões laterais */}
            <button
              className={`${estilos.seta} ${estilos.esquerda}`}
              onClick={() => scroll(categoria, "left")}
            >
              ⟵
            </button>
            <button
              className={`${estilos.seta} ${estilos.direita}`}
              onClick={() => scroll(categoria, "right")}
            >
              ⟶
            </button>

            {/* Carrossel */}
            <div className={estilos.carrossel} ref={carrosselRefs[categoria]}>
              {itens.map((produto) => (
                <div
                  key={produto.id}
                  className={estilos.cardProduto}
                  onClick={() => navigate(`/produto/${produto.id}`, { state: produto })}
                >
                  <div className={estilos.imagemContainer}>
                    <img src={produto.img} alt={produto.nome} />

                    <button
                      className={estilos.botaoCurtir}
                      onClick={(e) => {
                        e.stopPropagation(); // bloqueia o click do card
                        curtirProduto(produto);
                      }}
                    >
                      {curtidos.includes(produto.id) ? (
                        <AiFillHeart className={estilos.iconeCurtirPreenchido} />
                      ) : (
                        <AiOutlineHeart className={estilos.iconeCurtir} />
                      )}
                    </button>
                  </div>
                  <h3>{produto.nome}</h3>
                  <p className={estilos.preco}>{produto.preco}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* FOOTER */}
        <footer className={estilos.footer}>
          <div>
            <h4>Zade’s</h4>
            <p>Moda com autenticidade e elegância.</p>
            <p>© 2025 Zade’s Store</p>
          </div>

          <div>
            <h4>Institucional</h4>
            <p>Sobre Nós</p>
            <p>Contato</p>
            <p>Política de Privacidade</p>
          </div>

          <div>
            <h4>Redes Sociais</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <button className={estilos.botaoHero}>Siga-nos</button>
          </div>
        </footer>
      </div>
    </>
  );
}
