import React from "react";
import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import Topo from "../components/Topo";

export default function AndamentoPedido() {
  // Etapa atual (1 a 4)
  const etapaAtual = 3;

  // Dados do pedido (exemplo)
  const pedido = {
    numero: "PED123456BR",
    produto: "Tênis Esportivo Masculino Nike Revolution 6",
    imagem:
      "https://images.unsplash.com/photo-1606813902787-5cc0d1e31b40?auto=format&fit=crop&w=600&q=60",
    valor: "R$ 279,90",
    previsao: "15/11/2025",
  };

  const etapas = [
    { nome: "Pedido Recebido", icone: "clipboard-list" },
    { nome: "Em Separação", icone: "box-open" },
    { nome: "Enviado", icone: "truck" },
    { nome: "Entregue", icone: "check-circle" },
  ];

  return (
    <View style={estilos.container}>
        <Topo navigation={navigation} />
      <ScrollView contentContainerStyle={estilos.scroll}>
        <Text style={estilos.titulo}>Andamento do Pedido</Text>

        {/* Informações do Pedido */}
        <View style={estilos.cardPedido}>
          <View style={estilos.topoPedido}>
            <Text style={estilos.numeroPedido}>Pedido: {pedido.numero}</Text>
            <Text style={estilos.statusAtivo}>
              {etapas[etapaAtual - 1].nome}
            </Text>
          </View>

          <View style={estilos.infoProduto}>
            <Image source={{ uri: pedido.imagem }} style={estilos.imagem} />
            <View style={estilos.detalhesProduto}>
              <Text style={estilos.nomeProduto}>{pedido.produto}</Text>
              <Text style={estilos.valorProduto}>{pedido.valor}</Text>
              <Text style={estilos.previsao}>
                📦 Previsão de entrega: {pedido.previsao}
              </Text>
            </View>
          </View>
        </View>

        {/* Linha de progresso */}
        <View style={estilos.progresso}>
          <View style={estilos.linhaFundo} />
          <View
            style={[
              estilos.linhaProgresso,
              { width: `${(etapaAtual - 1) * 33.3}%` },
            ]}
          />

          <View style={estilos.etapas}>
            {etapas.map((etapa, index) => {
              const ativa = index < etapaAtual;
              return (
                <View key={index} style={estilos.etapa}>
                  <View
                    style={[
                      estilos.iconeContainer,
                      ativa && estilos.iconeAtivo,
                    ]}
                  >
                    <FontAwesome5
                      name={etapa.icone}
                      size={20}
                      color={ativa ? "#fff" : "#666"}
                    />
                  </View>
                  <Text
                    style={[estilos.nomeEtapa, ativa && estilos.nomeAtivo]}
                    numberOfLines={1}
                  >
                    {etapa.nome}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {etapaAtual === 4 && (
          <Text style={estilos.msgFinal}>✅ Pedido entregue com sucesso!</Text>
        )}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    marginBottom: 30,
  },
  // CARD DO PEDIDO
  cardPedido: {
    width: "100%",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  topoPedido: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  numeroPedido: {
    fontSize: 14,
    color: "#555",
    fontWeight: "600",
  },
  statusAtivo: {
    fontSize: 14,
    fontWeight: "700",
    color: "#d4af37",
  },
  infoProduto: {
    flexDirection: "row",
    alignItems: "center",
  },
  imagem: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  detalhesProduto: {
    flex: 1,
  },
  nomeProduto: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  valorProduto: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 4,
  },
  previsao: {
    fontSize: 12,
    color: "#777",
  },

  // PROGRESSO
  progresso: {
    width: "100%",
    maxWidth: 700,
    position: "relative",
  },
  linhaFundo: {
    position: "absolute",
    top: 30,
    left: 0,
    right: 0,
    height: 5,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
  },
  linhaProgresso: {
    position: "absolute",
    top: 30,
    left: 0,
    height: 5,
    backgroundColor: "#d4af37",
    borderRadius: 4,
  },
  etapas: {
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 2,
  },
  etapa: {
    alignItems: "center",
    width: "25%",
  },
  iconeContainer: {
    backgroundColor: "#f0f0f0",
    borderWidth: 3,
    borderColor: "#ccc",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  iconeAtivo: {
    backgroundColor: "#d4af37",
    borderColor: "#d4af37",
    shadowColor: "#d4af37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  nomeEtapa: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    fontWeight: "500",
  },
  nomeAtivo: {
    color: "#000",
  },
  msgFinal: {
    marginTop: 50,
    fontSize: 16,
    color: "#2d7a2d",
    fontWeight: "600",
  },
});
