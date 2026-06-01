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

import { useLocalSearchParams } from "expo-router";
import { useWindowDimensions } from "react-native";

export default function ShowtimesScreen() {

    const {
        showId,
        title,
        theatre,
    } = useLocalSearchParams();

    // State που αποθηκεύει όλα τα διαθέσιμα showtimes
    const [showtimes, setShowtimes] = useState([]);

    const { width } = useWindowDimensions();
    const isWide = width >= 800;

    // State που αποθηκεύει πόσα εισιτήρια επέλεξε ο χρήστης
    const [ticketCounts, setTicketCounts] = useState({});

    // Φόρτωση των showtimes μόλις ανοίξει η σελίδα
    useEffect(() => {fetchShowtimes();  
    }, []);

    // Ανάκτηση showtimes από το backend
    const fetchShowtimes = async () => {

        try {

            const response = await axios.get(`http://192.168.1.11:5000/api/shows/${showId}/showtimes`);

            setShowtimes(response.data);

        } catch (error) {

            console.log(
                error.response?.data ||
                error.message
            );
        }
    };
    // Αύξηση αριθμού εισιτηρίων
    const increaseTickets = (showtimeId, availableSeats) => {

        setTicketCounts((prev) => {

            const current = prev[showtimeId] || 1;

            if (current >= availableSeats) {
                return prev;
            }

            return {
                ...prev,
                [showtimeId]: current + 1,
            };
        });
    };
    // Μείωση αριθμού εισιτηρίων
    const decreaseTickets = (showtimeId) => {

        setTicketCounts((prev) => ({

            ...prev,

            [showtimeId]: Math.max(1, (prev[showtimeId] || 1) - 1)
        }));
    };
    
    // Συνάρτηση που δημιουργεί νέα κράτηση εισιτηρίων
    const reserveSeats = async (
        showtimeId
    ) => {

        try {
            // Παίρνω το JWT token του συνδεδεμένου χρήστη για να γίνει authentication στο backend
            const token = await getToken();

            // Παίρνω πόσα εισιτήρια επέλεξε ο χρήστης με προεπιλογή 1
            const tickets = ticketCounts[showtimeId] || 1;

            // Αποστολή request στο backend για δημιουργία κράτησης
            const response = await axios.post("http://192.168.1.11:5000/api/reservations",
                { showtime_id: showtimeId, tickets },
                { headers: { Authorization: `Bearer ${token}` } });

            Alert.alert("Success", response.data.message);
            
            //Refresh των showtimes
            fetchShowtimes();

        } catch (error) {
            Alert.alert("Error", error.response?.data?.message || "Reservation failed");
        }
    };

    return (

        <View style={styles.container}>

            <Text style={styles.showTitle}>{title}</Text>

            <Text style={styles.showTheatre}>{theatre}</Text>

            <Text style={styles.title}>Showtimes</Text>

            <FlatList data={showtimes} keyExtractor={(item) => item.id.toString()} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40, alignItems: "center", }} renderItem={({ item }) => {

                const tickets = ticketCounts[item.id] || 1;

                    return (
                        <View style={[styles.card, isWide && styles.cardRow]}>
                            <View style={isWide ? styles.leftCol : null}>
                                <Text style={styles.date}> {new Date(item.show_date).toLocaleString()}</Text>
                                <Text style={styles.info}>Available Seats: {" "} {item.available_seats}</Text>
                            </View>

                            <View style={isWide ? styles.rightCol : null}>
                                <View style={styles.ticketContainer}>
                                    <TouchableOpacity style={styles.ticketButton} onPress={() => decreaseTickets(item.id)}>
                                        <Text style={styles.ticketButtonText}>−</Text>
                                    </TouchableOpacity>

                                    <Text style={styles.ticketCount}>{tickets}</Text>

                                    <TouchableOpacity style={[styles.ticketButton, tickets >= item.available_seats && styles.disabledTicketButton]}
                                        disabled={tickets >= item.available_seats} onPress={() => increaseTickets(item.id, item.available_seats)}>
                                        <Text style={styles.ticketButtonText}>+</Text>
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity disabled={item.available_seats <= 0} style={[styles.reserveButton, item.available_seats <= 0 && styles.disabledButton]} onPress={() => reserveSeats(item.id)}>
                                    <Text style={styles.reserveButtonText}> {item.available_seats <= 0 ? "Sold Out" : `Reserve ${tickets} Seat${tickets > 1 ? "s" : ""}`}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    );
            }} />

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

    showTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#0F172A",
        textAlign: "center",
        marginBottom: 8,
    },

    showTheatre: {
        fontSize: 16,
        color: "#8b5cf6",
        textAlign: "center",
        marginBottom: 12,
    },

    title: {
        fontSize: 20,
        fontWeight: "700",
        color: "#0F172A",
        textAlign: "center",
        marginBottom: 16,
    },

    card: {
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 12,
        marginBottom: 14,
        borderWidth: 0,
        width: "100%",
        maxWidth: 420,
    },

    cardRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },

    leftCol: {
        flex: 1,
        paddingRight: 10,
    },

    rightCol: {
        width: 180,
        alignItems: "center",
    },

    date: {
        color: "#0F172A",
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 10,
    },

    info: {
        color: "#475569",
        fontSize: 14,
        marginBottom: 10,
    },

    ticketContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 12,
        marginBottom: 16,
    },

    ticketButton: {
        backgroundColor: "#8b5cf6",
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
    },

    disabledTicketButton: {
        backgroundColor: "#475569",
    },

    ticketButtonText: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "700",
    },

    ticketCount: {
        color: "#0F172A",
        fontSize: 20,
        fontWeight: "700",
        marginHorizontal: 24,
    },

    reserveButton: {
        backgroundColor: "#8b5cf6",
        padding: 12,
        borderRadius: 10,
        marginTop: 8,
    },

    disabledButton: {
        backgroundColor: "#475569",
    },

    reserveButtonText: {
        color: "#FFFFFF",
        textAlign: "center",
        fontWeight: "700",
        fontSize: 16,
    },

});