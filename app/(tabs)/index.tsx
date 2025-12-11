// app/index.tsx
import React, { useState } from "react";
import { View, Text, Button, TextInput, Alert, StyleSheet } from "react-native";
import { router } from "expo-router";

const ADMIN_PASSWORD = "1234";

export default function AccessScreen() {
  const [password, setPassword] = useState("");

  const handleClientAccess = () => {
    router.push("/(tabs)/vitrine");
  };

  const handleAdminLogin = () => {
    if (password === ADMIN_PASSWORD) {
      router.push("/(tabs)/admin");
      setPassword("");
    } else {
      Alert.alert("Acesso Negado", "Senha incorreta para a Área Administrativa.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TechMarket Kiosk</Text>
      <Text style={styles.subtitle}>Controle de Acesso e Gestão Cloud</Text>

      <Button title="Entrar como Cliente (Vitrine)" onPress={handleClientAccess} color="#dc00a5ff" />

      <View style={styles.separator} />

      <Text style={styles.adminHeader}>Área Administrativa</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a Senha de Acesso"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        keyboardType="numeric"
      />

      <Button title="Acessar Gerenciamento" onPress={handleAdminLogin} color="#af0e71ff" disabled={password.length === 0} /> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    padding: 30, 
    backgroundColor: "#ffe6f0", // rosa bem suave
  },
  title: { 
    fontSize: 36, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 8, 
    color: "#ff4da6", // rosa mais vivo
  },
  subtitle: { 
    fontSize: 16, 
    textAlign: "center", 
    marginBottom: 30, 
    color: "#ff85c1", // rosa suave
  },
  separator: { 
    width: "80%",
    height: 1, 
    backgroundColor: "#ffb3d9", // rosa clarinho
    marginVertical: 35, 
    borderRadius: 1,
  },
  adminHeader: { 
    fontSize: 20, 
    fontWeight: "600", 
    marginBottom: 12, 
    textAlign: "center", 
    color: "#ff3399", // rosa escuro
  },
  input: { 
    width: "100%",
    backgroundColor: "#fff0f5", // lilás/rosa muito claro
    paddingHorizontal: 20, 
    paddingVertical: 12, 
    borderRadius: 25, // mais arredondado
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: "#ffb3cc", 
    shadowColor: "#ff85c1", 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 4,
  },
  buttonClient: {
    width: "100%",
    backgroundColor: "#ff66b2",
    paddingVertical: 14,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonAdmin: {
    width: "100%",
    backgroundColor: "#ff3385",
    paddingVertical: 14,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
});
