const CategoriaService = require('../services/categorias.service');

const CategoriaController = {
    // Get all categories
    async getAllCategorias(req, res) {
        try {
            const categorias = await CategoriaService.getAllCategorias();

            res.status(200).json({
                message: 'Categorias retrieved successfully',
                data: categorias
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Create new category
    async createCategoria(req, res) {
        try {
            const { nombre, descripcion } = req.body;

            const newCategoria = await CategoriaService.createCategoria(nombre, descripcion);

            res.status(201).json({
                message: 'Categoria created successfully',
                data: newCategoria
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
};

module.exports = CategoriaController;
