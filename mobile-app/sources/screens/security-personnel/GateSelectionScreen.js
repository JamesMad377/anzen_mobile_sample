
// sources/screens/security/GateSelectionScreen.js

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function GateSelectionScreen({ navigation }) {
  const gates = [
    { id: 1, name: "Gate 1", address: "Pedro Santos Ave, Bagumbayan Sur" },
    { id: 2, name: "Gate 2", address: "Sta Cruz St, Sta Cruz" },
    { id: 3, name: "Gate 3", address: "Magnolia St, Bagumbayan Sur" },
  ];

  const handleSelectGate = (gate) => {
    // Pass selected gate to the next screen
    navigation.navigate("SecurityAction", { selectedGate: gate });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your Gate</Text>
      
      {gates.map((gate) => (
        <TouchableOpacity
          key={gate.id}
          style={styles.gateButton}
          onPress={() => handleSelectGate(gate)}
        >
          <Text style={styles.gateName}>{gate.name}</Text>
          <Text style={styles.gateAddress}>{gate.address}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  gateButton: {
    backgroundColor: "#1A237E",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  gateName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  gateAddress: {
    color: "#e0e0e0",
    fontSize: 14,
    marginTop: 5,
  },
});
