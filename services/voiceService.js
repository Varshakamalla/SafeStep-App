import Voice from '@react-native-voice/voice';

export const startListening = async (onResult, onError) => {
  try {
    Voice.onSpeechResults = (event) => {
      const text = event.value?.[0];
      if (text) onResult(text.toLowerCase());
    };

    Voice.onSpeechError = (event) => {
      if (onError) onError(event.error);
    };

    await Voice.start('en-IN');
  } catch (err) {
    console.log('Voice start error:', err);
  }
};

export const stopListening = async () => {
  try {
    await Voice.stop();
    await Voice.destroy();
  } catch (err) {
    console.log('Voice stop error:', err);
  }
};