const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./featureflags.db", (err) => {
    if (err) {
        console.log("Database error");
    } else {
        console.log("Connected to SQLite database");
    }
});
db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS organizations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        )
    `);
    db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL,
        organization_id INTEGER
    )
`);

    db.run(`
        CREATE TABLE IF NOT EXISTS feature_flags (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            organization_id INTEGER,
            feature_name TEXT,
            enabled INTEGER
        )
    `);

});

module.exports = db;