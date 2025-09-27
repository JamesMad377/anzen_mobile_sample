// sources/screens/security/SecurityActionScreen.js

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function SecurityActionScreen({ route, navigation }) {
  const { selectedGate } = route.params;

  const handleAction = (action) => {
    // Navigate to SecurityInfoScreen first, then proceed to home after collecting name
    navigation.navigate("SecurityInfo", { 
      selectedGate: selectedGate, 
      initialAction: action.toLowerCase() 
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selected Gate</Text>
      <Text style={styles.gateName}>{selectedGate.name}</Text>
      <Text style={styles.gateAddress}>{selectedGate.address}</Text>

      <Text style={styles.subtitle}>Which Point are you going to track?</Text>

      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: "#27AE60" }]}
        onPress={() => handleAction("Entry")}
      >
        <Text style={styles.actionText}>Entry</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: "#C0392B" }]}
        onPress={() => handleAction("Exit")}
      >
        <Text style={styles.actionText}>Exit</Text>
      </TouchableOpacity>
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
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  gateName: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  gateAddress: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    marginVertical: 15,
    textAlign: "center",
  },
  actionButton: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  actionText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
  },
});
