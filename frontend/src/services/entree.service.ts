import api from './api'

const ENDPOINT = '/entrees'

const entreeService = {
    getAll: () => api.get(ENDPOINT),
    getById: (id: number) => api.get(`${ENDPOINT}/${id}`),
    create: (data: any) => api.post(ENDPOINT, data),
    update: (id: number, data: any) => api.put(`${ENDPOINT}/${id}`, data),
    remove: (id: number) => api.delete(`${ENDPOINT}/${id}`),
}

export default entreeService