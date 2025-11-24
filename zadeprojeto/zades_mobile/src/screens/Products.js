import React, { useState, useEffect } from "react";
import api from "../api";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import Topo from "../components/Topo";


export default function Produtos({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [curtidos, setCurtidos] = useState([]);

  useEffect(() => {
    const fetchProdutos = async () => {
      try {
        const response = await api.get("/produtos");
        setProdutos(response.data);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
        // Pode-se adicionar um Alert aqui
      } finally {
        setLoading(false);
      }
    };
    fetchProdutos();
  }, []);

  const curtirProduto = (id) => {
    setCurtidos((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Agrupa os produtos por categoria (mockado, pois a API não retorna categorias)
  // Por enquanto, vamos apenas listar todos os produtos
  const produtosAgrupados = [
    {
      nome: "Todos os Produtos",
      descricao: "Confira todos os produtos disponíveis na loja.",
      produtos: produtos,
    },
  ];

  const renderProduto = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: `https://5000-ihesiclcsxywssmj63w53-47fe4498.manusvm.computer/uploads/${item.imagem}` }} style={styles.image} />
        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => curtirProduto(item.id)}
        >
          <AntDesign
            name={curtidos.includes(item.id) ? "heart" : "hearto"}
            size={24}
            color={curtidos.includes(item.id) ? "#d63939" : "#888"}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.name}>{item.nome}</Text>
      <Text style={styles.price}>{item.preco}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Topo navigation={navigation} />
    
      {loading ? (
        <Text style={styles.loadingText}>Carregando produtos...</Text>
      ) : (
        <>
          {/* CATEGORIAS */}
          {produtosAgrupados.map((cat) => (
            <View key={cat.nome} style={styles.section}>
              <Text style={styles.sectionTitle}>{cat.nome}</Text>
              <Text style={styles.sectionDesc}>{cat.descricao}</Text>

              <FlatList
                data={cat.produtos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderProduto}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16 }}
              />
            </View>
          ))}
        </>
      )}

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7e5cbff",
  },
  hero: {
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#ffffffff",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#d4af37",
    fontFamily: "serif",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginVertical: 10,
    width: "80%",
  },
  heroButton: {
    backgroundColor: "#d4af37",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 10,
  },
  heroButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  section: {
    marginVertical: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 14,
    width: 200,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 230,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  likeButton: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 10,
  },
  price: {
    fontSize: 15,
    textAlign: "center",
    color: "#000",
    fontWeight: "bold",
    marginBottom: 10,
  },
  loadingText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#555",
  }

});
