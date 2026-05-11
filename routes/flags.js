const express = require("express");
const router = express.Router();
const db = require("../database/db");



// GET all feature flags
router.get("/", (req, res) => {

    db.all("SELECT * FROM feature_flags", [], (err, rows) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(rows);

    });

});



// ADD feature flag
router.post("/", (req, res) => {

    const { feature_name, enabled } = req.body;

    const sql = `
        INSERT INTO feature_flags (feature_name, enabled)
        VALUES (?, ?)
    `;

    db.run(sql, [feature_name, enabled], function(err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Feature flag added",
            id: this.lastID
        });

    });

});



// UPDATE feature flag
router.put("/:id", (req, res) => {

    const { enabled } = req.body;

    const sql = `
        UPDATE feature_flags
        SET enabled = ?
        WHERE id = ?
    `;

    db.run(sql, [enabled, req.params.id], function(err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Feature flag updated"
        });

    });

});



// DELETE feature flag
router.delete("/:id", (req, res) => {

    const sql = `
        DELETE FROM feature_flags
        WHERE id = ?
    `;

    db.run(sql, [req.params.id], function(err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Feature flag deleted"
        });

    });

});
router.post("/signup", (req, res) => {
    const { username, password, role, organization_id } = req.body;

    db.run(
        `INSERT INTO users (username, password, role, organization_id)
         VALUES (?, ?, ?, ?)`,
        [username, password, role, organization_id],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({
                id: this.lastID,
                username,
                role,
                organization_id
            });
        }
    );
});
router.post("/login", (req, res) =>  {
    const { username, password } = req.body;

    db.get(
        `SELECT * FROM users WHERE username = ? AND password = ?`,
        [username, password],
        (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (!row) {
                return res.status(401).json({
                    message: "Invalid credentials"
                });
            }

            res.json({
                message: "Login successful",
                user: row
            });
        }
    );
});





module.exports = router;