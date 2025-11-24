import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

export default function Footer() {
  return (
    <View style={styles.container}>
      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.iconBtn}>
          <FontAwesome name="instagram" size={20} color="#f3c13a" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <FontAwesome name="facebook" size={20} color="#f3c13a" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <FontAwesome5 name="tiktok" size={18} color="#f3c13a" />
        </TouchableOpacity>
      </View>

      <Text style={styles.copy}>© 2025 Zade’s Store. Todos os direitos reservados.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1a1a1a",
    paddingVertical: 18,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 6,
  },

  iconBtn: {
    marginHorizontal: 8,
    backgroundColor: "#2a2a2a",
    padding: 10,
    borderRadius: 50,
  },

  copy: {
    color: "#ccc",
    fontSize: 11,
    textAlign: "center",
  },
});
