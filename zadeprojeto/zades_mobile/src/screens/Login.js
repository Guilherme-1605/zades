import React, { useState } from 'react';
import api from '../api'; // Importa a instância do axios configurada
import AsyncStorage from '@react-native-async-storage/async-storage'; // Necessário para armazenar o token

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';

// ✅ imagem agora vem da pasta assets
const SIDE_IMAGE = require('../../assets/login-imagem.jpg');

export default function Login({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/usuarios/login', { email, senha });
      const { token, usuario } = response.data;

      // Armazena o token e dados do usuário
      await AsyncStorage.setItem('userToken', token);
      await AsyncStorage.setItem('userData', JSON.stringify(usuario));

      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      navigation.navigate('Home');
    } catch (error) {
      console.error('Erro de login:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', error.response?.data?.erro || 'Falha ao fazer login. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    Alert.alert('Login com Google (mock)');
    navigation.navigate('Home');
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={styles.wrapper}>
      <View style={styles.container}>
        <ImageBackground source={SIDE_IMAGE} style={styles.bgImage} resizeMode="cover">
          <View style={styles.overlay} />
        </ImageBackground>

        <View style={styles.card}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Bem-vindo(a) de volta</Text>
          <Text style={styles.subtitle}>Acesse sua conta para continuar</Text>

          <View style={styles.form}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              value={senha}
              onChangeText={setSenha}
              style={styles.input}
              secureTextEntry
            />

            <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#111" />
              ) : (
                <Text style={styles.primaryBtnText}>Entrar</Text>
              )}
            </TouchableOpacity>

            <View style={styles.divider}>
              <Text style={styles.dividerText}>ou</Text>
            </View>

            <TouchableOpacity style={styles.googleBtn} onPress={handleGoogle}>
              <Text style={styles.googleText}>Fazer login com o Google</Text>
            </TouchableOpacity>

            <View style={styles.linksRow}>
              <TouchableOpacity onPress={() => Alert.alert('Recuperar senha (mock)')}>
                <Text style={styles.link}>Esqueci a senha</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Cadastrar')}>
                <Text style={styles.link}>Cadastrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#f4f4f4' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  card: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 14,
    width: '85%',
    maxWidth: 420,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  backBtn: { position: 'absolute', top: 16, left: 16 },
  backText: { color: '#444', fontWeight: '500' },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
    color: '#222',
    marginTop: 16,
  },
  subtitle: { color: '#666', marginBottom: 16, textAlign: 'center' },
  form: { width: '100%' },
  label: { fontWeight: '500', marginBottom: 6 },
  input: {
    backgroundColor: '#ececec',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#d4af37',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryBtnText: { fontWeight: '700', color: '#111' },
  divider: { alignItems: 'center', marginVertical: 12 },
  dividerText: { color: '#777' },
  googleBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  googleText: { fontWeight: '600', color: '#222' },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  link: { color: '#1a73e8', fontWeight: '500' },
});
