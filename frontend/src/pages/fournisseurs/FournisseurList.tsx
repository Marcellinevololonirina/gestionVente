import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import fournisseurService from '../../services/fournisseur.service'

const FournisseurList: React.FC = () => {
  const [fournisseurs, setFournisseurs] = useState<any[]>([])

  const fetchFournisseurs = async () => {
    const res = await fournisseurService.getAll()
    setFournisseurs(res.data)
  }

  useEffect(() => { fetchFournisseurs() }, [])

  const handleDelete = async (id:number) => {
    if(!confirm('Voulez-vous vraiment supprimer ce fournisseur ?')) return;
    await fournisseurService.remove(id)
    fetchFournisseurs()
  }

  return (
    <div>
      <h2>Liste des Fournisseurs</h2>
      <Link to="/fournisseurs/create" className="btn">Ajouter Fournisseur</Link>
      <table className="table-auto w-full mt-4">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Adresse</th>
            <th>Téléphone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fournisseurs.map(f => (
            <tr key={f.idfournisseur}>
              <td>{f.nomfournisseur}</td>
              <td>{f.prenomsfournisseur}</td>
              <td>{f.adressefournisseur}</td>
              <td>{f.telephonefournisseur}</td>
              <td>
                <Link to={`/fournisseurs/edit/${f.idfournisseur}`} className="mr-2 text-blue-500">Modifier</Link>
                <button onClick={()=>handleDelete(f.idfournisseur)} className="text-red-500">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FournisseurList