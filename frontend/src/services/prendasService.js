import api from './api';

const prendasService = {
    // Get all prendas for authenticated user
    async getPrendas() {
        const response = await api.get('/prendas');
        return response.data;
    },

    // Create new prenda
    async createPrenda(prendaData) {
        const config = prendaData instanceof FormData ? {
            headers: { 'Content-Type': 'multipart/form-data' }
        } : {};
        const response = await api.post('/prendas', prendaData, config);
        return response.data;
    },

    // Update prenda
    async updatePrenda(id, prendaData) {
        const config = prendaData instanceof FormData ? {
            headers: { 'Content-Type': 'multipart/form-data' }
        } : {};
        const response = await api.put(`/prendas/${id}`, prendaData, config);
        return response.data;
    },

    // Delete prenda
    async deletePrenda(id) {
        const response = await api.delete(`/prendas/${id}`);
        return response.data;
    }
};

export default prendasService;
