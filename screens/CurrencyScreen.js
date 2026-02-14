// import React, { useEffect, useRef, useState } from "react";
// import { View, Text, StyleSheet, Pressable } from "react-native";
// import { CameraView, useCameraPermissions } from "expo-camera";
// import * as Speech from "expo-speech";
// import { detectCurrency } from "../services/currencyService";

// export default function CurrencyScreen() {
//   const cameraRef = useRef(null);
//   const [permission, requestPermission] = useCameraPermissions();

//   const [isScanning, setIsScanning] = useState(false);
//   const [result, setResult] = useState(null);
//   const intervalRef = useRef(null);

//   /* 🔊 Speak only once when screen opens */
//   useEffect(() => {
//     Speech.stop();
//     Speech.speak(
//       "Currency recognition started. Long press anywhere and hold the note in front of the camera.",
//       { rate: 0.9 }
//     );

//     return () => {
//       stopScanning();
//       Speech.stop();
//     };
//   }, []);

//   /* 🟢 Start scanning */
//   const startScanning = async () => {
//     if (!permission?.granted) {
//       await requestPermission();
//       return;
//     }

//     if (isScanning) return;

//     Speech.stop();
//     Speech.speak("Scanning started. Please hold the note steadily.");

//     setIsScanning(true);
//     setResult(null);

//     intervalRef.current = setInterval(async () => {
//       if (!cameraRef.current) return;

//       try {
//         const photo = await cameraRef.current.takePictureAsync({
//           quality: 0.4,
//           skipProcessing: true,
//         });

//         const res = await detectCurrency(photo.uri);

//         if (res?.detected) {
//           Speech.stop();
//           Speech.speak(`This is ${res.currency}`, { rate: 0.85 });

//           setResult(res.currency);
//           stopScanning();

//           // 🔄 Reset after 4 seconds
//           setTimeout(() => {
//             setResult(null);
//             startScanning();
//           }, 4000);
//         }
//       } catch (err) {
//         console.log("Detection error:", err.message);
//       }
//     }, 2500);
//   };

//   /* 🔴 Stop scanning */
//   const stopScanning = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }
//     setIsScanning(false);
//   };

//   if (!permission) return <View />;
//   if (!permission.granted)
//     return (
//       <View style={styles.center}>
//         <Text style={styles.text}>Camera permission required</Text>
//       </View>
//     );

//   return (
//     <Pressable style={styles.container} onLongPress={startScanning}>
//       <CameraView
//         ref={cameraRef}
//         style={styles.camera}
//         facing="back"
//       />

//       <View style={styles.overlay}>
//         <Text style={styles.title}>Currency Recognition</Text>

//         {!result ? (
//           <Text style={styles.instruction}>
//             Long press anywhere and hold note in front of camera
//           </Text>
//         ) : (
//           <Text style={styles.result}>{result}</Text>
//         )}
//       </View>
//     </Pressable>
//   );
// }

// /* 🎨 STYLES */
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "black",
//   },
//   camera: {
//     flex: 1,
//   },
//   overlay: {
//     position: "absolute",
//     bottom: 40,
//     left: 20,
//     right: 20,
//     backgroundColor: "rgba(0,0,0,0.75)",
//     padding: 20,
//     borderRadius: 14,
//   },
//   title: {
//     color: "#00FFAA",
//     fontSize: 24,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
//   instruction: {
//     color: "#fff",
//     fontSize: 18,
//     textAlign: "center",
//     marginTop: 12,
//   },
//   result: {
//     color: "#FFD700",
//     fontSize: 26,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginTop: 14,
//   },
//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#000",
//   },
//   text: {
//     color: "#fff",
//     fontSize: 18,
//   },
// });


import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Speech from "expo-speech";
import { detectCurrency } from "../services/currencyService";

export default function CurrencyScreen() {
  const cameraRef = useRef(null);

  const [permission, requestPermission] = useCameraPermissions();
  const [isScanning, setIsScanning] = useState(false);
  const [resultText, setResultText] = useState("");

  /* 🔊 Speak ONCE when screen opens */
  useEffect(() => {
    Speech.stop();
    Speech.speak(
      "Welcome to currency recognition. Long press anywhere to detect the currency.",
      { rate: 0.9 }
    );

    return () => Speech.stop();
  }, []);

  /* 📷 Permission handling */
  if (!permission) {
    return <View style={{ flex: 1, backgroundColor: "black" }} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          Camera permission is required
        </Text>
        <Pressable onPress={requestPermission}>
          <Text style={styles.permissionBtn}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  /* 🖐️ LONG PRESS → ONE DETECTION */
  const handleLongPress = async () => {
    if (isScanning || !cameraRef.current) return;

    try {
      setIsScanning(true);
      setResultText("");

      Speech.stop();
      Speech.speak(
        "Scanning currency. Hold the note steady in front of the camera.",
        { rate: 0.9 }
      );

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.6,
      });

      const res = await detectCurrency(photo.uri);

      if (res?.detected) {
        const spoken = `This is ${res.currency}`;
        setResultText(spoken);
        Speech.speak(spoken, { rate: 0.9 });
      } else {
        setResultText("No currency detected");
        Speech.speak(
          "No currency detected. Please try again.",
          { rate: 0.9 }
        );
      }

      /* 🔁 RESET after 4 seconds */
      setTimeout(() => {
        setResultText("");
        setIsScanning(false);
      }, 4000);

    } catch (err) {
      console.log("Currency error:", err);
      Speech.speak("Detection failed. Please try again.");
      setIsScanning(false);
    }
  };

  /* 🎥 UI */
  return (
    <Pressable
      style={styles.container}
      delayLongPress={500}
      onLongPress={handleLongPress}
    >
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
      />

      <View style={styles.overlay}>
        <Text style={styles.title}>Currency Recognition</Text>

        {resultText ? (
          <Text style={styles.result}>{resultText}</Text>
        ) : (
          <Text style={styles.instruction}>
            Long press anywhere to scan currency
          </Text>
        )}
      </View>
    </Pressable>
  );
}

/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.75)",
    padding: 20,
    borderRadius: 16,
  },
  title: {
    color: "#00FFAA",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  instruction: {
    color: "#ffffff",
    fontSize: 18,
    textAlign: "center",
  },
  result: {
    color: "#FFD700",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  errorText: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
  },
  permissionBtn: {
    color: "#00FFAA",
    fontSize: 18,
    marginTop: 10,
  },
});