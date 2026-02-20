import api from './api';

const categoriasService = {
    // Get all categories
    async getCategorias() {
        const response = await api.get('/categorias');
        return response.data;
    },

    // Create new category
    async createCategoria(nombre, descripcion) {
        const response = await api.post('/categorias', { nombre, descripcion });
        return response.data;
    }
};

export default categoriasService;
