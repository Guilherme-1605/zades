import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Topo({ navigation }) {
  const [menuAberto, setMenuAberto] = useState(false);

  const alternarMenu = () => {
    setMenuAberto(!menuAberto);
  };

  return (
    <View style={styles.container}>
      {/* Barra superior */}
      <View style={styles.topo}>
        <TouchableOpacity onPress={alternarMenu}>
          <Ionicons name="menu" size={28} color="#f3c13a" />
        </TouchableOpacity>

        <Text style={styles.logo}>Zade's</Text>

        {/* Espaço à direita para alinhar */}
        <View style={{ width: 28 }} />
      </View>

      {/* Menu lateral (sem animação) */}
      {menuAberto && (
        <View style={styles.menu}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              navigation.navigate('Home');
              setMenuAberto(false);
            }}
          >
            <Text style={styles.textoItem} >Sair</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              navigation.navigate('Products');
              setMenuAberto(false);
            }}
          >
            <Text style={styles.textoItem}>Produtos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              navigation.navigate('Cart');
              setMenuAberto(false);
            }}
          >
            <Text style={styles.textoItem}> Carrinho</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              navigation.navigate('Perfil');
              setMenuAberto(false);
            }}
          >
            <Text style={styles.textoItem}> Perfil</Text>
          </TouchableOpacity>

            <TouchableOpacity
            style={styles.item}
            onPress={() => {
              navigation.navigate('Curtidos');
              setMenuAberto(false);
            }}
          >
            <Text style={styles.textoItem}> Curtidos</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
  },
  topo: {
    backgroundColor: '#ffffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 5,
  },
  logo: {
    color: '#d8a721ff',
    fontSize: 30,
    fontWeight: 'bold',
     fontFamily: "serif",
  },
  menu: {
    position: 'absolute',
    top: 60,
    left: 0,
    width: 200,
    backgroundColor: '#ffffffff',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: 10,
    elevation: 10,
    
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  textoItem: {
    fontSize: 16,
    color: '#333',
  },
});
