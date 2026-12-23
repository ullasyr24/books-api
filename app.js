
const express = require('express');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Import book routes
const bookRoutes = require('./routes/bookRoutes');

// Connect router to server
app.use('/', bookRoutes);

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});

