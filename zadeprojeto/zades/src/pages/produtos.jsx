import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import estilos from "./Produtos.module.css";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

export default function Produtos() {
  const navigate = useNavigate();
  const backendURL = "http://localhost:5000";

  // estado principal
  const [produtosRaw, setProdutosRaw] = useState([]); // lista vindo do backend
  const [categorias, setCategorias] = useState([]); // [{nome, itens: [...]}, ...]
  const [curtidos, setCurtidos] = useState([]);
  const [loading, setLoading] = useState(true);

  // refs dinâmicos para carrosséis por categoria
  const carrosselRefs = useRef({}); // { [categoriaNome]: HTMLElement }
  const setCarrosselRef = (nome) => (el) => {
    carrosselRefs.current[nome] = el;
  };

  // controle de hover/pause por categoria
  const [pausedCategorias, setPausedCategorias] = useState({}); // { [nome]: boolean }
  const [hoveredCard, setHoveredCard] = useState(null); // id do card com zoom

  // configuração do auto-scroll
  const AUTO_SCROLL_MS = 3000; // tempo entre scrolls
  const SCROLL_PIXELS = 320; // quanto rola por passo (ajuste conforme seu CSS)

  // DADOS MOCK (usado se backend cair)
  const MOCK = [
    {
      id: 1,
      nome: "Blazer Elegance",
      preco: 390.0,
      imagem: "/uploads/blazer1.jpg",
      categoria: { id: 1, nome: "blazers" },
    },
    {
      id: 2,
      nome: "Blazer Classic",
      preco: 380.0,
      imagem: "/uploads/blazer2.jpg",
      categoria: { id: 1, nome: "blazers" },
    },
    {
      id: 4,
      nome: "Camisa Seda",
      preco: 260.0,
      imagem: "/uploads/camisas1.jpg",
      categoria: { id: 2, nome: "camisas" },
    },
    {
      id: 7,
      nome: "Vestido Noite",
      preco: 520.0,
      imagem: "/uploads/vestido1.jpg",
      categoria: { id: 3, nome: "vestidos" },
    },
    {
      id: 10,
      nome: "Colar Dourado",
      preco: 480.0,
      imagem: "/uploads/joias1.jpg",
      categoria: { id: 4, nome: "joias" },
    },
  ];

  // --- FETCH produtos e agrupamento por categoria ---
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetch(`${backendURL}/produtos`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Erro ao buscar produtos");
        return await res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setProdutosRaw(data);
      })
      .catch((err) => {
        console.warn("Falha ao buscar produtos, usando mock.", err);
        if (mounted) setProdutosRaw(MOCK);
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  // agrupa produtosRaw em categorias sempre que produtosRaw mudar
  useEffect(() => {
    const map = new Map();

    produtosRaw.forEach((p) => {
      // tenta extrair o nome da categoria de várias formas possíveis
      const catNome =
        (p.categoria && (p.categoria.nome || p.categoria)) ||
        (p.categoriaNome) ||
        (p.categoriaId ? `categoria-${p.categoriaId}` : "Outros");

      const nome = String(catNome).toLowerCase();

      if (!map.has(nome)) map.set(nome, []);
      map.get(nome).push(p);
    });

    const arr = Array.from(map.entries()).map(([nome, itens]) => ({
      nome,
      itens,
    }));

    // opcional: ordenar categorias por um array preferencial (blazers, camisas, vestidos, joias)
    const prioridade = ["blazers", "camisas", "vestidos", "joias"];
    arr.sort((a, b) => {
      const ia = prioridade.indexOf(a.nome);
      const ib = prioridade.indexOf(b.nome);
      if (ia === -1 && ib === -1) return a.nome.localeCompare(b.nome);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

    setCategorias(arr);
  }, [produtosRaw]);

  // --- Auto-scroll: cria intervalos para cada categoria (limpa no unmount) ---
  useEffect(() => {
    const timers = [];

    categorias.forEach((cat) => {
      const nome = cat.nome;
      const tick = () => {
        const el = carrosselRefs.current[nome];
        if (!el) return;
        if (pausedCategorias[nome]) return;
        // scroll suave
        el.scrollBy({ left: SCROLL_PIXELS, behavior: "smooth" });
        // se alcançou o fim, volta pro início suave
        // (checar próximo: se scrollLeft + clientWidth >= scrollWidth - smallDelta)
        setTimeout(() => {
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
            // reset para 0 com transição instantânea (sem behavior porque queremos "loop")
            el.scrollTo({ left: 0, behavior: "smooth" });
          }
        }, 500);
      };

      const id = setInterval(tick, AUTO_SCROLL_MS);
      timers.push(id);
    });

    return () => timers.forEach((t) => clearInterval(t));
    // re-cria sempre que categorias ou pausedCategorias mudarem
  }, [categorias, pausedCategorias]);

  // --- helpers ---
  const formatImgSrc = (imagem) => {
    if (!imagem) return "https://via.placeholder.com/300";
    if (typeof imagem !== "string") return "https://via.placeholder.com/300";
    return imagem.startsWith("http") ? imagem : `${backendURL}${imagem}`;
  };

  const curtirProduto = (id) => {
    setCurtidos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const scroll = (categoriaNome, direction) => {
    const el = carrosselRefs.current[categoriaNome];
    if (!el) return;
    const amount = direction === "left" ? -SCROLL_PIXELS : SCROLL_PIXELS;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  const onCarrosselMouseEnter = (nome) => {
    setPausedCategorias((p) => ({ ...p, [nome]: true }));
  };
  const onCarrosselMouseLeave = (nome) => {
    setPausedCategorias((p) => ({ ...p, [nome]: false }));
  };

  // --- render ---
  if (loading) {
    return (
      <>
        <Topo />
        <div className={estilos.container}>
          <section className={estilos.hero}>
            <div className={estilos.overlay}></div>
            <div className={estilos.textoHero}>
              <h1>Nova Coleção Zade’s</h1>
              <p>Carregando produtos…</p>
            </div>
          </section>
          <p style={{ textAlign: "center", margin: 40 }}>Carregando produtos...</p>
        </div>
        <Footer />
      </>
    );
  }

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

        {/* CADA CATEGORIA */}
        {categorias.map((cat) => (
          <section key={cat.nome} className={estilos.secao}>
            <div className={estilos.titulos}>
              <h2>{cat.nome.charAt(0).toUpperCase() + cat.nome.slice(1)}</h2>
              <p>
                {cat.nome === "blazers" &&
                  "Peças que unem estrutura e estilo para qualquer ocasião."}
                {cat.nome === "camisas" &&
                  "Versatilidade e elegância com toque de modernidade."}
                {cat.nome === "vestidos" &&
                  "Fluidez e charme para momentos inesquecíveis."}
                {cat.nome === "joias" &&
                  "Toque final de luxo para qualquer look."}
                {!["blazers", "camisas", "vestidos", "joias"].includes(cat.nome) &&
                  `Coleção ${cat.nome}`}
              </p>
            </div>

            {/* botões laterais */}
            <button
              className={`${estilos.seta} ${estilos.esquerda}`}
              onClick={() => scroll(cat.nome, "left")}
              aria-label={`rolar ${cat.nome} para esquerda`}
            >
              ⟵
            </button>
            <button
              className={`${estilos.seta} ${estilos.direita}`}
              onClick={() => scroll(cat.nome, "right")}
              aria-label={`rolar ${cat.nome} para direita`}
            >
              ⟶
            </button>

            {/* carrossel */}
            <div
              className={estilos.carrossel}
              ref={setCarrosselRef(cat.nome)}
              onMouseEnter={() => onCarrosselMouseEnter(cat.nome)}
              onMouseLeave={() => onCarrosselMouseLeave(cat.nome)}
              style={{ overflowX: "auto", scrollBehavior: "smooth" }}
            >
              {cat.itens.map((produto) => {
                const imgSrc = formatImgSrc(produto.imagem || produto.foto || produto.img);
                const preco =
                  typeof produto.preco === "number"
                    ? `R$ ${produto.preco.toFixed(2)}`
                    : produto.preco ?? "";

                return (
                  <div
                    key={produto.id}
                    className={estilos.cardProduto}
                    onClick={() => navigate(`/produto/${produto.id}`, { state: produto })}
                    onMouseEnter={() => setHoveredCard(produto.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{
                      // zoom suave ao passar o mouse
                      transform: hoveredCard === produto.id ? "scale(1.03)" : "scale(1)",
                      transition: "transform 220ms ease",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <div className={estilos.imagemContainer}>
                      <img src={imgSrc} alt={produto.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />

                      <button
                        className={estilos.botaoCurtir}
                        onClick={(e) => {
                          e.stopPropagation();
                          curtirProduto(produto.id);
                        }}
                        aria-label={curtidos.includes(produto.id) ? "Remover curtida" : "Curtir"}
                      >
                        {curtidos.includes(produto.id) ? (
                          <AiFillHeart className={estilos.iconeCurtirPreenchido} />
                        ) : (
                          <AiOutlineHeart className={estilos.iconeCurtir} />
                        )}
                      </button>
                    </div>

                    <h3 style={{ marginTop: 12 }}>{produto.nome}</h3>
                    <p className={estilos.preco}>{preco}</p>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {/* se não houver produtos */}
        {categorias.length === 0 && (
          <div style={{ padding: 40, textAlign: "center" }}>Nenhum produto encontrado.</div>
        )}
      </div>
      <Footer />
    </>
  );
}
