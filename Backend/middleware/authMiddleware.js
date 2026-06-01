const jwt = require("jsonwebtoken");

// Middleware για έλεγχο του JWT token
const verifyToken = (
    req,
    res,
    next
) => {

    // Παίρνω το Authorization header από το request
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:");
    console.log(authHeader);

    if (!authHeader) {

        return res.status(401).json({ message: "Access denied" });
    }

    // Απομονώνω το token από το "Bearer TOKEN"
    const token = authHeader.split(" ")[1];

    console.log("TOKEN:");
    console.log(token);

    try {

        // Έλεγχος εγκυρότητας του JWT token
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        console.log("VERIFIED:");
        console.log(verified);
        // Αποθηκεύω τα στοιχεία του χρήστη στο request ώστε να χρησιμοποιηθούν στα επόμενα routes
        req.user = verified;

        next();

    } catch (error) {

        console.log("JWT ERROR:");
        console.log(error);

        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = verifyToken;