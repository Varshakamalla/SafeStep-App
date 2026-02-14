// import React, { useEffect, useRef, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import MapView, { Marker } from "react-native-maps";
// import MapViewDirections from "react-native-maps-directions";
// import * as Location from "expo-location";
// import * as Speech from "expo-speech";

// // 🔑 Google Maps API Key
// const GOOGLE_MAPS_API_KEY = "AIzaSyBAzz4HMM-7pnlU0yQ_br1PWT3DsNE_B6w";

// export default function HomeScreen() {
//   const mapRef = useRef(null);

//   const [currentLocation, setCurrentLocation] = useState(null);
//   const [destinationText, setDestinationText] = useState("");
//   const [destinationCoords, setDestinationCoords] = useState(null);
//   const [loading, setLoading] = useState(false);

//   /* ---------------- LOCATION ---------------- */
//   useEffect(() => {
//     (async () => {
//       const { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== "granted") {
//         Alert.alert("Permission denied", "Location access is required");
//         return;
//       }

//       const loc = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.High,
//       });

//       setCurrentLocation({
//         latitude: loc.coords.latitude,
//         longitude: loc.coords.longitude,
//       });

//       Speech.speak("Welcome to SafeStep. Please enter your destination.");
//     })();
//   }, []);

//   /* ---------------- GEOCODE DESTINATION ---------------- */
//   const geocodeDestination = async () => {
//     if (!destinationText.trim()) {
//       Alert.alert("Enter destination");
//       return;
//     }

//     setLoading(true);

//     const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
//       destinationText
//     )}&key=${GOOGLE_MAPS_API_KEY}`;

//     try {
//       const res = await fetch(url);
//       const data = await res.json();

//       if (data.status !== "OK" || data.results.length === 0) {
//         Alert.alert("Destination not found");
//         setLoading(false);
//         return;
//       }

//       const loc = data.results[0].geometry.location;

//       setDestinationCoords({
//         latitude: loc.lat,
//         longitude: loc.lng,
//       });

//       Speech.speak(`Route set to ${destinationText}`);
//     } catch (e) {
//       Alert.alert("Network error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ---------------- LOADING ---------------- */
//   if (!currentLocation) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" />
//         <Text>Getting location...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {/* MAP */}
//       <MapView
//         ref={mapRef}
//         style={StyleSheet.absoluteFill}
//         showsUserLocation
//         initialRegion={{
//           latitude: currentLocation.latitude,
//           longitude: currentLocation.longitude,
//           latitudeDelta: 0.01,
//           longitudeDelta: 0.01,
//         }}
//       >
//         {destinationCoords && (
//           <>
//             <Marker coordinate={destinationCoords} />
//             <MapViewDirections
//               origin={currentLocation}
//               destination={destinationCoords}
//               apikey={GOOGLE_MAPS_API_KEY}
//               mode="WALKING"
//               strokeWidth={5}
//               strokeColor="blue"
//               onReady={(result) => {
//                 mapRef.current.fitToCoordinates(result.coordinates, {
//                   edgePadding: {
//                     top: 100,
//                     bottom: 300,
//                     left: 50,
//                     right: 50,
//                   },
//                 });

//                 const step =
//                   result.legs[0].steps[0].html_instructions.replace(
//                     /<[^>]+>/g,
//                     ""
//                   );
//                 Speech.speak(step);
//               }}
//             />
//           </>
//         )}
//       </MapView>

//       {/* FLOATING CARD */}
//       <View style={styles.card}>
//         <Text style={styles.label}>From</Text>
//         <Text style={styles.value}>Current Location</Text>

//         <View style={styles.divider} />

//         <Text style={styles.label}>To</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Enter destination"
//           value={destinationText}
//           onChangeText={setDestinationText}
//         />

//         <TouchableOpacity style={styles.button} onPress={geocodeDestination}>
//           <Text style={styles.buttonText}>
//             {loading ? "Finding route..." : "Start Navigation"}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   loader: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   card: {
//     position: "absolute",
//     top: 40,
//     left: 16,
//     right: 16,
//     backgroundColor: "white",
//     borderRadius: 14,
//     padding: 14,
//     elevation: 6,
//   },

//   label: {
//     fontSize: 12,
//     color: "#777",
//   },

//   value: {
//     fontSize: 16,
//     fontWeight: "500",
//   },

//   input: {
//     borderBottomWidth: 1,
//     borderColor: "#ccc",
//     fontSize: 16,
//     paddingVertical: 6,
//   },

//   divider: {
//     height: 1,
//     backgroundColor: "#ddd",
//     marginVertical: 8,
//   },

//   button: {
//     marginTop: 14,
//     backgroundColor: "#2196F3",
//     paddingVertical: 12,
//     borderRadius: 10,
//   },

//   buttonText: {
//     color: "white",
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });


import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Pressable,
} from "react-native";

import MapView, { Marker } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";

import * as Location from "expo-location";
import * as Speech from "expo-speech";
import * as IntentLauncher from "expo-intent-launcher";

/* 🔑 PUT YOUR GOOGLE MAPS KEY HERE */
const GOOGLE_MAPS_API_KEY = "AIzaSyBAzz4HMM-7pnlU0yQ_br1PWT3DsNE_B6w";

