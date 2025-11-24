import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet } from "react-native";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function FinalizarCompra({ navigation }) {
  const produtos = [
    {
      id: 1,
      nome: "Blazer",
      preco: "R$250,00",
      imagem: require("../../assets/blazer1.jpg"),
      descricao: "Blazer Bege de Botões, Feminino, Tam M",
    },
    {
      id: 2,
      nome: "Calça Pantalona",
      preco: "R$250,00",
      imagem: require("../../assets/calca1.jpg"),
      descricao: "Calça Pantalona Azul Claro, Tam M",
    },
  ];

  const [endereco, setEndereco] = useState({
    rua: "Rua Exemplo, 123",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01234-567",
  });

  const [editando, setEditando] = useState(false);
  const [novoEndereco, setNovoEndereco] = useState({ ...endereco });

  const handleChange = (campo, valor) => {
    setNovoEndereco((prev) => ({ ...prev, [campo]: valor }));
  };

  const salvarEndereco = () => {
    setEndereco(novoEndereco);
    setEditando(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#faf9f7" }}>
      <Topo navigation={navigation} />
      <ScrollView contentContainerStyle={estilos.container}>
        {/* ===== Título ===== */}
        <Text style={estilos.titulo}>Finalizar Compra</Text>
        <Text style={estilos.subtitulo}>Revise seus itens e complete sua compra</Text>

        {/* ===== Lista de Itens ===== */}
        <View style={estilos.itens}>
          <Text style={estilos.tituloSessao}>Seus itens ({produtos.length})</Text>
          {produtos.map((p) => (
            <View key={p.id} style={estilos.item}>
              <Image source={p.imagem} style={estilos.imgProduto} />
              <View style={estilos.infoProduto}>
                <Text style={estilos.nomeProduto}>{p.nome}</Text>
                <Text style={estilos.descricao}>{p.descricao}</Text>
                <View style={estilos.controles}>
                  <View style={estilos.quantidade}>
                    <TouchableOpacity><Text style={estilos.btnQtd}>-</Text></TouchableOpacity>
                    <Text style={estilos.valorQtd}>1</Text>
                    <TouchableOpacity><Text style={estilos.btnQtd}>+</Text></TouchableOpacity>
                  </View>
                  <TouchableOpacity><Text style={estilos.remover}>Remover</Text></TouchableOpacity>
                </View>
              </View>
              <Text style={estilos.preco}>{p.preco}</Text>
            </View>
          ))}
        </View>

        {/* ===== Resumo ===== */}
        <View style={estilos.resumo}>
          <Text style={estilos.tituloResumo}>Resumo do Pedido</Text>
          <View style={estilos.linha}>
            <Text>Subtotal:</Text>
            <Text>R$500,00</Text>
          </View>
          <View style={estilos.linha}>
            <Text>Frete:</Text>
            <Text>R$0,00</Text>
          </View>
          <View style={estilos.linha}>
            <Text style={estilos.totalTexto}>Total:</Text>
            <Text style={estilos.totalValor}>R$500,00</Text>
          </View>
          <Text style={estilos.freteGratis}>Frete Grátis para compras acima de R$300</Text>
          <TouchableOpacity style={estilos.botaoComprar} onPress={() => navigation.navigate("Pagamento")}>
            <Text style={estilos.textoBotao}>Formas de Pagamento</Text>
          </TouchableOpacity>
        </View>

        {/* ===== Endereço ===== */}
        <View style={estilos.endereco}>
          <Text style={estilos.subTituloEndereco}>📍 Endereço de Entrega</Text>
          {!editando ? (
            <>
              <Text style={estilos.textoEndereco}>
                {endereco.rua}{"\n"}
                Bairro {endereco.bairro}, {endereco.cidade} - {endereco.estado}{"\n"}
                CEP: {endereco.cep}
              </Text>
              <TouchableOpacity onPress={() => setEditando(true)}>
                <Text style={estilos.linkEditar}>Alterar Endereço</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={estilos.formEndereco}>
              {Object.keys(novoEndereco).map((campo) => (
                <TextInput
                  key={campo}
                  value={novoEndereco[campo]}
                  onChangeText={(valor) => handleChange(campo, valor)}
                  placeholder={campo.charAt(0).toUpperCase() + campo.slice(1)}
                  style={estilos.input}
                />
              ))}
              <View style={estilos.botoesEndereco}>
                <TouchableOpacity onPress={salvarEndereco} style={estilos.botaoSalvar}>
                  <Text style={estilos.textoSalvar}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setEditando(false)} style={estilos.botaoCancelar}>
                  <Text style={estilos.textoCancelar}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* ===== Info Extra ===== */}
        <View style={estilos.infoExtra}>
          <Text>Compra 100% Segura</Text>
          <Text>Entrega em até 7 dias úteis</Text>
          <Text>30 dias para trocas e devoluções</Text>
        </View>
      </ScrollView>

    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    color: "#222",
    marginTop: 20,
  },
  subtitulo: {
    textAlign: "center",
    color: "#666",
    marginBottom: 25,
  },
  itens: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 25,
  },
  tituloSessao: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 10,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 12,
  },
  imgProduto: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  infoProduto: {
    flex: 1,
    marginLeft: 12,
  },
  nomeProduto: {
    fontWeight: "600",
  },
  descricao: {
    fontSize: 12,
    color: "#666",
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    justifyContent: "space-between",
  },
  quantidade: {
    flexDirection: "row",
    backgroundColor: "#f3f3f3",
    borderRadius: 6,
    alignItems: "center",
  },
  btnQtd: {
    paddingHorizontal: 10,
    fontSize: 18,
    color: "#222",
  },
  valorQtd: {
    paddingHorizontal: 8,
    fontWeight: "500",
  },
  remover: {
    color: "#d9534f",
    fontWeight: "500",
  },
  preco: {
    fontWeight: "600",
    color: "#333",
    minWidth: 80,
    textAlign: "right",
  },
  resumo: {
    backgroundColor: "#fafafa",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  tituloResumo: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  totalTexto: {
    fontWeight: "600",
    fontSize: 15,
  },
  totalValor: {
    fontWeight: "700",
    fontSize: 15,
  },
  freteGratis: {
    textAlign: "center",
    color: "#27ae60",
    marginTop: 6,
    marginBottom: 10,
  },
  botaoComprar: {
    backgroundColor: "#222",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  textoBotao: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
  endereco: {
    marginTop: 30,
  },
  subTituloEndereco: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  textoEndereco: {
    color: "#555",
    lineHeight: 20,
  },
  linkEditar: {
    color: "#d4af37",
    marginTop: 8,
    fontWeight: "500",
  },
  formEndereco: {
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  botoesEndereco: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  botaoSalvar: {
    backgroundColor: "#d4af37",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  botaoCancelar: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  textoSalvar: {
    fontWeight: "500",
    color: "#000",
  },
  textoCancelar: {
    fontWeight: "500",
    color: "#333",
  },
  infoExtra: {
    marginTop: 40,
    alignItems: "center",
  },
});
