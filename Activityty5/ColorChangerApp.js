import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

const ColorChangerApp = () => {
  const [bgColor, setBgColor] = useState('white');
  
  return (
  <View style={[styles.container, { backgroundColor: bgColor}]}>
    <View style={styles.buttonGroup}>
      <Button title="White" onPress={() => setBgColor('white')}/>
      <Button title="Lightblue" onPress={() => setBgColor('lightblue')}/>
      <Button title="Lightgreen" onPress={() => setBgColor('lightgreen')}/>
    </View>
  </View>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGroup: {
    gap: 10
  },
});

export default ColorChangerApp;