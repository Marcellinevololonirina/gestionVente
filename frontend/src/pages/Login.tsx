import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/auth.service';

const Login: React.FC = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await authService.login(username, password)
            if (res.token) {
                navigate('/dashboard')
            } else {
                setError('Nom d’utilisateur ou mot de passe incorrect')
            }
        } catch (err) {
            console.error(err)
            setError('Erreur lors de la connexion')
        }
    }

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow w-full max-w-md"
            >
                <h2 className="text-2xl mb-4 font-bold">Connexion</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <input
                    type="text"
                    placeholder="Nom d'utilisateur"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full p-2 mb-4 border rounded"
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full p-2 mb-4 border rounded"
                />
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Se connecter
                </button>
            </form>
        </div>
    )
}

export default Login