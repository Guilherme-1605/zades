import React, { useState } from "react";
import api from '../api'; // Importa a instância do axios configurada
import { ActivityIndicator } from 'react-native'; // Importa ActivityIndicator

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Cadastro({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState(""); // Usando email em vez de contato
  const [senha, setSenha] = useState("");
  // Ignorando dataNascimento por não existir no backend

  const handleCadastro = async () => {
    if (!nome || !email || !senha) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/usuarios', { nome, email, senha });
      
      Alert.alert("Cadastro realizado!", "Bem-vindo(a) à Zade’s ✨. Faça login para continuar.");
      navigation.navigate("Login");
    } catch (error) {
      console.error('Erro de cadastro:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', error.response?.data?.erro || 'Falha ao cadastrar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    Alert.alert("Login com Google (mock)");
    navigation.navigate("Home");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.backText}>&#8592; Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            Crie sua conta
          </Text>
          <Text style={styles.subtitle}>
            Cadastre-se para estar sempre na moda ✨
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Nome completo</Text>
            <TextInput
              value={nome}
              onChangeText={setNome}
              style={styles.input}
              placeholder="Digite seu nome"
            />



            <Text style={styles.label}>E-mail ou telefone</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              placeholder="Digite seu e-mail"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              value={senha}
              onChangeText={setSenha}
              style={styles.input}
              secureTextEntry
              placeholder="Crie sua senha"
            />


                 <TouchableOpacity style={styles.primaryBtn} onPress={handleCadastro} disabled={loading}>
                            {loading ? (
                              <ActivityIndicator color="#111" />
                            ) : (
                              <Text style={styles.primaryBtnText}>Cadastrar</Text>
                            )}
                          </TouchableOpacity>

            <View style={styles.divider}>
              <Text style={styles.dividerText}>ou</Text>
            </View>

            <TouchableOpacity style={styles.googleBtn} onPress={handleGoogle}>
             
              <Text style={styles.googleText}>Fazer login com o Google</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#d3d3d3" }, // bege claro
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 14,
    width: "85%",
    maxWidth: 420,
    shadowColor: "#b8b8b8ff",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  backBtn: { position: "absolute", top: 16, left: 16 },
  backText: { color: "#444", fontWeight: "500" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
    color: "#030303ff",
  },
  subtitle: { color: "#666", marginBottom: 16, textAlign: "center" },
  form: { width: "100%" },
  label: { fontWeight: "500", marginBottom: 6 },
  input: {
    backgroundColor: "#d6d6d6ff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    color: "#8a8a8aff",
  },
  primaryBtn: {
    backgroundColor: "#d4af37",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  primaryBtnText: { fontWeight: "700", color: "#111" },
  divider: { alignItems: "center", marginVertical: 12 },
  dividerText: { color: "#777" },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    gap: 10,
  },
  googleText: { fontWeight: "600", color: "#222" },
});
