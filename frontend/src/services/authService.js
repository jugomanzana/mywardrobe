import api from './api';

const authService = {
    // Register new user
    async register(email, password) {
        const response = await api.post('/auth/register', { email, password });
        return response.data;
    },

    // Login user
    async login(email, password) {
        const response = await api.post('/auth/login', { email, password });

        // Store token and user data
        if (response.data.data.token) {
            localStorage.setItem('token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify({
                userId: response.data.data.userId,
                email: response.data.data.email
            }));
        }

        return response.data;
    },

    // Logout user
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    // Get current user from localStorage
    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    // Check if user is authenticated
    isAuthenticated() {
        return !!localStorage.getItem('token');
    }
};

export default authService;
