import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import Topo from '../components/Topo';
import api from '../api';
import { useAuth } from '../AuthContext';
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import Topo from '../components/Topo';

export default function Cart({ navigation }) {
  const { user, token } = useAuth();
  const [itensCarrinho, setItensCarrinho] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCarrinho = useCallback(async () => {
    if (!user || !token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await api.get(`/carrinho/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItensCarrinho(response.data);
    } catch (error) {
      console.error('Erro ao buscar carrinho:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível carregar o carrinho.');
    } finally {
      setLoading(false);
    }
  }, [user, token]);

  useEffect(() => {
    fetchCarrinho();
  }, [fetchCarrinho]);

  const alterarQtd = async (itemId, delta) => {
    const item = itensCarrinho.find(i => i.id === itemId);
    if (!item) return;

    const novaQtd = Math.max(1, item.quantidade + delta);
    if (novaQtd === item.quantidade) return;

    try {
      await api.put(`/carrinho/${itemId}`, { quantidade: novaQtd }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCarrinho(); // Recarrega o carrinho para refletir a mudança
    } catch (error) {
      console.error('Erro ao alterar quantidade:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível alterar a quantidade.');
    }
  };

  const removerProduto = async (itemId) => {
    try {
      await api.delete(`/carrinho/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCarrinho(); // Recarrega o carrinho
    } catch (error) {
      console.error('Erro ao remover produto:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível remover o produto.');
    }
  };

  const total = itensCarrinho
    .reduce((acc, item) => acc + item.produto.preco * item.quantidade, 0)
    .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const finalizarCompra = () => {
    Alert.alert('Compra finalizada!', 'Obrigado pela sua compra ❤️');
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: `https://5000-ihesiclcsxywssmj63w53-47fe4498.manusvm.computer/uploads/${item.produto.imagem}` }} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.produto.nome}</Text>
        <Text style={styles.preco}>
          {item.produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </Text>
        <Text style={styles.descricao}>{item.produto.descricao}</Text>

        <View style={styles.controleQtd}>
          <TouchableOpacity style={styles.botaoQtd} onPress={() => alterarQtd(item.id, -1)}>
            <Text style={styles.textoBotao}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtd}>{item.quantidade}</Text>
          <TouchableOpacity style={styles.botaoQtd} onPress={() => alterarQtd(item.id, 1)}>
            <Text style={styles.textoBotao}>＋</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.botaoRemover}
          onPress={() => removerProduto(item.id)}
        >
          <Text style={styles.textoRemover}>Remover</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
          <Topo navigation={navigation} />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Products')}>
                  <Text style={styles.backText}>← Voltar</Text>
                </TouchableOpacity>
	      <Text style={styles.titulo}>Carrinho de Compras</Text>
	
	      {loading ? (
	        <ActivityIndicator size="large" color="#d4af37" style={{ marginTop: 50 }} />
	      ) : itensCarrinho.length === 0 ? (
	        <Text style={styles.vazio}>Seu carrinho está vazio 🛍️</Text>
	      ) : (
	        <FlatList
	          data={itensCarrinho}
	          keyExtractor={(item) => item.id.toString()}
	          renderItem={renderItem}
	          contentContainerStyle={{ paddingBottom: 20 }}
	        />
	      )}
	
	      {itensCarrinho.length > 0 && (
	        <View style={styles.resumo}>
	          <Text style={styles.totalTexto}>
	            Total: <Text style={styles.totalValor}>{total}</Text>
	          </Text>
	          <TouchableOpacity style={styles.botaoComprar}  onPress={() => navigation.navigate('FinalizarCompra')}>
	            <Text style={styles.textoBotaoComprar}>Finalizar Compra</Text>
	          </TouchableOpacity>
	        </View>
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
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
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
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  preco: {
    color: '#000',
    fontWeight: '600',
    marginBottom: 6,
  },
  descricao: {
    fontSize: 13,
    color: '#444',
    marginBottom: 10,
  },
  controleQtd: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoQtd: {
    backgroundColor: '#d4af37',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  textoBotao: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000',
  },
  qtd: {
    marginHorizontal: 10,
    fontWeight: '500',
    fontSize: 15,
  },
  botaoRemover: {
    backgroundColor: '#000',
    borderRadius: 25,
    paddingVertical: 6,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    borderWidth: 2,
    borderColor: '#d4af37',
  },
  textoRemover: {
    color: '#d4af37',
    fontWeight: 'bold',
  },
  vazio: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 18,
    color: '#555',
  },
  resumo: {
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 12,
    marginTop: 10,
    alignItems: 'center',
  },
  totalTexto: {
    fontSize: 18,
    marginBottom: 10,
  },
  totalValor: {
    fontWeight: 'bold',
  },
  botaoComprar: {
    backgroundColor: '#d4af37',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  textoBotaoComprar: {
    fontWeight: 'bold',
    color: '#000',
    fontSize: 16,
  },
});
