import axios from "axios";

const API_URL = "http://localhost:8081/fournisseurs";

const authHeader = () => {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`
  };
};

class FournisseurService {
  getAll() {
    return axios.get(`${API_URL}/liste`, { headers: authHeader() });
  }

  getById(id: number) {
    return axios.get(`${API_URL}/${id}`, { headers: authHeader() });
  }

  create(data: any) {
    return axios.post(`${API_URL}/create`, data, { headers: authHeader() });
  }

  update(id: number, data: any) {
    return axios.put(`${API_URL}/edit/${id}`, data, { headers: authHeader() });
  }

  remove(id: number) {
    return axios.delete(`${API_URL}/delete/${id}`, { headers: authHeader() });
  }
}

export default new FournisseurService();