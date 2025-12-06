import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import clientService from '../../services/client.service'

const ClientList: React.FC = () => {
  const [clients, setClients] = useState<any[]>([])  // Stocke la liste des clients

  // Fonction pour récupérer les clients depuis le backend
  const fetchClients = async () => {
    const res = await clientService.getAll()  // appel API /client/liste
    setClients(res.data)  // met à jour le state
  }

  // Equivalent de componentDidMount : s'exécute au chargement du composant
  useEffect(() => { 
    fetchClients() 
  }, [])

  // Supprimer un client
  const handleDelete = async (id:number) => {
    if(!confirm('Êtes-vous sûr de vouloir supprimer ?')) return;
    await clientService.remove(id)  // appel API DELETE
    fetchClients()  // recharger la liste
  }

  return (
    <div>
      <h2>Liste des clients</h2>
      <Link to="/clients/create">Ajouter Client</Link>
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.idclient}>
              <td>{c.nomclient}</td>
              <td>{c.prenomsclient}</td>
              <td>
                <Link to={`/clients/edit/${c.idclient}`}>Modifier</Link>
                <button onClick={()=>handleDelete(c.idclient)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ClientList