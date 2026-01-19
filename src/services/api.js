import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

export const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        if (response.data) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        if (response.data) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('user');
    },
};

export const photoService = {
    getPhotos: async () => {
        const response = await api.get('/photos');
        return response.data;
    },
    uploadPhoto: async (photoData) => {
        const response = await api.post('/photos', photoData);
        return response.data;
    },
    updateStatus: async (id, status) => {
        const response = await api.put(`/photos/${id}/status`, { status });
        return response.data;
    },
    deletePhoto: async (id) => {
        const response = await api.delete(`/photos/${id}`);
        return response.data;
    },
    likePhoto: async (id) => {
        const response = await api.post(`/photos/${id}/like`);
        return response.data;
    },
    addComment: async (id, comment) => {
        const response = await api.post(`/photos/${id}/comment`, comment);
        return response.data;
    }
};

export default api;
