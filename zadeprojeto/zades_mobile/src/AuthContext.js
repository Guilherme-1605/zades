import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedUser = await AsyncStorage.getItem('userData');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          // Configura o token no cabeçalho do axios para todas as requisições
          api.defaults.headers.Authorization = `Bearer ${storedToken}`;
        }
      } catch (error) {
        console.error('Erro ao carregar dados do storage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStorageData();
  }, []);

  const signIn = async (email, senha) => {
    try {
      const response = await api.post('/usuarios/login', { email, senha });
      const { token: newToken, usuario } = response.data;

      await AsyncStorage.setItem('userToken', newToken);
      await AsyncStorage.setItem('userData', JSON.stringify(usuario));

      setToken(newToken);
      setUser(usuario);
      api.defaults.headers.Authorization = `Bearer ${newToken}`;
      return true;
    } catch (error) {
      console.error('Erro no signIn:', error.response ? error.response.data : error.message);
      throw error;
    }
  };

  const signOut = async () => {
    await AsyncStorage.clear();
    setToken(null);
    setUser(null);
    api.defaults.headers.Authorization = null;
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
