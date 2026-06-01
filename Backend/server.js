require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Εκτέλεση της σύνδεσης με τη βάση δεδομένων
require("./db/db");

// Εισαγωγή των routes της εφαρμογής
const authRoutes = require("./routes/authRoutes");
const showRoutes = require("./routes/showRoutes");
const reservationRoutes =
require("./routes/reservationRoutes");
//Επικοινωνία frontend-backend
app.use(cors());
//JSON requests μετατρέπονται σε JS objects
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/shows", showRoutes);
app.use("/api", reservationRoutes);

// Απλό route για έλεγχο ότι το API λειτουργεί
app.get("/", (req, res) => {res.send("API is running");

});

const PORT = 5000;

app.listen(PORT, () => {console.log(`Server running on port ${PORT}`);
});