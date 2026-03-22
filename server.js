const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

let complaints = [];

// Add complaint
app.post('/complaint', (req, res) => {
    let data = req.body;
    data.status = "Pending";
    complaints.push(data);
    res.send("Complaint added");
});

// Get all complaints
app.get('/complaints', (req, res) => {
    res.json(complaints);
});

// Resolve complaint
app.get('/resolve/:id', (req, res) => {
    let id = req.params.id;
    if (complaints[id]) {
        complaints[id].status = "Resolved";
    }
    res.send("Updated");
});

const PORT = 3000;
app.listen(PORT, () => console.log("Server running on 3000"));