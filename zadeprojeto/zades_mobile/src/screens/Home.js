import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  ScrollView,
} from 'react-native';

const HERO_IMAGE = require('../../assets/inicio-banner.jpg');
const STORY_IMAGE = require('../../assets/inicio-imagem.jpg');

export default function Home({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
      {/* Topo */}
      <View style={styles.topo}>
        <Text style={styles.logo}>Zade’s</Text>
      </View>

      {/* Hero */}
      <ImageBackground source={HERO_IMAGE} style={styles.hero} resizeMode="cover">
        <View style={styles.overlay} />
        <View style={styles.textoHero}>
          <Text style={styles.heroTitle}>Zade’s</Text>
          <Text style={styles.heroSubtitle}>Elegância Moderna</Text>
          <TouchableOpacity
            style={styles.botaoHero}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.botaoHeroText}>Login</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      {/* História */}
      <View style={styles.historia}>
        <View style={styles.texto}>
          <Text style={styles.historiaTitle}>A História de Zade’s</Text>
          <Text style={styles.historiaP}>
            Fundada com o propósito de unir elegância e conforto, a Zade’s nasceu
            para oferecer uma experiência única em moda. Cada peça é cuidadosamente
            criada pensando na mulher moderna, que valoriza o estilo e a autenticidade.
          </Text>
          <TouchableOpacity
            style={styles.botaoAmarelo}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.botaoAmareloText}>Saiba Mais</Text>
          </TouchableOpacity>
        </View>
       
      </View>

     
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  // topo
  topo: {
    height: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { fontSize: 24, fontWeight: '700', color: '#111' },

  // hero
  hero: { width: '100%', height: 420, justifyContent: 'center', alignItems: 'center' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.45)' },
  textoHero: { alignItems: 'center', zIndex: 2 },
  heroTitle: { color: '#fff', fontSize: 42, fontWeight: '700', marginBottom: 6 },
  heroSubtitle: { color: '#fff', fontSize: 18, marginBottom: 16 },
  botaoHero: {
    backgroundColor: '#f3c13a',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
  botaoHeroText: { color: '#111', fontWeight: '600' },

  // história
  historia: {
    flexDirection: 'row',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#f9f9f9',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  texto: { flex: 1, minWidth: 240, paddingRight: 12 },
  historiaTitle: { fontSize: 24, marginBottom: 12, color: '#111', fontWeight: '600' },
  historiaP: { fontSize: 16, color: '#555', lineHeight: 22, marginBottom: 12 },
  botaoAmarelo: {
    backgroundColor: '#f3c13a',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  botaoAmareloText: { color: '#111', fontWeight: '600' },
  imagem: { flex: 1, alignItems: 'center', marginTop: 20 },
  storyImage: { width: 220, height: 150, borderRadius: 12 },


});
