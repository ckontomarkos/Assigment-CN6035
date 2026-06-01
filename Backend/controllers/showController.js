const db = require("../db/db");

// Συνάρτηση για εμφάνιση όλων των διαθέσιμων παραστάσεων
const getShows = (req, res) => {

    const sql = `SELECT shows.id, shows.title, shows.description, shows.duration, shows.age_rating, theatres.name AS theatre_name, theatres.location FROM shows JOIN theatres ON shows.theatre_id = theatres.id`;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({message: "Error fetching shows"});
        }

        res.json(results);
    });
};

// Συνάρτηση για εμφάνιση των διαθέσιμων showtimes μιας παράστασης
const getShowtimes = (req, res) => {

    const { showId } = req.params;

    // Query που φέρνει όλα τα showtimes για τη συγκεκριμένη παράσταση
    const sql = `SELECT * FROM showtimes WHERE show_id = ?`;

    db.query(sql, [showId], (err, results) => {

        if (err) {
            return res.status(500).json({message: "Error fetching showtimes"});
        }
        
        // Επιστροφή των showtimes στο frontend
        res.json(results);
    });
};

module.exports = {
    getShows,
    getShowtimes
};