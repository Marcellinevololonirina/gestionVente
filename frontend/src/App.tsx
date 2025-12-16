import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'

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

const App: React.FC = () => {
  return (
    <Routes>
      {/* Redirection par défaut */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Route publique */}
      <Route path="/login" element={<Login />} />

      {/* Routes protégées AVEC sidebar */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Clients */}
        <Route path="/clients" element={<ClientList />} />
        <Route path="/clients/create" element={<ClientForm />} />
        <Route path="/clients/edit/:id" element={<ClientForm />} />

        {/* Fournisseurs */}
        <Route path="/fournisseurs" element={<FournisseurList />} />
        <Route path="/fournisseurs/create" element={<FournisseurForm />} />
        <Route path="/fournisseurs/edit/:id" element={<FournisseurForm />} />

        {/* Médicaments */}
        <Route path="/medicaments" element={<MedicamentList />} />
        <Route path="/medicaments/create" element={<MedicamentForm />} />
        <Route path="/medicaments/edit/:id" element={<MedicamentForm />} />

        {/* Entrées */}
        <Route path="/entrees" element={<EntreeList />} />
        <Route path="/entrees/create" element={<EntreeForm />} />
        <Route path="/entrees/edit/:id" element={<EntreeForm />} />

        {/* Ventes */}
        <Route path="/ventes" element={<VenteList />} />
        <Route path="/ventes/create" element={<VenteForm />} />
        <Route path="/ventes/edit/:id" element={<VenteForm />} />
      </Route>
    </Routes>
  )
}

export default App
