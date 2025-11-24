import React, { useEffect } from 'react';
import { AuthProvider, useAuth } from './src/AuthContext';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Telas
import Home from './src/screens/Home';
import Products from './src/screens/Products';
import ProductDetail from './src/screens/ProductDetail';
import Cart from './src/screens/Cart';
import Perfil from './src/screens/Perfil';
import Curtidos from './src/screens/Curtidos';
import ConfiguracoesContaMobile from './src/screens/ConfiguracoesContaMobile';
import HistoricoPedidos from './src/screens/HistoricoPedidos';
import AndamentoPedido from './src/screens/AndamentoPedido';
import FinalizarCompra from './src/screens/FinalizarCompra';
import Pagamento from './src/screens/Pagamento';
import Login from './src/screens/Login';
import Cadastrar from './src/screens/Cadastrar';
import Footer from './src/components/Footer';

// ⚙️ Navegadores
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🔹 Barra inferior de navegação
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#d4af37',
        tabBarInactiveTintColor: '#444',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#ddd',
          height: 60,
          paddingBottom: 5,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Products') iconName = 'pricetags-outline';
          else if (route.name === 'Cart') iconName = 'cart-outline';
          else if (route.name === 'Curtidos') iconName = 'heart-outline';
          else if (route.name === 'Perfil') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Products" component={Products} options={{ title: 'Produtos' }} />
      <Tab.Screen name="Cart" component={Cart} options={{ title: 'Carrinho' }} />
      <Tab.Screen name="Curtidos" component={Curtidos} />
      <Tab.Screen name="Perfil" component={Perfil} />
    </Tab.Navigator>
  );
}

// 🔹 Navegação principal
function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#d4af37" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          {/* 🔸 Telas Autenticadas */}
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen name="ProductDetail" component={ProductDetail} />
          <Stack.Screen name="Products" component={TabNavigator} />
          <Stack.Screen name="FinalizarCompra" component={FinalizarCompra} />
          <Stack.Screen name="Pagamento" component={Pagamento} />
          <Stack.Screen name="ConfiguracoesContaMobile" component={ConfiguracoesContaMobile} />
          <Stack.Screen name="AndamentoPedido" component={AndamentoPedido} />
          <Stack.Screen name="HistoricoPedidos" component={HistoricoPedidos} />
        </>
      ) : (
        <>
          {/* 🔸 Telas Não Autenticadas */}
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Cadastrar" component={Cadastrar} />
          <Stack.Screen name="Products" component={TabNavigator} />
          <Stack.Screen name="ProductDetail" component={ProductDetail} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <View style={styles.container}>
            <RootNavigator />
            <Footer />
          </View>
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
