import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";
import Topo from "../components/Topo";


export default function ConfiguracoesContaMobile({navigation}) {
  const [emailValidado, setEmailValidado] = useState(false);
  const [telefoneValidado, setTelefoneValidado] = useState(true);
  const [foto, setFoto] = useState(require("../../assets/camisas1.jpg")); // Coloque uma imagem em assets

  const [modalAberto, setModalAberto] = useState(false);
  const [campoEditando, setCampoEditando] = useState("");
  const [valor, setValor] = useState("");

  const [dados, setDados] = useState({
    email: "ra.nathiielly@gmail.com",
    telefone: "+55 12 99110-9891",
    usuario: "RN20251106143833",
    endereco: {
      pais: "Brasil",
      estado: "SP",
      cidade: "São Paulo",
      bairro: "Jardim das Flores",
      rua: "Rua Exemplo, 123",
      cep: "01234-567",
      complemento: "Casa",
    },
  });

  const abrirModal = (campo) => {
    setCampoEditando(campo);
    setValor("");
    setModalAberto(true);
  };

  const salvarAlteracao = () => {
    if (!valor.trim()) {
      Alert.alert("Atenção", "Preencha o campo antes de salvar.");
      return;
    }

    setDados((prev) => {
      if (campoEditando === "email") return { ...prev, email: valor };
      if (campoEditando === "telefone") return { ...prev, telefone: valor };
      if (campoEditando === "usuario") return { ...prev, usuario: valor };
      if (campoEditando.startsWith("endereco.")) {
        const campoEndereco = campoEditando.split(".")[1];
        return {
          ...prev,
          endereco: { ...prev.endereco, [campoEndereco]: valor },
        };
      }
      if (campoEditando === "senha") {
        Alert.alert("Sucesso", "Senha alterada com sucesso!");
        return prev;
      }
      return prev;
    });

    setModalAberto(false);
  };

  return (
    <ScrollView style={estilos.container}>
        <Topo navigation={navigation} />
            <TouchableOpacity style={estilos.backBtn} onPress={() => navigation.navigate('Perfil')}>
                          <Text style={estilos.backText}>← Voltar</Text>
                        </TouchableOpacity>
      <Text style={estilos.titulo}>Dados da sua conta</Text>

      {/* FOTO DE PERFIL */}
      <View style={estilos.perfilContainer}>
        <Image source={foto} style={estilos.fotoPerfil} />
        <TouchableOpacity style={estilos.botaoFoto}>
          <Feather name="camera" size={18} color="#fff" />
          <Text style={estilos.textoFoto}>Alterar foto</Text>
        </TouchableOpacity>
      </View>

      {/* CARD EMAIL */}
      <View style={estilos.card}>
        <View style={estilos.cardHeader}>
          <Text style={estilos.label}>E-mail</Text>
          <View
            style={[
              estilos.status,
              { backgroundColor: emailValidado ? "#2a9d8f20" : "#e6394620" },
            ]}
          >
            <AntDesign
              name={emailValidado ? "checkcircleo" : "exclamationcircleo"}
              size={16}
              color={emailValidado ? "#2a9d8f" : "#e63946"}
            />
            <Text
              style={[
                estilos.statusTexto,
                { color: emailValidado ? "#2a9d8f" : "#e63946" },
              ]}
            >
              {emailValidado ? "Validado" : "Não validado"}
            </Text>
          </View>
        </View>
        <Text style={estilos.valor}>{dados.email}</Text>
        <View style={estilos.botoes}>
          {!emailValidado && (
            <TouchableOpacity style={estilos.botaoValidar}>
              <Text style={estilos.textoBotaoBranco}>Validar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={estilos.botaoAlterar}
            onPress={() => abrirModal("email")}
          >
            <Text style={estilos.textoBotaoPreto}>Alterar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* CARD TELEFONE */}
      <View style={estilos.card}>
        <View style={estilos.cardHeader}>
          <Text style={estilos.label}>Telefone</Text>
          <View
            style={[
              estilos.status,
              { backgroundColor: telefoneValidado ? "#2a9d8f20" : "#e6394620" },
            ]}
          >
            <AntDesign
              name={telefoneValidado ? "checkcircleo" : "exclamationcircleo"}
              size={16}
              color={telefoneValidado ? "#2a9d8f" : "#e63946"}
            />
            <Text
              style={[
                estilos.statusTexto,
                { color: telefoneValidado ? "#2a9d8f" : "#e63946" },
              ]}
            >
              {telefoneValidado ? "Validado" : "Não validado"}
            </Text>
          </View>
        </View>
        <Text style={estilos.valor}>{dados.telefone}</Text>
        <View style={estilos.botoes}>
          {!telefoneValidado && (
            <TouchableOpacity style={estilos.botaoValidar}>
              <Text style={estilos.textoBotaoBranco}>Validar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={estilos.botaoAlterar}
            onPress={() => abrirModal("telefone")}
          >
            <Text style={estilos.textoBotaoPreto}>Alterar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* CARD USUÁRIO */}
      <View style={estilos.card}>
        <Text style={estilos.label}>Nome de Usuário</Text>
        <Text style={estilos.valor}>{dados.usuario}</Text>
        <TouchableOpacity
          style={estilos.botaoAlterar}
          onPress={() => abrirModal("usuario")}
        >
          <Text style={estilos.textoBotaoPreto}>Alterar</Text>
        </TouchableOpacity>
      </View>

      {/* CARD ENDEREÇO */}
      <View style={estilos.card}>
        <Text style={estilos.label}>Endereço</Text>
        {Object.entries(dados.endereco).map(([chave, valor]) => (
          <View style={estilos.linhaEndereco} key={chave}>
            <Text style={estilos.enderecoTexto}>
              <Text style={estilos.negrito}>
                {chave[0].toUpperCase() + chave.slice(1)}:
              </Text>{" "}
              {valor}
            </Text>
            <TouchableOpacity onPress={() => abrirModal(`endereco.${chave}`)}>
              <Feather name="edit" size={16} color="#666" />
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* CARD SENHA */}
      <View style={estilos.card}>
        <Text style={estilos.label}>Senha</Text>
        <Text style={estilos.valor}>********</Text>
        <TouchableOpacity
          style={estilos.botaoAlterar}
          onPress={() => abrirModal("senha")}
        >
          <Text style={estilos.textoBotaoPreto}>Alterar</Text>
        </TouchableOpacity>
      </View>

      {/* MODAL */}
      <Modal visible={modalAberto} transparent animationType="fade">
        <View style={estilos.overlay}>
          <View style={estilos.modal}>
            <Text style={estilos.modalTitulo}>
              Alterar {campoEditando.replace("endereco.", "").toUpperCase()}
            </Text>
            <TextInput
              style={estilos.input}
              placeholder="Digite o novo valor"
              value={valor}
              onChangeText={setValor}
              secureTextEntry={campoEditando === "senha"}
            />
            <View style={estilos.modalBotoes}>
              <TouchableOpacity
                style={estilos.botaoSalvar}
                onPress={salvarAlteracao}
              >
                <Text style={estilos.textoBotaoBranco}>Salvar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={estilos.botaoCancelar}
                onPress={() => setModalAberto(false)}
              >
                <Text style={estilos.textoBotaoPreto}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e0e2e6",
    padding: 5,
  },
  backText: {
    fontSize: 16,
    color: "#000000ff",
    marginTop: 10,
    padding: 5,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#111",
    marginVertical: 20,
  },
  perfilContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  fotoPerfil: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: "#d4af37",
    marginBottom: 10,
  },
  botaoFoto: {
    flexDirection: "row",
    backgroundColor: "#d4af37",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  textoFoto: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  valor: {
    fontSize: 14,
    color: "#555",
  },
  botoes: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  botaoValidar: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  botaoAlterar: {
    backgroundColor: "#f0f2f5",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  textoBotaoBranco: {
    color: "#fff",
    fontWeight: "600",
  },
  textoBotaoPreto: {
    color: "#333",
    fontWeight: "600",
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusTexto: {
    marginLeft: 5,
    fontSize: 13,
    fontWeight: "600",
  },
  linhaEndereco: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 3,
  },
  enderecoTexto: {
    fontSize: 13,
    color: "#444",
  },
  negrito: {
    fontWeight: "600",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "85%",
    elevation: 6,
  },
  modalTitulo: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#333",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  modalBotoes: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  botaoSalvar: {
    backgroundColor: "#d4af37",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  botaoCancelar: {
    backgroundColor: "#e0e2e6",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});
