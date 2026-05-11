const express = require("express");
const db = require("./database/db");

const flagRoutes = require("./routes/flags");
const organizationRoutes = require("./routes/organizations");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.use("/flags", flagRoutes);
app.use("/organizations", organizationRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
