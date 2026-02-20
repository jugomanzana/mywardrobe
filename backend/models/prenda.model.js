const db = require('../config/database');

const PrendaModel = {
    // Get all prendas for a specific user
    async findAllByUser(userId) {
        const query = `
      SELECT p.*, c.nombre as categoria_nombre 
      FROM Prendas p
      LEFT JOIN Categorias c ON p.categoria_id = c.id
      WHERE p.usuario_id = ?
      ORDER BY p.id DESC
    `;
        const [rows] = await db.execute(query, [userId]);
        return rows;
    },

    // Create new prenda
    async create(prendaData) {
        const { nombre, color, imagen_url, usuario_id, categoria_id } = prendaData;
        const query = `
      INSERT INTO Prendas (nombre, color, imagen_url, usuario_id, categoria_id)
      VALUES (?, ?, ?, ?, ?)
    `;
        const [result] = await db.execute(query, [nombre, color, imagen_url, usuario_id, categoria_id]);
        return result.insertId;
    },

    // Update prenda
    async update(id, userId, prendaData) {
        const { nombre, color, imagen_url, categoria_id } = prendaData;
        const query = `
      UPDATE Prendas 
      SET nombre = ?, color = ?, imagen_url = ?, categoria_id = ?
      WHERE id = ? AND usuario_id = ?
    `;
        const [result] = await db.execute(query, [nombre, color, imagen_url, categoria_id, id, userId]);
        return result.affectedRows;
    },

    // Delete prenda
    async delete(id, userId) {
        const query = 'DELETE FROM Prendas WHERE id = ? AND usuario_id = ?';
        const [result] = await db.execute(query, [id, userId]);
        return result.affectedRows;
    },

    // Find prenda by ID
    async findById(id, userId) {
        const query = 'SELECT * FROM Prendas WHERE id = ? AND usuario_id = ?';
        const [rows] = await db.execute(query, [id, userId]);
        return rows[0];
    }
};

module.exports = PrendaModel;
