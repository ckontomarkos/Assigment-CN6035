import {
  useEffect,
  useState,
} from "react";

import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import axios from "axios";
import { getToken } from "../utils/tokenStorage";

export default function ReservationsScreen() {

  // State που αποθηκεύει όλες τις κρατήσεις του χρήστη
  const [reservations, setReservations] = useState([]);

  // Φόρτωση κρατήσεων μόλις ανοίξει η σελίδα
  useEffect(() => {
    fetchReservations();
  }, []);

  // Συνάρτηση που φέρνει τις κρατήσεις από το backend
  const fetchReservations = async () => {

    try {
      // Ανάκτηση JWT token
      const token = await getToken();

      // Αποστολή request για λήψη των κρατήσεων
      const response = await axios.get("http://192.168.1.11:5000/api/user/reservations",
        { headers: {Authorization: `Bearer ${token}`}});

      // Αποθήκευση των κρατήσεων στο state
      setReservations(response.data);

    } catch (error) {

      console.log(error.response?.data || error.message);
    }
  };

  // Συνάρτηση ακύρωσης κράτησης
  const cancelReservation = async (
    reservationId
  ) => {

    try {

        // Ανάκτηση token για authentication
        const token = await getToken();

        // Αποστολή request διαγραφής κράτησης
        const response = await axios.delete(`http://192.168.1.11:5000/api/reservations/${reservationId}`,
          {headers: {Authorization:`Bearer ${token}`}});

      Alert.alert("Success", response.data.message);

      //Για refresh
      fetchReservations();

    } catch (error) {

      Alert.alert("Error", error.response?.data?.message || "Cancellation failed");
    }
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>My Reservations</Text>

      <FlatList data={reservations} keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, alignItems: "center" }} ListEmptyComponent={
          <Text style={styles.empty}> No reservations found</Text>
        }

        renderItem={({ item }) => (

          <View style={styles.cardRow}>

            <View style={styles.cardInfo}>
              <Text style={styles.show}>{item.title}</Text>

              <Text style={styles.info}>Tickets: {item.tickets}</Text>

              <Text style={styles.info}>Show Date:{" "}{new Date(item.show_date).toLocaleString()}</Text>
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.button} onPress={() => cancelReservation(item.id)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 24,
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "left",
    marginBottom: 18,
    color: "#0F172A",
    alignSelf: "flex-start",
    paddingLeft: 16,
  },

  empty: {
    textAlign: "center",
    fontSize: 18,
    marginTop: 70,
    color: "#94A3B8",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 0,
    width: "100%",
    maxWidth: 420,


  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },

  cardInfo: {
    flex: 1,
    paddingRight: 8,
  },

  cardActions: {
    width: 120,
    alignItems: "center",
  },
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },

  show: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 18,
    color: "#FFFFFF",
  },

  info: {
    fontSize: 16,
    marginBottom: 12,
    color: "#CBD5E1",
    lineHeight: 24,
  },

  button: {
    backgroundColor: "#DC2626",
    padding: 16,
    borderRadius: 14,
    marginTop: 22,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

});