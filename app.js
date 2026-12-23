const express = require('express');
const app = express();

const profileRoutes = require('./routes/profileRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Portfolio API is running' });
});

app.use('/api/profiles', profileRoutes);
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        error: status === 500 ? "Server error" : err.message
    });
});
module.exports = app;