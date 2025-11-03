import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState('')

  const calculateHeartRateLow = (220 - Number(age)) * 0.65;
  const calculateHeartRateHigh = (220 - Number(age)) * 0.85;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.header}>Heart Rate Limits Calculator</Text>
        <Text> Enter your age: </Text>
        <TextInput 
          style={styles.input} 
          keyboardType="numeric" 
          value={age}
          onChangeText={setAge}
        />
        <Text style={styles.output}>Lower limit: {calculateHeartRateLow.toFixed(0)} bpm</Text>
        <Text>Upper limit: {calculateHeartRateHigh.toFixed(0)} bpm</Text>
        <StatusBar style="auto" />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    width: '20%',
    padding: 10,
    marginTop: 10,
  },
  output: {
    marginTop: 20,
  },
});
