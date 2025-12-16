import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import venteService from '../../services/vente.service'

const VenteList: React.FC = () => {
    const [ventes, setVentes] = useState<any[]>([])

    const fetchVentes = async () => {
        const res = await venteService.getAll()
        setVentes(res.data)
    }

    useEffect(() => { fetchVentes() }, [])

    const handleDelete = async (id: number) => {
        if (!confirm('Supprimer cette vente ?')) return;
        await venteService.remove(id)
        fetchVentes()
    }

    return (
        <div>
            <Link to="/ventes/create" className="btn">Ajouter Vente</Link>
            <h2 className="text-center">Liste des Ventes</h2>
            <table className="table-auto w-full mt-4">
                <thead>
                    <tr>
                        <th>Client</th>
                        <th>Médicament</th>
                        <th>Quantité</th>
                        <th>Prix</th>
                        <th>Montant Total</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {ventes.map(v => (
                        <tr key={v.id_vente}>
                            <td>{v.nom_client}</td>
                            <td>{v.designation}</td>
                            <td>{v.qte_acheter}</td>
                            <td>{v.pu_med}</td>
                            <td>{v.montant_total}</td>
                            <td>{v.date_vente}</td>
                            <td>
                                <Link to={`/ventes/edit/${v.id_vente}`} className="mr-2 text-blue-500">Modifier</Link>
                                <button onClick={() => handleDelete(v.id_vente)} className="text-red-500">Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default VenteList