import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { useState } from "react";

import axios from "axios";

import { useRouter } from "expo-router";
import { saveToken } from "../utils/tokenStorage";

export default function LoginScreen() {

  const router = useRouter();

  // State για αποθήκευση email και password
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  // Συνάρτηση σύνδεσης χρήστη  
  const handleLogin = async () => {

    try {
      
      // Αποστολή στοιχείων login στο backend
      const response = await axios.post(
        "http://192.168.1.11:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // Αποθήκευση του JWT token = response.data.token.replace(/'/g, "").trim();
      const token = response.data.token.replace(/'/g, "").trim();

      console.log("RAW TOKEN:", token);
      await saveToken(token);

      Alert.alert("Success", "Login successful");

      router.replace("/homepage");

    } catch (error) {

      console.log(error);

      Alert.alert("Error", error.response?.data?.message || "Login failed");
    }
  };

  return (

    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>Theater Booking Login</Text>

        <View style={styles.row}>
          <TextInput placeholder="Email" placeholderTextColor="#94A3B8" style={styles.input} value={email} onChangeText={setEmail} />

          <TextInput placeholder="Password" placeholderTextColor="#94A3B8" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text></TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.link}>Create Account</Text></TouchableOpacity>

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
    fontWeight: "bold",
    fontSize: 16,
  },

  link: {
    marginTop: 24,
    textAlign: "center",
    color: "#8b5cf6",
    fontSize: 15,
  },

  row: {
    width: "100%",
    flexDirection: "column",
    gap: 6,
  }

});
