import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Landing from './src/pages/Landing';

export default function App() {
  return (
    <View >
      <Landing/>
      <StatusBar style="auto" />
    </View>
  );
}