export default function HomeScreen({ navigation }) {
  const mapRef = useRef(null);

  const [currentLocation, setCurrentLocation] = useState(null);
  const [destinationText, setDestinationText] = useState("");
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(null); // NAVIGATION | null

  /* -------------------- LOCATION -------------------- */
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Location permission required");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setCurrentLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      Speech.speak(
        "Welcome to SafeStep. Long press anywhere to give a voice command."
      );
    })();

    return () => Speech.stop();
  }, []);

  /* -------------------- ANDROID STT (ROBUST) -------------------- */
const listen = async (prompt) => {
  Speech.speak(prompt);

  try {
    const result = await IntentLauncher.startActivityAsync(
      "android.speech.action.RECOGNIZE_SPEECH",
      {
        extra: {
          "android.speech.extra.LANGUAGE_MODEL": "free_form",
          "android.speech.extra.LANGUAGE": "en-IN",
          "android.speech.extra.PROMPT": prompt,
        },
      }
    );

    console.log("RAW STT RESULT:", result);

    // ✅ CORRECT EXTRACTION (THIS IS THE KEY FIX)
    const spoken =
      result?.extra?.["android.speech.extra.RESULTS"]?.[0];

    console.log("FINAL SPOKEN TEXT:", spoken);

    return spoken ? spoken.toLowerCase() : null;
  } catch (err) {
    console.log("STT ERROR:", err);
    return null;
  }
};

  /* -------------------- COMMAND HANDLER -------------------- */
  const handleCommand = async () => {
    const spoken = await listen(
      "Say start navigation, currency, or emergency"
    );

    if (!spoken) {
      Speech.speak("I did not hear any command");
      return;
    }

    console.log("COMMAND:", spoken);

    if (
      spoken.includes("navigation") ||
      spoken.includes("navigate") ||
      spoken.includes("route")
    ) {
      setMode("NAVIGATION");
      Speech.speak(
        "Navigation selected. Tap once and say your destination."
      );
      return;
    }

    if (
      spoken.includes("currency") ||
      spoken.includes("money") ||
      spoken.includes("note")
    ) {
      Speech.speak("Opening currency recognition");
      navigation.navigate("Currency");
      return;
    }

    if (
      spoken.includes("sos") ||
      spoken.includes("emergency") ||
      spoken.includes("help")
    ) {
      Speech.speak("Emergency activated");
      navigation.navigate("SOS");
      return;
    }

    Speech.speak(`Command not recognised. You said ${spoken}`);
  };

  /* -------------------- DESTINATION (VOICE) -------------------- */
  const handleDestinationVoice = async () => {
    if (mode !== "NAVIGATION") return;

    const spoken = await listen("Please say your destination");

    if (!spoken) {
      Speech.speak("I did not hear the destination");
      return;
    }

    setDestinationText(spoken);
    geocodeDestination(spoken);
  };

  /* -------------------- GEOCODING -------------------- */
  const geocodeDestination = async (text) => {
    if (!text || !currentLocation) return;

    setLoading(true);

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      text
    )}&key=${GOOGLE_MAPS_API_KEY}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      console.log("GEOCODE:", data);

      if (data.status !== "OK") {
        Speech.speak("Destination not found");
        setLoading(false);
        return;
      }

      const loc = data.results[0].geometry.location;

      setDestinationCoords({
        latitude: loc.lat,
        longitude: loc.lng,
      });

      Speech.speak(`Starting navigation to ${text}`);
    } catch (err) {
      Speech.speak("Network error");
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- LOADING -------------------- */
  if (!currentLocation) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
        <Text>Fetching location…</Text>
      </View>
    );
  }

  /* -------------------- UI -------------------- */
  return (
    <Pressable
      style={{ flex: 1 }}
      onLongPress={handleCommand}
      onPress={handleDestinationVoice}
      delayLongPress={600}
    >
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        showsUserLocation
        initialRegion={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {destinationCoords && (
          <>
            <Marker coordinate={destinationCoords} />

            <MapViewDirections
              origin={currentLocation}
              destination={destinationCoords}
              apikey={GOOGLE_MAPS_API_KEY}
              mode="WALKING"
              strokeWidth={6}
              strokeColor="blue"
              onReady={(result) => {
                mapRef.current.fitToCoordinates(result.coordinates, {
                  edgePadding: {
                    top: 100,
                    bottom: 300,
                    left: 50,
                    right: 50,
                  },
                });

                const firstStep =
                  result.legs[0].steps[0].html_instructions.replace(
                    /<[^>]+>/g,
                    ""
                  );
                Speech.speak(firstStep);
              }}
            />
          </>
        )}
      </MapView>

      {/* FLOATING CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>SafeStep</Text>
        <Text style={styles.subtitle}>
          Long press → command | Tap → destination
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Or type destination"
          value={destinationText}
          onChangeText={setDestinationText}
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={() => geocodeDestination(destinationText)}
        >
          <Text style={styles.btnText}>
            {loading ? "Finding route…" : "Start Navigation"}
          </Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

/* -------------------- STYLES -------------------- */
const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    position: "absolute",
    top: 40,
    left: 16,
    right: 16,
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    elevation: 6,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },

  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    fontSize: 16,
    marginTop: 6,
  },

  btn: {
    marginTop: 12,
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 10,
  },

  btnText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});


