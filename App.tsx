import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Form1 } from './Form1';
import { Form2 } from './Form2';

export default function App() {
  return (
    <SafeAreaView style={{flex: 1}}>
    <View style={styles.container}>
      <StatusBar style="auto" />

    <Form1 />
    <Form2 />

    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
