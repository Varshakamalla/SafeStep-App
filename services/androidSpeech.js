import * as IntentLauncher from "expo-intent-launcher";

export const startAndroidSpeech = async () => {
  await IntentLauncher.startActivityAsync(
    "android.speech.action.RECOGNIZE_SPEECH",
    {
      extra: {
        "android.speech.extra.LANGUAGE_MODEL":
          "android.speech.extra.LANGUAGE_MODEL_FREE_FORM",
        "android.speech.extra.LANGUAGE": "en-IN",
        "android.speech.extra.PROMPT": "Speak now",
      },
    }
  );
};
