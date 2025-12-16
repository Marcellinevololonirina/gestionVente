import axios from 'axios'


const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8081/auth'

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' }
})


// Interceptor to attach token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})


export default api