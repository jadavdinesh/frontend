import axios from 'axios';

// 1. Get URL from .env file
const API_URL = import.meta.env.VITE_API_BASE_URL;

// 2. Create Axios Instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 3. Define Connection Functions
export const employeeService = {
    // Connects to @GetMapping
    getAll: () => api.get('/employees'),
    
    // Connects to @PostMapping
    create: (data) => api.post('/employees', data),
    
    // Connects to @DeleteMapping
    delete: (id) => api.delete(`/employees/${id}`),
};