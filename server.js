const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); 

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",         
  password: "root1234", 
  database: "hotel_reservation"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

// POST route
app.post("/reserve", (req, res) => {
  const { name, email, roomType, checkin, checkout } = req.body;
  const sql = `
    INSERT INTO reservations (name, email, room_type, checkin_date, checkout_date)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [name, email, roomType, checkin, checkout], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err);
      res.json({ message: "❌ Failed to reserve room" });
    } else {
      res.json({ message: "✅ Reservation successful!" });
    }
  });
});
// console.log("🟢 Received data:", req.body);


// GET route
app.get("/reservations", (req, res) => {
  db.query("SELECT * FROM reservations", (err, results) => {
    if (err) {
      console.error("❌ Error fetching data:", err);
      res.status(500).json([]);
    } else {
      res.json(results);
    }
  });
});

// Server start
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
