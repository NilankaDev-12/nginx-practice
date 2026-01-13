const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const replicaApp = process.env.APP_NAME;

// Serve the index.html file
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
    console.log(`Request served by ${replicaApp}`);
});

// Start the server
app.listen(PORT, () => {
    console.log(`${replicaApp} is running at http://localhost:${PORT}`);
});
