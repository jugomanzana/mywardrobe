const db = require('../config/database');

const UserModel = {
    // Create new user
    async createUser(email, passwordHash) {
        const query = 'INSERT INTO Usuarios (email, password_hash) VALUES (?, ?)';
        const [result] = await db.execute(query, [email, passwordHash]);
        return result.insertId;
    },

    // Find user by email
    async findByEmail(email) {
        const query = 'SELECT * FROM Usuarios WHERE email = ?';
        const [rows] = await db.execute(query, [email]);
        return rows[0];
    },

    // Find user by ID
    async findById(id) {
        const query = 'SELECT id, email, fecha_registro FROM Usuarios WHERE id = ?';
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }
};

module.exports = UserModel;
