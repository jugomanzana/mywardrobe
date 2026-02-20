const CategoriaModel = require('../models/categoria.model');

const CategoriaService = {
    // Get all categories
    async getAllCategorias() {
        return await CategoriaModel.findAll();
    },

    // Create new category
    async createCategoria(nombre, descripcion) {
        if (!nombre) {
            throw new Error('Nombre is required');
        }

        const categoriaId = await CategoriaModel.create(nombre, descripcion);
        return { id: categoriaId, nombre, descripcion };
    }
};

module.exports = CategoriaService;
