import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import entreeService from '../../services/entree.service'

const EntreeList: React.FC = () => {
    const [entrees, setEntrees] = useState<any[]>([])

    const fetchEntrees = async () => {
        const res = await entreeService.getAll()
        setEntrees(res.data)
    }

    useEffect(() => { fetchEntrees() }, [])

    const handleDelete = async (id: number) => {
        if (!confirm('Supprimer cette entrée ?')) return;
        await entreeService.remove(id)
        fetchEntrees()
    }

    return (
        <div>
            <Link to="/entrees/create" className="btn">Ajouter Entrée</Link>
            <h2 className="text-center">Liste des Entrées</h2>
            <table className="table-auto w-full mt-4">
                <thead>
                    <tr>
                        <th>ID Médicament</th>
                        <th>Nom Médicament</th>
                        <th>Quantité</th>
                        <th>Date Entrée</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {entrees.map(e => (
                        <tr key={e.id_entree}>
                            <td>{e.idmedicament}</td>
                            <td>{e.designation_med}</td>
                            <td>{e.qte_entree}</td>
                            <td>{e.date_entree}</td>
                            <td>
                                <Link to={`/entrees/edit/${e.id_entree}`} className="mr-2 text-blue-500">Modifier</Link>
                                <button onClick={() => handleDelete(e.id_entree)} className="text-red-500">Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default EntreeList