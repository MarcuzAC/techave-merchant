import axios from 'axios'

const API_URL = 'http://localhost:666/api'

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

export const authApi = {
    login: async (credentials) => {
        const response = await api.post('/users/login', credentials)
        return response.data
    },

    register: async (userData) => {
        const response = await api.post('/users/register', userData)
        return response.data
    },

    getCurrentUser: async (token) => {
        const response = await api.get('/users/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return response.data
    },

    logout: async (token) => {
        const response = await api.post('/users/logout', {}, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        return response.data
    }
}

export default authApi