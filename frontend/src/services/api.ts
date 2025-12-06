import axios from 'axios'

const API_URL = 'http://localhost:8081' // à adapter selon ton backend

const api = axios.create({
  baseURL: API_URL,
})

// Intercepteur pour ajouter le token JWT dans chaque requête
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api