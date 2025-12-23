import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import entreeService from '../../services/entree.service'

const EntreeList: React.FC = () => {
    const [entrees, setEntrees] = useState<any[]>([]);



    const load = async () => {
        const res = await entreeService.getAll();
        setEntrees(res.data);
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: number) => {
        await entreeService.remove(id);
        load();
    };

    return (
        <div>
            <Link to="/entrees/create" className="btn">Ajouter Entrée</Link>
            <h2 className="text-center">Liste des Entrées</h2>
            <table className="table-auto w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-2 py-1">Médicament</th>
                        <th className="border px-2 py-1">Quantité</th>
                        <th className="border px-2 py-1">Date</th>
                        <th className="border px-2 py-1">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {entrees.map(e => (
                        <tr key={e.id}>
                            <td className="border px-2 py-1 text-center">{e.nom_medicament}</td>
                            <td className="border px-2 py-1 text-center">{e.quantite}</td>
                            <td className="border px-2 py-1 text-center">{e.date_entree}</td>
                            <td className="border px-2 py-1 text-center">
                                <button onClick={() => handleDelete(e.id)}>Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default EntreeList