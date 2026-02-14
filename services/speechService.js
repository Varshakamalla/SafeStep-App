import { Platform } from "react-native";
import * as IntentLauncher from "expo-intent-launcher";
import * as Speech from "expo-speech";

export const startSpeechRecognition = async () => {
  if (Platform.OS === "android") {
    // Opens Google Assistant
    await IntentLauncher.startActivityAsync(
      IntentLauncher.ActivityAction.VOICE_COMMAND
    );
  } else {
    // iOS: Tell user to speak to Siri
    Speech.speak(
      "Please speak your command after the beep using Siri"
    );
  }
};
