const express = require("express");
const cors = require("cors");

const { poolPromise } = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Veltara Bank API is running");
});

app.get("/customers", async (req, res) => {
    try {
        const pool = await poolPromise;

        const result = await pool.request().query(
            "SELECT * FROM Customers"
        );

        res.json(result.recordset);

    } catch (error) {
        res.status(500).json({
            message: "Database error"
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});