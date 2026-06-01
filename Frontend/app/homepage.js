
import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "expo-router";

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import axios from "axios";

export default function Homepage() {

  const [shows, setShows] =
    useState([]);

  const { width } = useWindowDimensions();
  const numColumns = width >= 800 ? 2 : 1;

  const router = useRouter();

  useEffect(() => {
    fetchShows();
  }, []);

  const fetchShows = async () => {

    try {

      const response = await axios.get(
        "http://192.168.1.11:5000/api/shows"
      );

      setShows(response.data);

    } catch (error) {

      console.log(error.response?.data || error.message);
    }
  };

  const handleLogout = () => {router.replace("/login");
 };

  return (

    <View style={styles.container}>

      <View style={styles.topBar}>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text></TouchableOpacity>

      </View>
      <Text style={styles.title}>Theatre Shows</Text>

      <TouchableOpacity style={styles.reservationButton} onPress={() => router.push("/reservations")}>
        <Text style={styles.buttonText}>My Reservations</Text></TouchableOpacity>

      <FlatList
        data={shows}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { justifyContent: "space-between" } : null}
        renderItem={({ item }) => (
          <View style={[styles.card, numColumns > 1 && styles.cardWide]}>
            <Text style={styles.movie}>{item.title}</Text>

            <Text style={styles.description}>{item.description}</Text>

            <Text style={styles.info}>Duration: {item.duration} mins</Text>

            <Text style={styles.info}>Age Rating: {item.age_rating}</Text>

            <Text style={styles.info}>Theatre: {item.theatre_name}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                router.push({ pathname: "/showtimes", params: { showId: item.id, title: item.title, theatre: item.theatre_name } })
              }
            >
              <Text style={styles.buttonText}>View Showtimes</Text>
            </TouchableOpacity>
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
    paddingTop: 40,
    alignItems: "center",
  },

  topBar: {
    width: "100%",
    alignItems: "flex-end",
    marginBottom: 18,
  },

  logoutButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "left",
    color: "#0F172A",
    alignSelf: "flex-start",
    paddingLeft: 16,
  },

  reservationButton: {
    backgroundColor: "#8b5cf6",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    width: "100%",
    maxWidth: 420,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    padding: 24,
    paddingBottom: 28,
    borderRadius: 16,
    borderWidth: 0,
    marginHorizontal: 12,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  movie: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
    color: "#0F172A",
  },

  cardWide: {
    flexBasis: "48%",
  },

  description: {
    fontSize: 14,
    marginBottom: 12,
    color: "#475569",
    lineHeight: 20,
  },

  info: {
    fontSize: 16,
    marginBottom: 12,
    color: "#94A3B8",
  },

   button: {
    backgroundColor: "#8b5cf6",
    padding: 14,
    borderRadius: 10,
    marginTop: 8,
    alignSelf: "stretch",   
    width: "100%",
    maxWidth: "100%",
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

});