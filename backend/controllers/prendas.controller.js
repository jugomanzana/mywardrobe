const PrendaService = require('../services/prendas.service');

const PrendaController = {
    // Get all prendas for authenticated user
    async getAllPrendas(req, res) {
        try {
            const userId = req.user.userId;
            const prendas = await PrendaService.getAllPrendas(userId);

            res.status(200).json({
                message: 'Prendas retrieved successfully',
                data: prendas
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Create new prenda
    async createPrenda(req, res) {
        try {
            const userId = req.user.userId;
            const prendaData = req.body;
            const file = req.file;

            const newPrenda = await PrendaService.createPrenda(userId, prendaData, file);

            res.status(201).json({
                message: 'Prenda created successfully',
                data: newPrenda
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    // Update prenda
    async updatePrenda(req, res) {
        try {
            const userId = req.user.userId;
            const prendaId = req.params.id;
            const prendaData = req.body;
            const file = req.file;

            const updatedPrenda = await PrendaService.updatePrenda(prendaId, userId, prendaData, file);

            res.status(200).json({
                message: 'Prenda updated successfully',
                data: updatedPrenda
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    // Delete prenda
    async deletePrenda(req, res) {
        try {
            const userId = req.user.userId;
            const prendaId = req.params.id;

            const result = await PrendaService.deletePrenda(prendaId, userId);

            res.status(200).json(result);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
};

module.exports = PrendaController;
