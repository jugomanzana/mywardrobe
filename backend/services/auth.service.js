const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const AuthService = {
    // Register new user
    async register(email, password) {
        // Check if user already exists
        const existingUser = await UserModel.findByEmail(email);
        if (existingUser) {
            throw new Error('Email already registered');
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create user
        const userId = await UserModel.createUser(email, passwordHash);

        // Generate token
        const token = this.generateToken(userId);

        return {
            userId,
            email,
            token
        };
    },

    // Login user
    async login(email, password) {
        // Find user
        const user = await UserModel.findByEmail(email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        if (!isValidPassword) {
            throw new Error('Invalid credentials');
        }

        // Generate token
        const token = this.generateToken(user.id);

        return {
            userId: user.id,
            email: user.email,
            token
        };
    },

    // Generate JWT token
    generateToken(userId) {
        return jwt.sign(
            { userId },
            process.env.JWT_SECRET || 'your_super_secret_jwt_key',
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );
    },

    // Verify JWT token
    verifyToken(token) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key');
        } catch (error) {
            throw new Error('Invalid token');
        }
    }
};

module.exports = AuthService;
