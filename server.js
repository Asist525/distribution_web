const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, './'))); // Serve static files

// Initialize SQLite Database
const db = new sqlite3.Database('./inquiries.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            company TEXT,
            area INTEGER,
            message TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// Inquiry API
app.post('/api/inquiry', (req, res) => {
    const { name, phone, company, area, message } = req.body;
    const sql = `INSERT INTO inquiries (name, phone, company, area, message) VALUES (?, ?, ?, ?, ?)`;
    const params = [name, phone, company, area, message];

    db.run(sql, params, function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: err.message });
        }
        console.log(`New inquiry added with ID: ${this.lastID}`);
        res.json({ message: 'Success', id: this.lastID });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
