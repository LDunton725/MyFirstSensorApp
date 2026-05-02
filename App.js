// Import React and hooks
import React, { useEffect, useState } from 'react';

// Import basic UI components
import { StyleSheet, Text, View } from 'react-native';

// Import the accelerometer sensor
import { Accelerometer } from 'expo-sensors';

export default function App() {

  // Store X, Y, Z values from the sensor
  const [data, setData] = useState({
    x: 0,
    y: 0,
    z: 0,
  });

  // Run when app starts
  useEffect(() => {

    // Listen for accelerometer changes
    const subscription = Accelerometer.addListener(accelerometerData => {
      setData(accelerometerData); // update values
    });

    // Set how fast data updates (milliseconds)
    Accelerometer.setUpdateInterval(500);

    // Stop listening when app closes
    return () => {
      subscription && subscription.remove();
    };

  }, []);

  // Display values on screen
  return (
    <View style={styles.container}>

      {/* Title */}
      <Text style={styles.title}>Accelerometer Data</Text>

      {/* Show X, Y, Z values */}
      <Text style={styles.text}>X: {data.x.toFixed(2)}</Text>
      <Text style={styles.text}>Y: {data.y.toFixed(2)}</Text>
      <Text style={styles.text}>Z: {data.z.toFixed(2)}</Text>

      {/* Instructions */}
      <Text style={styles.instructions}>
        Move sliders in emulator to change values
      </Text>

    </View>
  );
}

// Styles for the app
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    color: 'white',
    marginBottom: 20,
  },
  text: {
    fontSize: 22,
    color: '#00ffcc',
    marginVertical: 5,
  },
  instructions: {
    marginTop: 20,
    color: '#aaa',
  },
});