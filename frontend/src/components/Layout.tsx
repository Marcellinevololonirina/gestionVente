import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'


const Layout: React.FC = () => {
    const { user, logout } = useAuth()
    return (
        <div className="min-h-screen">
            <nav className="bg-white shadow p-4 flex justify-between">
                <div className="flex gap-4">
                    <Link to="/">Dashboard</Link>
                    <Link to="/clients/liste">Clients</Link>
                    <Link to="/fournisseurs/liste">Fournisseurs</Link>
                    <Link to="/medicaments/liste">Médicaments</Link>
                    <Link to="/entrees/liste">Entrées</Link>
                    <Link to="/ventes/liste">Ventes</Link>
                </div>
                <div>
                    {user ? (
                        <button onClick={logout} className="btn">Déconnexion</button>
                    ) : (
                        <Link to="/login">Login</Link>
                    )}
                </div>
            </nav>
            <main className="p-6">
                <Outlet />
            </main>
        </div>
    )
}


export default Layout