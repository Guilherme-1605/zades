import React, { useState, useEffect } from "react";
import api from "../api";
import { useAuth } from "../AuthContext";
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import Topo from "../components/Topo";

export default function ProductDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { product: initialProduct } = route.params || {};
  const { user, token } = useAuth();

  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [showDescription, setShowDescription] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);

  useEffect(() => {
    const fetchProductDetail = async () => {
      if (!initialProduct?.id) return;
      setLoading(true);
      try {
        const response = await api.get(`/produtos/${initialProduct.id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Erro ao buscar detalhes do produto:", error);
        Alert.alert("Erro", "Não foi possível carregar os detalhes do produto.");
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetail();
  }, [initialProduct?.id]);

  const handleAddToCart = async () => {
    if (!user || !token) {
      Alert.alert("Atenção", "Você precisa estar logado para adicionar produtos ao carrinho.");
      navigation.navigate("Login");
      return;
    }

    try {
      await api.post(
        "/carrinho",
        {
          usuarioId: user.id,
          produtoId: product.id,
          quantidade: quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      Alert.alert("Sucesso", `${product.nome} adicionado ao carrinho!`);
      navigation.navigate("Cart");
    } catch (error) {
      console.error("Erro ao adicionar ao carrinho:", error.response ? error.response.data : error.message);
      Alert.alert("Erro", error.response?.data?.erro || "Falha ao adicionar ao carrinho.");
    }
  };

  if (loading || !product) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#d4af37" />
        <Text style={styles.errorText}>Carregando produto...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Topo navigation={navigation} />
 
      <Image
        source={{ uri: `https://5000-ihesiclcsxywssmj63w53-47fe4498.manusvm.computer/uploads/${product.imagem}` }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>{product.nome}</Text>
        <Text style={styles.subtitle}>{product.descricao}</Text>

        {/* Preço antigo mockado, mantendo a estrutura */}
        <Text style={styles.oldPrice}>R$ {(product.preco * 1.3).toFixed(2).replace('.', ',')}</Text>
        <Text style={styles.price}>R$ {product.preco.toFixed(2).replace('.', ',')}</Text>
        <Text style={styles.pix}>ou 5% de desconto no PIX</Text>

        {/* Seleção de tamanho */}
        <Text style={styles.sectionTitle}>Tamanho</Text>
        <View style={styles.sizeContainer}>
          {["P", "M", "G", "GG"].map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeButton,
                selectedSize === size && styles.sizeButtonActive,
              ]}
              onPress={() => setSelectedSize(size)}
            >
              <Text
                style={[
                  styles.sizeText,
                  selectedSize === size && styles.sizeTextActive,
                ]}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quantidade */}
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <TouchableOpacity
            onPress={() => setQuantity(quantity + 1)}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityText}>＋</Text>
          </TouchableOpacity>
        </View>

        {/* Botão principal */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.addButtonText}>ADICIONAR AO CARRINHO</Text>
        </TouchableOpacity>

        {/* Seções expansíveis */}
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowDescription(!showDescription)}
        >
          <Text style={styles.dropdownTitle}>DESCRIÇÃO DO PRODUTO</Text>
          <AntDesign
            name={showDescription ? "up" : "down"}
            size={16}
            color="#333"
          />
        </TouchableOpacity>
        {showDescription && (
          <Text style={styles.dropdownText}>
              {product.descricao}
          </Text>
        )}

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowPolicy(!showPolicy)}
        >
          <Text style={styles.dropdownTitle}>POLÍTICA DE TROCAS E DEVOLUÇÃO</Text>
          <AntDesign
            name={showPolicy ? "up" : "down"}
            size={16}
            color="#333"
          />
        </TouchableOpacity>
        {showPolicy && (
          <Text style={styles.dropdownText}>
            Você pode trocar este produto em até 30 dias após a compra, desde que
            esteja sem uso e com etiqueta original.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "#333",
    fontSize: 18,
  },
  backText: {
    color: "#d4af37",
    fontSize: 16,
    fontWeight: "600",
    margin: 16,
  },
  image: {
    width: "100%",
    height: 400,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  subtitle: {
    color: "#555",
    marginBottom: 12,
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
  pix: {
    color: "#888",
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  sizeContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  sizeButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  sizeButtonActive: {
    borderColor: "#d4af37",
    backgroundColor: "#fdf7e2",
  },
  sizeText: {
    color: "#555",
  },
  sizeTextActive: {
    color: "#d4af37",
    fontWeight: "700",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  quantityButton: {
    backgroundColor: "#f3f3f3",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  quantityValue: {
    fontSize: 16,
    marginHorizontal: 10,
  },
  addButton: {
    backgroundColor: "#d4af37",
    borderRadius: 8,
    alignItems: "center",
    paddingVertical: 14,
    marginBottom: 20,
  },
  addButtonText: {
    color: "#111",
    fontWeight: "700",
    fontSize: 15,
  },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingVertical: 12,
  },
  dropdownTitle: {
    fontWeight: "600",
    color: "#333",
  },
  dropdownText: {
    color: "#666",
    fontSize: 14,
    marginBottom: 10,
  },
});
