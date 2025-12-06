import axios from 'axios';

class AuthService {
    async login(username: string, password: string) {
        const response = await axios.post('http://localhost:8081/auth', { username, password });
        localStorage.setItem('token', response.data.token);
        return response.data;
    }
}

export default new AuthService();