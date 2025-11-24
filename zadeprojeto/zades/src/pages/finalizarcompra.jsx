import { useState, useEffect } from "react";
import estilos from "./FinalizarCompra.module.css";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function FinalizarCompra() {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);
  const [endereco, setEndereco] = useState({
    rua: "",
    bairro: "",
    cidade: "",
    estado: "",
    cep: "",
  });
  const [editando, setEditando] = useState(false);
  const [novoEndereco, setNovoEndereco] = useState({ ...endereco });

  // ✅ Carrega os itens do carrinho do backend
  useEffect(() => {
    const fetchCarrinho = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/carrinho");
        setProdutos(response.data.itens || []);
      } catch (error) {
        console.error("Erro ao carregar o carrinho:", error);
      }
    };
    fetchCarrinho();
  }, []);

  // ✅ Pega o endereço salvo do usuário (exemplo)
  useEffect(() => {
    const fetchEndereco = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/usuario/endereco");
        setEndereco(response.data);
        setNovoEndereco(response.data);
      } catch (error) {
        console.error("Erro ao carregar endereço:", error);
      }
    };
    fetchEndereco();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNovoEndereco((prev) => ({ ...prev, [name]: value }));
  };

  const salvarEndereco = async () => {
    try {
      await axios.put("http://localhost:5000/api/usuario/endereco", novoEndereco);
      setEndereco(novoEndereco);
      setEditando(false);
    } catch (error) {
      console.error("Erro ao salvar endereço:", error);
    }
  };

  const calcularTotal = () => {
    return produtos.reduce((acc, p) => acc + (p.preco || 0), 0);
  };

  return (
    <>
      <Topo />
      <div className={estilos.container}>
        <h1 className={estilos.titulo}>Finalizar Compra</h1>
        <p className={estilos.subtitulo}>
          Revise seus itens e complete sua compra
        </p>

        <div className={estilos.areaPrincipal}>
          {/* Lista de Itens */}
          <div className={estilos.itens}>
            <h2 className={estilos.tituloSessao}>
              Seus itens ({produtos.length})
            </h2>

            {produtos.length === 0 && <p>Seu carrinho está vazio.</p>}

            {produtos.map((p) => (
              <div key={p.id} className={estilos.item}>
                <img
                  src={p.imagemUrl || "../../noimage.jpg"}
                  alt={p.nome}
                  className={estilos.imgProduto}
                />
                <div className={estilos.infoProduto}>
                  <h3>{p.nome}</h3>
                  <p>{p.descricao}</p>
                  <div className={estilos.controles}>
                    <div className={estilos.quantidade}>
                      <button>-</button>
                      <span>{p.quantidade || 1}</span>
                      <button>+</button>
                    </div>
                    <button className={estilos.remover}>Remover</button>
                  </div>
                </div>
                <p className={estilos.preco}>R$ {p.preco?.toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Resumo */}
          <div className={estilos.resumo}>
            <h2 className={estilos.tituloResumo}>Resumo do Pedido</h2>
            <div className={estilos.linha}>
              <span>Subtotal:</span>
              <span>R$ {calcularTotal().toFixed(2)}</span>
            </div>
            <div className={estilos.linha}>
              <span>Frete:</span>
              <span>R$ 0,00</span>
            </div>
            <hr />
            <div className={estilos.total}>
              <span>Total:</span>
              <strong>R$ {calcularTotal().toFixed(2)}</strong>
            </div>

            <p className={estilos.freteGratis}>
              Frete Grátis para compras acima de R$300
            </p>

            <button
              className={estilos.botaoComprar}
              onClick={() => navigate("/pagamento")}
            >
              Formas de Pagamento
            </button>
          </div>
        </div>

        {/* Endereço */}
        <div className={estilos.endereco}>
          <h3>
            <span className={estilos.icone}>📍</span> Endereço de Entrega
          </h3>

          {!editando ? (
            <>
              <p>
                {endereco.rua}
                <br />
                Bairro {endereco.bairro}, {endereco.cidade} - {endereco.estado}
                <br />
                CEP: {endereco.cep}
              </p>
              <button
                className={estilos.linkEndereco}
                onClick={() => setEditando(true)}
              >
                Alterar Endereço
              </button>
            </>
          ) : (
            <div className={estilos.formEndereco}>
              <input
                type="text"
                name="rua"
                value={novoEndereco.rua}
                onChange={handleChange}
                placeholder="Rua e número"
              />
              <input
                type="text"
                name="bairro"
                value={novoEndereco.bairro}
                onChange={handleChange}
                placeholder="Bairro"
              />
              <input
                type="text"
                name="cidade"
                value={novoEndereco.cidade}
                onChange={handleChange}
                placeholder="Cidade"
              />
              <input
                type="text"
                name="estado"
                value={novoEndereco.estado}
                onChange={handleChange}
                placeholder="Estado"
              />
              <input
                type="text"
                name="cep"
                value={novoEndereco.cep}
                onChange={handleChange}
                placeholder="CEP"
              />
              <div className={estilos.botoesEndereco}>
                <button onClick={salvarEndereco} className={estilos.botaoSalvar}>
                  Salvar
                </button>
                <button
                  onClick={() => setEditando(false)}
                  className={estilos.botaoCancelar}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info adicional */}
        <div className={estilos.infoExtra}>
          <p>Compra 100% Segura</p>
          <p>Entrega em até 7 dias úteis</p>
          <p>30 dias para trocas e devoluções</p>
        </div>
      </div>
      <Footer />
    </>
  );
}
