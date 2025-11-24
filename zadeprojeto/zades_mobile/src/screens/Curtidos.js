import React, { useState, useEffect, useCallback } from 'react';
import api from '../api';
import { useAuth } from '../AuthContext';
import { ActivityIndicator } from 'react-native';
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { FontAwesome } from "@expo/vector-icons";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function Curtidos({ navigation }) {
  const { user, token } = useAuth();
  const [curtidas, setCurtidas] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCurtidas = useCallback(async () => {
    if (!user || !token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await api.get(`/curtidas/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCurtidas(response.data);
    } catch (error) {
      console.error('Erro ao buscar curtidas:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível carregar os produtos curtidos.');
    } finally {
      setLoading(false);
    }
  }, [user, token]);

  useEffect(() => {
    fetchCurtidas();
  }, [fetchCurtidas]);

  const descurtirProduto = async (produtoId) => {
    try {
      await api.delete(`/curtidas`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { usuarioId: user.id, produtoId },
      });
      fetchCurtidas(); // Recarrega a lista
    } catch (error) {
      console.error('Erro ao descurtir produto:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível remover o produto da lista de curtidos.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FAF9F7" }}>
      <Topo navigation={navigation} />

      <View style={estilos.container}>
        
        <Text style={estilos.titulo}>Meus Curtidos</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#d4af37" style={{ marginTop: 50 }} />
        ) : curtidas.length === 0 ? (
          <Text style={estilos.semProdutos}>Nenhum produto curtido no momento 💔</Text>
        ) : (
          <FlatList
            data={curtidas}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={estilos.grid}
            renderItem={({ item }) => (
              <View style={estilos.cardProduto}>
                <TouchableOpacity
                  style={estilos.botaoCurtir}
                  onPress={() => descurtirProduto(item.produtoId)}
                >
                  <FontAwesome name="heart" size={26} color="#d63939" style={estilos.iconeCurtirPreenchido} />
                </TouchableOpacity>

                <Image source={{ uri: `https://5000-ihesiclcsxywssmj63w53-47fe4498.manusvm.computer/uploads/${item.produto.imagem}` }} style={estilos.imgProduto} resizeMode="cover" />
                <Text style={estilos.nomeProduto}>{item.produto.nome}</Text>
                <Text style={estilos.preco}>R$ {item.produto.preco.toFixed(2).replace('.', ',')}</Text>
              </View>
            )}
          />
        )}
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 90,
    alignItems: "center",
  },
  titulo: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 26,
    color: "#1e1e1e",
    textAlign: "center",
    textTransform: "uppercase",
    marginTop: 40,
    marginBottom: 35,
  },
  grid: {
    justifyContent: "center",
    paddingBottom: 60,
  },
  cardProduto: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    margin: 10,
    width: 160,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    position: "relative",
  },
  imgProduto: {
    width: "100%",
    height: 160,
    borderBottomWidth: 2,
    borderBottomColor: "#d4af37",
  },
  nomeProduto: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 8,
  },
  preco: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 12,
  },
  botaoCurtir: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
  },
  iconeCurtirPreenchido: {
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  semProdutos: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginTop: 40,
  },
});
