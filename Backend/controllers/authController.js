const db = require("../db/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Συνάρτηση για εγγραφή νέου χρήστη
const registerUser = async (req, res) => {

    const { name, email, password } = req.body;

    // Έλεγχος ώστε να μην υπάρχουν κενά πεδία
    if (!name || !email || !password) {
        return res.status(400).json({message: "All fields are required"});
    }

    try {

        // Κρυπτογράφηση του κωδικού πριν αποθηκευτεί στη βάση
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql ="INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, hashedPassword], (err, result) => {

                if (err) {

                    return res.status(500).json({message: "Registration failed", error: err});
                }

                res.status(201).json({message: "User registered successfully"});
            }
        );

    } catch (error) {

        res.status(500).json({message: "Server error", error});
    }
};

// Συνάρτηση σύνδεσης χρήστη
const loginUser = (req, res) => {

    const { email, password } = req.body;

    // Αναζήτηση χρήστη με βάση το email
    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({message: "Server error"});
        }

        if (results.length === 0) {
            return res.status(401).json({message: "Invalid email or password"});
        }

        const user = results[0];

        // Σύγκριση του κωδικού που έδωσε ο χρήστης με τον κρυπτογραφημένο κωδικό της βάσης
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({message: "Invalid email or password"});
        }

        // Δημιουργία JWT token για authentication
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({ message: "Login successful", token: token.trim()});
    });
};

//Για τα routes
module.exports = {
    registerUser,
    loginUser
};