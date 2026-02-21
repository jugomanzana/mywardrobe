const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
require('./config/database'); // Initialize database connection
const { seedCategories } = require('./database/seeder');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const authRoutes = require('./routes/auth.routes');
const prendasRoutes = require('./routes/prendas.routes');
const categoriasRoutes = require('./routes/categorias.routes');

app.use('/api/auth', authRoutes);
app.use('/api/prendas', prendasRoutes);
app.use('/api/categorias', categoriasRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'MyWardrobe API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        error: {
            message: err.message || 'Internal Server Error'
        }
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);

    // Seed database with base data
    const { seedCategories, seedTestUser } = require('./database/seeder');
    await seedCategories();
    await seedTestUser();
});
