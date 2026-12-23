

const express = require('express');

const router = express.Router();

// GET route
router.get('/books', (req, res) => {
    console.log('GET request received');

    res.send('Here is the list of books!');
});

// POST route
router.post('/books', (req, res) => {
    console.log(req.body);

    res.send('Book has been added!');
});

module.exports = router;
