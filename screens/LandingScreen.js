import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LandingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Ionicons name="ear" size={80} color="#4CAF50" />
        <Text style={styles.title}>SafeStep</Text>
        <Text style={styles.subtitle}>
          Voice Assistant for Visually Impaired
        </Text>
      </View>

      {/* BUTTONS */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={() => navigation.navigate("Login")}
        >
          <Ionicons name="log-in-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}> Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.signupButton]}
          onPress={() => navigation.navigate("Signup")}
        >
          <Ionicons name="person-add-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}> Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "space-between",
    paddingVertical: 80,
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 6,
    textAlign: "center",
  },
  buttonContainer: {
    gap: 20,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
    borderRadius: 10,
  },
  loginButton: {
    backgroundColor: "#2196F3",
  },
  signupButton: {
    backgroundColor: "#4CAF50",
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
});
