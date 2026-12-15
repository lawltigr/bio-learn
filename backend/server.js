const express = require("express");
const db = require("./database/db");
const cors = require("cors");
const studentRoutes = require("./routes/students");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/students", studentRoutes);
app.get("/", (req, res) => {
    res.send("BioLearn Backend is running!");
});
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "BioLearn API is working",
        timestamp: new Date().toISOString()
    });
});

app.get("/api/database", (req, res) => {
    const tables = db.prepare(`
    SELECt name
    FROM sqlite_master
    WHERE type = 'table' 
    `).all();
    res.json({
        status: "connected",
        tables: tables
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`
    ================================
    BioLearn Backend Started
    Server: http://localhost:${PORT}
    =================================
    `);
});
