import axios from "axios";

// URL de ton backend
const API_URL = "http://localhost:8081/medicaments";

// Auth header (optionnel : commenter si tu testes sans JWT)
const authHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const medicamentService = {
    getAll: () => axios.get(`${API_URL}/liste`, { headers: authHeader() }),
    getById: (id: number) => axios.get(`${API_URL}/${id}`, { headers: authHeader() }),
    create: (data: any) => axios.post(`${API_URL}/create`, data, { headers: authHeader() }),
    update: (id: number, data: any) => axios.put(`${API_URL}/edit/${id}`, data, { headers: authHeader() }),
    remove: (id: number) => axios.delete(`${API_URL}/delete/${id}`, { headers: authHeader() }),
};

export default medicamentService;