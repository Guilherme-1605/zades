import React, { useState, useEffect, useCallback } from "react";
import api from "../api";
import { useAuth } from "../AuthContext";
import { ActivityIndicator } from "react-native";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Topo from "../components/Topo";

export default function HistoricoPedidos({ navigation }) {
  const { user, token } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPedidos = useCallback(async () => {
    if (!user || !token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await api.get(`/pedidos?usuarioId=${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPedidos(response.data);
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível carregar o histórico de pedidos.');
    } finally {
      setLoading(false);
    }
  }, [user, token]);

  useEffect(() => {
    fetchPedidos();
  }, [fetchPedidos]);

  const renderItem = ({ item: pedido }) => (
    <View style={styles.card}>
      {/* Informações do pedido */}
      <View style={styles.info}>
        <View style={styles.tituloLinha}>
          <Text style={styles.nome}>Pedido #{pedido.id}</Text>
          <Ionicons name="receipt-outline" size={22} color="#d4af37" />
        </View>

        <Text style={styles.preco}>
          {pedido.total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </Text>
        <Text style={styles.descricao}>Itens: {pedido.itens.length}</Text>

        <View style={styles.statusBox}>
          <Ionicons
            name={pedido.status === "ENTREGUE" ? "checkmark-circle" : "time-outline"}
            size={18}
            color={pedido.status === "ENTREGUE" ? "#4CAF50" : "#d4af37"}
            style={{ marginRight: 6 }}
          />
          <Text style={styles.statusTexto}>Status: {pedido.status}</Text>
        </View>

        <TouchableOpacity
          style={styles.botaoComprar}
          onPress={() => navigation.navigate("AndamentoPedido", { pedidoId: pedido.id })}
        >
          <Text style={styles.textoBotao}>Ver Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Topo navigation={navigation} />
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.navigate("Perfil")}
      >
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Histórico de Pedidos</Text>

	      {loading ? (
	        <ActivityIndicator size="large" color="#d4af37" style={{ marginTop: 50 }} />
	      ) : pedidos.length === 0 ? (
	        <Text style={styles.vazio}>Você ainda não fez nenhum pedido 🛍️</Text>
	      ) : (
	        <FlatList
	          data={pedidos}
	          keyExtractor={(item) => item.id.toString()}
	          renderItem={renderItem}
	          contentContainerStyle={{ paddingBottom: 30 }}
	        />
	      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e9e9e9ff",
    padding:5,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginVertical: 20,
    color: "#111",
    fontFamily: "serif",
  },
  backText: {
    color: "#000",
    fontSize: 16,
    marginTop: 5,
    marginLeft: 5,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    elevation: 3,
  },
  imagem: {
    width: 100,
    height: 130,
    borderRadius: 12,
    marginRight: 12,
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
  },
  tituloLinha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  preco: {
    color: "#d4af37",
    fontWeight: "600",
    marginBottom: 6,
  },
  descricao: {
    fontSize: 13,
    color: "#444",
    marginBottom: 8,
  },
  statusBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  statusTexto: {
    fontSize: 13,
    color: "#333",
  },
  botaoComprar: {
    backgroundColor: "#d4af37",
    paddingVertical: 8,
    borderRadius: 25,
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 25,
  },
  textoBotao: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 14,
  },
  backBtn: {
    alignSelf: "flex-start",
    marginTop: 5,
    marginBottom: -10,
  },
  backText: {
    color: "#000",
    fontSize: 16,
  },
  vazio: {
    textAlign: "center",
    fontSize: 18,
    color: "#555",
    marginTop: 50,
  },
});
