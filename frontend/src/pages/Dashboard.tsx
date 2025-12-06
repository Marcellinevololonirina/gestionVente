import React, { useEffect, useState } from 'react'
import clientService from '../services/client.service'
import fournisseurService from '../services/fournisseur.service'
import medicamentService from '../services/medicament.service'
import entreeService from '../services/entree.service'
import venteService from '../services/vente.service'

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    clients: 0,
    fournisseurs: 0,
    medicaments: 0,
    entrees: 0,
    ventes: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      const clients = (await clientService.getAll()).data.length
      const fournisseurs = (await fournisseurService.getAll()).data.length
      const medicaments = (await medicamentService.getAll()).data.length
      const entrees = (await entreeService.getAll()).data.length
      const ventes = (await venteService.getAll()).data.length
      setStats({ clients, fournisseurs, medicaments, entrees, ventes })
    }
    fetchStats()
  }, [])

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-blue-100 p-4 rounded shadow">
        <h3>Clients</h3>
        <p className="text-2xl font-bold">{stats.clients}</p>
      </div>
      <div className="bg-green-100 p-4 rounded shadow">
        <h3>Fournisseurs</h3>
        <p className="text-2xl font-bold">{stats.fournisseurs}</p>
      </div>
      <div className="bg-yellow-100 p-4 rounded shadow">
        <h3>Médicaments</h3>
        <p className="text-2xl font-bold">{stats.medicaments}</p>
      </div>
      <div className="bg-purple-100 p-4 rounded shadow">
        <h3>Entrées</h3>
        <p className="text-2xl font-bold">{stats.entrees}</p>
      </div>
      <div className="bg-red-100 p-4 rounded shadow">
        <h3>Ventes</h3>
        <p className="text-2xl font-bold">{stats.ventes}</p>
      </div>
    </div>
  )
}

export default Dashboard