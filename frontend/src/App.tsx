import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ClientList from './pages/clients/ClientList'
import ClientForm from './pages/clients/ClientForm'
import FournisseurList from './pages/fournisseurs/FournisseurList'
import FournisseurForm from './pages/fournisseurs/FournisseurForm'
import MedicamentList from './pages/medicaments/MedicamentList'
import MedicamentForm from './pages/medicaments/MedicamentForm'
import EntreeList from './pages/entrees/EntreeList'
import EntreeForm from './pages/entrees/EntreeForm'
import VenteList from './pages/ventes/VenteList'
import VenteForm from './pages/ventes/VenteForm'

// Composant pour protéger les routes
import ProtectedRoute from './components/ProtectedRoute'

const App: React.FC = () => {
  return (

    <Routes>
      {/* Routes publiques */}
      <Route path="/login" element={<Login />} />

      {/* Routes protégées */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Clients */}
      <Route
        path="/clients"
        element={
          <ProtectedRoute>
            <ClientList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clients/create"
        element={
          <ProtectedRoute>
            <ClientForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clients/edit/:id"
        element={
          <ProtectedRoute>
            <ClientForm />
          </ProtectedRoute>
        }
      />

      {/* Fournisseurs */}
      <Route
        path="/fournisseurs"
        element={
          <ProtectedRoute>
            <FournisseurList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/fournisseurs/create"
        element={
          <ProtectedRoute>
            <FournisseurForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/fournisseurs/edit/:id"
        element={
          <ProtectedRoute>
            <FournisseurForm />
          </ProtectedRoute>
        }
      />

      {/* Médicaments */}
      <Route
        path="/medicaments"
        element={
          <ProtectedRoute>
            <MedicamentList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/medicaments/create"
        element={
          <ProtectedRoute>
            <MedicamentForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/medicaments/edit/:id"
        element={
          <ProtectedRoute>
            <MedicamentForm />
          </ProtectedRoute>
        }
      />

      {/* Entrées */}
      <Route
        path="/entrees"
        element={
          <ProtectedRoute>
            <EntreeList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/entrees/create"
        element={
          <ProtectedRoute>
            <EntreeForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/entrees/edit/:id"
        element={
          <ProtectedRoute>
            <EntreeForm />
          </ProtectedRoute>
        }
      />

      {/* Ventes */}
      <Route
        path="/ventes"
        element={
          <ProtectedRoute>
            <VenteList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ventes/create"
        element={
          <ProtectedRoute>
            <VenteForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ventes/edit/:id"
        element={
          <ProtectedRoute>
            <VenteForm />
          </ProtectedRoute>
        }
      />
    </Routes>

  )
}

export default App