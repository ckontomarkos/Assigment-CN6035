import { useState } from "react";
import { useWindowDimensions } from "react-native";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import axios from "axios";
import { useRouter } from "expo-router";

export default function RegisterScreen() {

  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  // Συνάρτηση εγγραφής νέου χρήστη
  const handleRegister = async () => {
    console.log("handleRegister called", { name, email });
    try {
      // Αποστολή των στοιχείων στο backend
      console.log("Posting to http://192.168.1.11:5000/api/auth/register");
      const response = await axios.post(
        "http://192.168.1.11:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      console.log("REGISTER RESPONSE:", response.data);
      Alert.alert("Success", response.data.message);
      router.push("/login");

    } catch (error) {

      console.log("REGISTER ERROR:", error.message);
      console.log(error);

      console.log("RESPONSE:", error.response?.data);

      Alert.alert(
        "Registration Error",
        JSON.stringify(error.response?.data || error.message)
      );
    }
  };

  return (

    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>Create Account</Text>

        <View style={[styles.row, isWide && styles.rowWide]}>
          <TextInput placeholder="Name" placeholderTextColor="#94A3B8" style={[styles.input, isWide && styles.inputHalf]} value={name} onChangeText={setName} />

          <TextInput placeholder="Email" placeholderTextColor="#94A3B8" style={[styles.input, isWide && styles.inputHalf]} value={email} onChangeText={setEmail} />
        </View>

        <TextInput placeholder="Password" placeholderTextColor="#94A3B8" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>

          <Text style={styles.buttonText}>Register</Text></TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>

          <Text style={styles.link}>Already have an account? Login</Text></TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F172A",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
    borderWidth: 0,
    marginHorizontal: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "left",
    marginBottom: 18,
    color: "#0F172A",
    letterSpacing: 0.5,
  },

  input: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    color: "#0F172A",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#8b5cf6",
    padding: 14,
    borderRadius: 10,
    marginTop: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  link: {
    marginTop: 18,
    textAlign: "center",
    color: "#8b5cf6",
    fontSize: 14,
  }

  ,row: {
    width: "100%",
    flexDirection: "column",
    gap: 6,
  },

  rowWide: {
    flexDirection: "row",
    gap: 12,
  },

  inputHalf: {
    flex: 1,
  }

});