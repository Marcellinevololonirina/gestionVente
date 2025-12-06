import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import medicamentService from '../../services/medicament.service'

const MedicamentList: React.FC = () => {
    const [medicaments, setMedicaments] = useState<any[]>([])

    const fetchMedicaments = async () => {
        const res = await medicamentService.getAll()
        setMedicaments(res.data)
    }

    useEffect(() => { fetchMedicaments() }, [])

    const handleDelete = async (id: number) => {
        if (!confirm('Supprimer ce médicament ?')) return;
        await medicamentService.remove(id)
        fetchMedicaments()
    }

    return (
        <div>
            <h2>Liste des Médicaments</h2>
            <Link to="/medicaments/create" className="btn">Ajouter Médicament</Link>
            <table className="table-auto w-full mt-4">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Description</th>
                        <th>Prix</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {medicaments.map(m => (
                        <tr key={m.id_med}>
                            <td>{m.id_med}</td>
                            <td>{m.design_med}</td>
                            <td>{m.description}</td>
                            <td>{m.pu}</td>
                            <td>{m.qte_stock}</td>
                            <td>
                                <Link to={`/medicaments/edit/${m.id_med}`} className="mr-2 text-blue-500">Modifier</Link>
                                <button onClick={() => handleDelete(m.id_med)} className="text-red-500">Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default MedicamentList