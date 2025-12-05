import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('');

  useEffect(() => {
    loadValue();
  }, []);

  const saveValue = async () => {
    await AsyncStorage.setItem('dato', text);
    console.log('Valor guardado:', text);
  };

  const loadValue = async () => {
    const value = await AsyncStorage.getItem('dato');
    if (value) setSaved(value);
  };

  return (
    <View style={styles.container}>
      <Text>Prueba AsyncStorage 🚀</Text>

      <TextInput
        style={styles.input}
        placeholder="Escribe algo..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Guardar" onPress={saveValue} />
      <Button title="Cargar" onPress={loadValue} />

      <Text style={styles.result}>Valor guardado: {saved}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap:10 },
  input: { borderWidth: 1, width: 200, padding: 10 },
  result: { marginTop: 20, fontSize: 18, fontWeight: 'bold' }
});
