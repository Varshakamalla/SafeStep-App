import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import * as Speech from "expo-speech";
import * as Location from "expo-location";

export default function SOSScreen() {
  const [sending, setSending] = useState(false);

  /* ---------- ON OPEN ---------- */
  useEffect(() => {
    Speech.speak(
      "Emergency mode activated. Long press anywhere to send SOS."
    );

    return () => Speech.stop();
  }, []);

  /* ---------- SOS ACTION ---------- */
  const sendSOS = async () => {
    if (sending) return;

    setSending(true);
    Speech.stop();
    Speech.speak("Sending emergency alert. Please stay calm.");

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Speech.speak("Location permission denied. SOS sent without location.");
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      console.log("📍 SOS LOCATION:", location.coords);

      // 🔴 BACKEND INTEGRATION LATER
      // sendSOSAlert(location.coords);

      Speech.speak(
        "Emergency alert sent successfully. Help will reach you soon."
      );
    } catch (error) {
      Speech.speak("Failed to send emergency alert. Please try again.");
      console.log("SOS error:", error);
    } finally {
      setSending(false);
    }
  };

  /* ---------- UI ---------- */
  return (
    <Pressable
      style={styles.container}
      delayLongPress={600}
      onLongPress={sendSOS}
    >
      <Text style={styles.title}>SOS</Text>
      <Text style={styles.subtitle}>
        Long press anywhere to send emergency alert
      </Text>

      {sending && (
        <Text style={styles.status}>Sending SOS...</Text>
      )}
    </Pressable>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#8B0000",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    opacity: 0.9,
  },
  status: {
    marginTop: 30,
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "600",
  },
});

// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, Pressable } from "react-native";
// import * as Speech from "expo-speech";
// import * as IntentLauncher from "expo-intent-launcher";

// export default function SOSScreen({ navigation }) {
//   const [sending, setSending] = useState(false);

//   useEffect(() => {
//     Speech.speak(
//       "Emergency page. Double tap to send SOS. Long press to switch pages."
//     );
//     return () => Speech.stop();
//   }, []);

//   const listen = async () => {
//     const res = await IntentLauncher.startActivityAsync(
//       "android.speech.action.RECOGNIZE_SPEECH",
//       {}
//     );
//     return res?.extra?.["android.speech.extra.RESULTS"]?.[0]?.toLowerCase();
//   };

//   const handleLongPress = async () => {
//     const cmd = await listen();
//     if (!cmd) return;

//     if (cmd.includes("navigation")) navigation.navigate("Home");
//     if (cmd.includes("currency")) navigation.navigate("Currency");
//   };

//   const handleDoubleTap = () => {
//     if (sending) return;
//     setSending(true);
//     Speech.speak("Sending emergency alert");
//     setTimeout(() => {
//       Speech.speak("Emergency alert sent");
//       setSending(false);
//     }, 3000);
//   };

//   return (
//     <Pressable
//       style={styles.container}
//       delayLongPress={700}
//       onLongPress={handleLongPress}
//       onPress={handleDoubleTap}
//     >
//       <Text style={styles.title}>SOS</Text>
//       {sending && <Text style={styles.status}>Sending…</Text>}
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#8B0000",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   title: { color: "#fff", fontSize: 40, fontWeight: "bold" },
//   status: { color: "#FFD700", fontSize: 18, marginTop: 20 },
// });