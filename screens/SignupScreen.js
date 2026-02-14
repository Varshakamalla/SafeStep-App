import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons"; // ✅ LOGO ICON
import { signupUser, loginUser } from "../services/authService";

export default function SignupScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emergency, setEmergency] = useState("");

  const handleSignup = async () => {
    if (!username || !email || !password || !emergency) {
      Alert.alert("Error", "All fields required");
      return;
    }

    try {
      await signupUser({
        username,
        email: email.trim().toLowerCase(),
        password,
        emergency_contact: emergency,
      });

      const res = await loginUser({ email, password });
      await AsyncStorage.setItem("token", res.access_token);

      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    } catch {
      Alert.alert("Signup Failed", "Try again");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Ionicons name="ear" size={80} color="#4CAF50" />
        <Text style={styles.appTitle}>SafeStep</Text>
        <Text style={styles.subtitle}>
          Voice Assistant for Visually Impaired
        </Text>
      </View>

      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Emergency Contact"
        keyboardType="phone-pad"
        value={emergency}
        onChangeText={setEmergency}
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#fff",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
    marginTop: 20,
  },

  appTitle: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#4CAF50",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
