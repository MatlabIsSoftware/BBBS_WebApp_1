const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const LOGIN_FILE = 'login-count.json';

// Initialize login count file if it doesn't exist
if (!fs.existsSync(LOGIN_FILE)) {
    fs.writeFileSync(LOGIN_FILE, JSON.stringify({ count: 0 }));
}

// Serve static files
app.use(express.static(__dirname));

// API endpoint to get and increment login count
app.get('/api/login', (req, res) => {
    try {
        // Read current count
        const data = JSON.parse(fs.readFileSync(LOGIN_FILE, 'utf8'));

        // Increment count
        data.count += 1;

        // Save updated count
        fs.writeFileSync(LOGIN_FILE, JSON.stringify(data));

        // Return count
        res.json({ count: data.count });
    } catch (error) {
        console.error('Error handling login:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});
