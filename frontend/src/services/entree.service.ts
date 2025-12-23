import axios from "axios";

const API_URL = "http://localhost:8081/entrees";

const authHeader = () => {
    const token = localStorage.getItem("token");
    return {
        Authorization: `Bearer ${token}`
    };
};



class EntreeService {

    // 🔹 Liste des entrées
    getAll() {
        return axios.get(`${API_URL}`, {
            headers: authHeader()
        });
    }

    // 🔹 Détail d’une entrée
    getById(id: number) {
        return axios.get(`${API_URL}/${id}`, {
            headers: authHeader()
        });
    }

    

    // 🔹 Création d’une entrée
    create(data: any) {
        return axios.post(`${API_URL}`, data, {
            headers: authHeader()
        });
    }

    // 🔹 Suppression d’une entrée
    remove(id: number) {
        return axios.delete(`${API_URL}/${id}`, {
            headers: authHeader()
        });
    }
}

export default new EntreeService();