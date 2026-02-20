const AuthService = require('../services/auth.service');
const { validationResult } = require('express-validator');

const AuthController = {
    // Register new user
    async register(req, res) {
        try {
            // Validate request
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password } = req.body;

            // Call service
            const result = await AuthService.register(email, password);

            res.status(201).json({
                message: 'User registered successfully',
                data: result
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    // Login user
    async login(req, res) {
        try {
            // Validate request
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password } = req.body;

            // Call service
            const result = await AuthService.login(email, password);

            res.status(200).json({
                message: 'Login successful',
                data: result
            });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
};

module.exports = AuthController;
