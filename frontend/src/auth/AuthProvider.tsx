import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/api'

type User = { id: number; username: string } | null


const AuthContext = createContext<{
    user: User
    login: (username: string, password: string) => Promise<void>
    logout: () => void
    loading: boolean
}>({ user: null, login: async () => { }, logout: () => { }, loading: true })


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User>(null)
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            // Optionally decode token to get user info; here keep simple
            setUser({ id: 1, username: 'user' })
        }
        setLoading(false)
    }, [])


    const login = async (username: string, password: string) => {
        const res = await api.post('/auth/login', { username, password })
        const token = res.data.token
        localStorage.setItem('token', token)
        setUser({ id: 1, username })
    }


    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
    }


    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => useContext(AuthContext)