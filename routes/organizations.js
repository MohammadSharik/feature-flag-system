const express = require("express");
const router = express.Router();
const db = require("../database/db");

router.get("/", (req, res) => {
    db.all("SELECT * FROM organizations", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

router.post("/", (req, res) => {
    const { name } = req.body;

    db.run(
        "INSERT INTO organizations (name) VALUES (?)",
        [name],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({
                    id: this.lastID,
                    name
                });
            }
        }
    );
});

module.exports = router;