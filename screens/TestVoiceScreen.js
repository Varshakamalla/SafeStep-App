import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import { startListening, stopListening } from '../services/voiceService';

export default function TestVoiceScreen() {

  const onResult = (text) => {
    console.log('User said:', text);
    Speech.speak(`You said ${text}`);
  };

  return (
    <Pressable
      style={styles.container}
      onLongPress={() => {
        Speech.speak('Listening');
        startListening(onResult);
      }}
      onPressOut={stopListening}
    >
      <Text style={styles.text}>Long press and speak</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 22 }
});