const express = require('express');
const path = require('path');
const dotenv = require('dotenv');


dotenv.config();
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// Set EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const webRoutes = require('./routes/web');
app.use('/', webRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to Node.js Import/Export Project</h1><p>Use /import or /export</p>');
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
