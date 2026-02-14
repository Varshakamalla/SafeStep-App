import { Audio } from "expo-av";

export const startIOSSpeech = async () => {
  await Audio.requestPermissionsAsync();
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
  });

  // Apple handles speech UI automatically
  // User speaks → text recognized
};
