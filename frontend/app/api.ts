import axios from 'axios';

// Since we use Nginx as a reverse proxy, we use a relative path
const API_BASE_URL = 'http://localhost:8000/api'; 

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Required for cookies to be sent/received
    xsrfCookieName: 'csrftoken', // Django's default cookie name
    xsrfHeaderName: 'X-CSRFToken',
});

// Automatically attach the JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;