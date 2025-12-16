import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  FaTachometerAlt,
  FaUsers,
  FaTruck,
  FaPills,
  FaSignInAlt,
  FaShoppingCart,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from 'react-icons/fa'
import { useState } from 'react'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const linkClass = (path: string) =>
    `flex items-center gap-3 p-2 rounded hover:bg-gray-700 ${
      location.pathname.startsWith(path) ? 'bg-gray-700' : ''
    }`

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <>
      {/* Bouton menu mobile */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded"
        onClick={() => setOpen(true)}
      >
        <FaBars />
      </button>

      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 z-50 w-64 min-h-screen bg-gray-800 text-white p-4
        transform transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Gestion Vente</h2>
          <button
            className="md:hidden"
            onClick={() => setOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          <Link to="/dashboard" onClick={() => setOpen(false)} className={linkClass('/dashboard')}>
            <FaTachometerAlt />
            Dashboard
          </Link>

          <Link to="/clients" onClick={() => setOpen(false)} className={linkClass('/clients')}>
            <FaUsers />
            Clients
          </Link>

          <Link to="/fournisseurs" onClick={() => setOpen(false)} className={linkClass('/fournisseurs')}>
            <FaTruck />
            Fournisseurs
          </Link>

          <Link to="/medicaments" onClick={() => setOpen(false)} className={linkClass('/medicaments')}>
            <FaPills />
            Médicaments
          </Link>

          <Link to="/entrees" onClick={() => setOpen(false)} className={linkClass('/entrees')}>
            <FaSignInAlt />
            Entrées
          </Link>

          <Link to="/ventes" onClick={() => setOpen(false)} className={linkClass('/ventes')}>
            <FaShoppingCart />
            Ventes
          </Link>
        </nav>

        {/* Déconnexion */}
        <button
          onClick={logout}
          className="flex items-center gap-3 p-2 mt-10 rounded hover:bg-red-600 text-red-300 hover:text-white"
        >
          <FaSignOutAlt />
          Déconnexion
        </button>
      </div>
    </>
  )
}

export default Sidebar
