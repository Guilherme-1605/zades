import { useState } from "react";
import estilos from "./FinalizarCompra.module.css";
import Topo from "../components/Topo";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";

export default function FinalizarCompra() {

   const navigate = useNavigate();
  const produtos = [
    {
      id: 1,
      nome: "Blazer",
      preco: "R$250,00",
      imagem: "../../blazer1.jpg",
      descricao: "Blazer Bege de Botões, Feminino, Tam M",
    },
    {
      id: 2,
      nome: "Calça Pantalona",
      preco: "R$250,00",
      imagem: "../../calca1.jpg",
      descricao: "Calça Pantalona Azul Claro, Tam M",
    },
  ];

  // Estado para o endereço e edição
  const [endereco, setEndereco] = useState({
    rua: "Rua Exemplo, 123",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01234-567",
  });

  const [editando, setEditando] = useState(false);

  // Estado temporário para os campos do formulário
  const [novoEndereco, setNovoEndereco] = useState({ ...endereco });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNovoEndereco((prev) => ({ ...prev, [name]: value }));
  };

  const salvarEndereco = () => {
    setEndereco(novoEndereco);
    setEditando(false);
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

            {produtos.map((p) => (
              <div key={p.id} className={estilos.item}>
                <img
                  src={p.imagem}
                  alt={p.nome}
                  className={estilos.imgProduto}
                />
                <div className={estilos.infoProduto}>
                  <h3>{p.nome}</h3>
                  <p>{p.descricao}</p>
                  <div className={estilos.controles}>
                    <div className={estilos.quantidade}>
                      <button>-</button>
                      <span>1</span>
                      <button>+</button>
                    </div>
                    <button className={estilos.remover}>Remover</button>
                  </div>
                </div>
                <p className={estilos.preco}>{p.preco}</p>
              </div>
            ))}
          </div>

          {/* Resumo */}
          <div className={estilos.resumo}>
            <h2 className={estilos.tituloResumo}>Resumo do Pedido</h2>
            <div className={estilos.linha}>
              <span>Subtotal:</span>
              <span>R$500,00</span>
            </div>
            <div className={estilos.linha}>
              <span>Frete:</span>
              <span>R$0,00</span>
            </div>
            <hr />
            <div className={estilos.total}>
              <span>Total:</span>
              <strong>R$500,00</strong>
            </div>

            <p className={estilos.freteGratis}>
              Frete Grátis para compras acima de R$300
            </p>

         
            <button className={estilos.botaoComprar}>
               <Link className={estilos.botao} to="/pagamento">Formas de Pagamento</Link>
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