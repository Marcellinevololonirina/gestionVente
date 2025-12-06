import api from './api'

const ENDPOINT = '/medicaments'

const medicamentService = {
    getAll: () => api.get(ENDPOINT),
    getById: (id: number) => api.get(`${ENDPOINT}/${id}`),
    create: (data: any) => api.post(ENDPOINT, data),
    update: (id: number, data: any) => api.put(`${ENDPOINT}/${id}`, data),
    remove: (id: number) => api.delete(`${ENDPOINT}/${id}`),
}

export default medicamentService