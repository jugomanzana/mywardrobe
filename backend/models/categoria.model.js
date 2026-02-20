const db = require('../config/database');

const CategoriaModel = {
    // Get all categories
    async findAll() {
        const query = 'SELECT * FROM Categorias ORDER BY nombre ASC';
        const [rows] = await db.execute(query);
        return rows;
    },

    // Create new category
    async create(nombre, descripcion) {
        const query = 'INSERT INTO Categorias (nombre, descripcion) VALUES (?, ?)';
        const [result] = await db.execute(query, [nombre, descripcion]);
        return result.insertId;
    },

    // Find category by ID
    async findById(id) {
        const query = 'SELECT * FROM Categorias WHERE id = ?';
        const [rows] = await db.execute(query, [id]);
        return rows[0];
    }
};

module.exports = CategoriaModel;
