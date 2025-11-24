import React from "react";
import { useAuth } from "../AuthContext";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Topo from "../components/Topo";
import Footer from "../components/Footer";

export default function Perfil({ navigation }) {
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    signOut();
    // A navegação para a tela de login será automática devido à lógica no App.js
  };

  const secoes = [
    { icone: "person-outline", titulo: "Suas informações", texto: "Nome de preferência e dados para te identificar." },
    { icone: "cart-outline", titulo: "Meu carrinho", texto: "Produtos ainda não comprados." },
    { icone: "heart-outline", titulo: "Meus curtidos", texto: "Produtos marcados com gostei." },
    { icone: "receipt-outline", titulo: "Histórico de pedidos", texto: "Gerencie seus cartões salvos no sistema." },
    { icone: "location-outline", titulo: "Endereços", texto: "Endereços cadastrados na sua conta." },
    { icone: "shield-checkmark-outline", titulo: "Privacidade", texto: "Controle o uso dos seus dados pessoais." },
    { icone: "chatbubble-ellipses-outline", titulo: "Comunicações", texto: "Escolha quais informações deseja receber." },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#FAF9F7" }}>
      <Topo navigation={navigation} />

      <ScrollView contentContainerStyle={estilos.container}>
        {/* Card do Perfil */}
        <View style={estilos.cardPerfil}>
          <View style={estilos.avatarContainer}>
            <View style={estilos.avatarCircle}>
              <Text style={estilos.avatarTexto}>
                {user?.nome.split(" ")[0][0]}
                {user?.nome.split(" ")[1]?.[0]}
              </Text>
            </View>
            <View style={estilos.infoNome}>
              <Text style={estilos.nome}>{user?.nome}</Text>
              <Text style={estilos.email}>{user?.email}</Text>
            </View>
          </View>
        </View>

        {/* Seções */}
        {secoes.map((secao, index) => (
  <TouchableOpacity
    key={index}
    style={estilos.cardSecao}
    onPress={() => {
      switch (secao.titulo) {
        case "Suas informações":
          navigation.navigate("ConfiguracoesContaMobile");
          break;
        case "Meu carrinho":
          navigation.navigate("Cart");
          break;
        case "Meus curtidos":
          navigation.navigate("Curtidos");
          break;
        case "Histórico de pedidos":
          navigation.navigate("HistoricoPedidos");
          break;
        case "Endereços":
          navigation.navigate("Perfil");
          break;
        case "Privacidade":
          navigation.navigate("Perfil");
          break;
        case "Comunicações":
          navigation.navigate("Perfil");
          break;
        default:
          break;
      }
    }}
  >
    <Ionicons name={secao.icone} size={26} color="#000" style={estilos.icone} />
    <View style={{ flex: 1 }}>
      <Text style={estilos.titulo}>{secao.titulo}</Text>
      <Text style={estilos.texto}>{secao.texto}</Text>
    </View>
  </TouchableOpacity>
))}


        {/* Botão de Logout */}
        <TouchableOpacity style={estilos.logoutButton} onPress={handleLogout}>
          <Text style={estilos.logoutButtonText}>Sair da Conta</Text>
        </TouchableOpacity>

        {/* Cancelar Conta */}
        <Text style={estilos.cancelarConta}>
          Você pode{" "}
          <Text style={estilos.link}>cancelar sua conta</Text> quando quiser.
        </Text>
      </ScrollView>

     
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 30,
    paddingBottom: 90,
  },
  cardPerfil: {
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 16,
    padding: 25,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  avatarContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarCircle: {
    backgroundColor: "#d4af37",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
  },
  avatarTexto: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  infoNome: {
    flex: 1,
  },
  nome: {
    fontSize: 20,
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#666",
    marginTop: 3,
  },
  cardSecao: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#f1e3b3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  icone: {
    marginRight: 15,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 3,
  },
  texto: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  cancelarConta: {
    marginTop: 20,
    color: "#666",
    fontSize: 14,
    textAlign: "center",
  },
  link: {
    color: "#d4af37",
    fontWeight: "600",
  },
  logoutButton: {
    backgroundColor: "#e74c3c",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    width: "90%",
    marginTop: 20,
  },
  logoutButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
