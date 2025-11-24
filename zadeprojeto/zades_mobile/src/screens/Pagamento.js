import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function Pagamento() {
  const navigation = useNavigation();
  const [metodo, setMetodo] = useState("");

  const finalizarPagamento = () => {
    if (!metodo) {
      Alert.alert("Atenção", "Selecione um método de pagamento!");
      return;
    }
    navigation.navigate("AndamentoPedido"); // precisa estar registrado nas rotas
  };

  return (
    <View style={styles.container}>
      <Topo />
      <View style={styles.content}>
        <Text style={styles.titulo}>Pagamento</Text>

        <View style={styles.caixa}>
          <Text style={styles.subtitulo}>Escolha o método de pagamento:</Text>

          <View style={styles.opcoes}>
            <TouchableOpacity
              style={[
                styles.opcao,
                metodo === "cartao" && styles.opcaoSelecionada,
              ]}
              onPress={() => setMetodo("cartao")}
            >
              <Text style={styles.icone}>💳</Text>
              <Text style={styles.textoOpcao}>Cartão de Crédito</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.opcao, metodo === "pix" && styles.opcaoSelecionada]}
              onPress={() => setMetodo("pix")}
            >
              <Text style={styles.icone}>⚡</Text>
              <Text style={styles.textoOpcao}>PIX</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.opcao,
                metodo === "boleto" && styles.opcaoSelecionada,
              ]}
              onPress={() => setMetodo("boleto")}
            >
              <Text style={styles.icone}>🧾</Text>
              <Text style={styles.textoOpcao}>Boleto Bancário</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('AndamentoPedido')}>
            <Text style={styles.textoBotao}>Pagar Agora</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    alignItems: "center",
    padding: 20,
    flex: 1,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "700",
    marginVertical: 30,
    color: "#111",
  },
  caixa: {
    backgroundColor: "#fafafa",
    borderRadius: 12,
    padding: 25,
    width: "100%",
    maxWidth: 380,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  opcoes: {
    marginTop: 20,
    marginBottom: 25,
    gap: 15,
  },
  opcao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 12,
  },
  opcaoSelecionada: {
    backgroundColor: "#d4af37",
  },
  icone: {
    fontSize: 22,
    marginRight: 10,
  },
  textoOpcao: {
    fontSize: 16,
    color: "#222",
    fontWeight: "500",
  },
  botao: {
    backgroundColor: "#d4af37",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  textoBotao: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
});
