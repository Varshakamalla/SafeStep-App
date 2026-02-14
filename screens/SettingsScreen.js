// import React, { useEffect, useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { getCurrentUser } from "../services/authService";

// export default function SettingsScreen({ navigation }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     loadUser();
//   }, []);

//     const loadUser = async () => {
//     try {
//         const token = await AsyncStorage.getItem("token");
//         console.log("TOKEN FROM STORAGE:", token);

//         const data = await getCurrentUser();
//         console.log("USER DATA FROM API:", data);

//         setUser(data);
//     } catch (error) {
//         console.log("SETTINGS LOAD ERROR:", error.response?.data || error.message);
//     }
//     };


  

//   const handleLogout = async () => {
//     await AsyncStorage.removeItem("token");

//     navigation.reset({
//       index: 0,
//       routes: [{ name: "Landing" }],
//     });
//   };

//   if (!user) {
//     return (
//       <View style={styles.container}>
//         <Text>Loading user data...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Settings</Text>

//       <Text style={styles.text}>Username: {user.username}</Text>
//       <Text style={styles.text}>Email: {user.email}</Text>
//       <Text style={styles.text}>
//         Emergency Contact: {user.emergency_contact}
//       </Text>

//       <TouchableOpacity style={styles.editBtn}>
//         <Text style={styles.btnText}>Edit</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
//         <Text style={styles.btnText}>Logout</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 24 },
//   title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
//   text: { fontSize: 16, marginBottom: 10 },
//   editBtn: {
//     marginTop: 30,
//     backgroundColor: "#007AFF",
//     padding: 14,
//     borderRadius: 8,
//   },
//   logoutBtn: {
//     marginTop: 15,
//     backgroundColor: "#FF3B30",
//     padding: 14,
//     borderRadius: 8,
//   },
//   btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
// });

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getCurrentUser,
  updateUser,
  logoutUser,
} from "../services/authService";

export default function SettingsScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [emergency, setEmergency] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await getCurrentUser();
      setUsername(data.username);
      setEmail(data.email);
      setEmergency(data.emergency_contact);
    } catch (e) {
      Alert.alert("Error", "Failed to load user details");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await updateUser({
        username,
        emergency_contact: emergency,
      });
      Alert.alert("Success", "Profile updated");
      setEditing(false);
    } catch (e) {
      Alert.alert("Error", "Update failed");
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        value={username}
        editable={editing}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} value={email} editable={false} />

      <Text style={styles.label}>Emergency Contact</Text>
      <TextInput
        style={styles.input}
        value={emergency}
        editable={editing}
        keyboardType="phone-pad"
        onChangeText={setEmergency}
      />

      {!editing ? (
        <TouchableOpacity
          style={styles.button}
          onPress={() => setEditing(true)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[styles.button, styles.logout]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },

  label: { marginTop: 12, color: "#555" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },

  logout: {
    backgroundColor: "#d9534f",
  },

  buttonText: { color: "#fff", fontWeight: "600" },
});
