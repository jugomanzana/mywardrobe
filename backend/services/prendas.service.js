const PrendaModel = require('../models/prenda.model');

const PrendaService = {
    // Get all prendas for user
    async getAllPrendas(userId) {
        return await PrendaModel.findAllByUser(userId);
    },

    // Create new prenda
    async createPrenda(userId, prendaData, file = null) {
        // Validate required fields
        if (!prendaData.nombre || !prendaData.categoria_id) {
            throw new Error('Nombre and categoria_id are required');
        }

        let imagen_url = prendaData.imagen_url || null;
        if (file) {
            imagen_url = `/${file.path.replace(/\\/g, '/')}`;
        }

        const newPrenda = {
            nombre: prendaData.nombre,
            color: prendaData.color || null,
            imagen_url,
            usuario_id: userId,
            categoria_id: prendaData.categoria_id
        };

        const prendaId = await PrendaModel.create(newPrenda);
        return { id: prendaId, ...newPrenda };
    },

    // Update prenda
    async updatePrenda(prendaId, userId, prendaData, file = null) {
        // Check if prenda exists and belongs to user
        const existingPrenda = await PrendaModel.findById(prendaId, userId);
        if (!existingPrenda) {
            throw new Error('Prenda not found or unauthorized');
        }

        let imagen_url = prendaData.imagen_url || existingPrenda.imagen_url;
        if (file) {
            imagen_url = `/${file.path.replace(/\\/g, '/')}`;
        }

        const updatedData = {
            nombre: prendaData.nombre || existingPrenda.nombre,
            color: prendaData.color || existingPrenda.color,
            imagen_url,
            categoria_id: prendaData.categoria_id || existingPrenda.categoria_id
        };

        await PrendaModel.update(prendaId, userId, updatedData);
        return { id: prendaId, ...updatedData };
    },

    // Delete prenda
    async deletePrenda(prendaId, userId) {
        const affectedRows = await PrendaModel.delete(prendaId, userId);
        if (affectedRows === 0) {
            throw new Error('Prenda not found or unauthorized');
        }
        return { message: 'Prenda deleted successfully' };
    }
};

module.exports = PrendaService;
