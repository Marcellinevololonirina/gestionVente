import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import medicamentService from '../../services/medicament.service';

const MedicamentList: React.FC = () => {
    const [medicaments, setMedicaments] = useState<any[]>([]);

    const fetchMedicaments = async () => {
        try {
            const res = await medicamentService.getAll();
            setMedicaments(res.data);
        } catch (err) {
            console.error('Erreur fetch médicaments:', err);
            alert('Impossible de charger la liste des médicaments.');
        }
    };

    useEffect(() => {
        fetchMedicaments();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Voulez-vous vraiment supprimer ce médicament ?')) return;
        try {
            await medicamentService.remove(id);
            fetchMedicaments();
        } catch (err) {
            console.error('Erreur suppression médicament:', err);
            alert('Impossible de supprimer ce médicament.');
        }
    };

    return (
        <div className="w-11/12 mx-auto mt-8">
            <Link to="/medicaments/create" className="bg-green-500 text-white p-2 rounded">
                Ajouter Médicament
            </Link>
            <h2 className="text-center text-2xl font-bold my-4">Liste des Médicaments</h2>
            <table className="table-auto w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-2 py-1">ID</th>
                        <th className="border px-2 py-1">Nom</th>
                        <th className="border px-2 py-1">Description</th>
                        <th className="border px-2 py-1">Prix</th>
                        <th className="border px-2 py-1">Stock</th>
                        <th className="border px-2 py-1">ID Fournisseur</th>
                        <th className="border px-2 py-1">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {medicaments.map(m => (
                        <tr key={m.id}>
                            <td className="border px-2 py-1">{m.id}</td>
                            <td className="border px-2 py-1">{m.nom}</td>
                            <td className="border px-2 py-1">{m.description}</td>
                            <td className="border px-2 py-1">{m.prix}</td>
                            <td className="border px-2 py-1">{m.stock}</td>
                            <td className="border px-2 py-1">{m.id_fournisseur}</td>
                            <td className="border px-2 py-1">
                                <Link to={`/medicaments/edit/${m.id}`} className="mr-2 text-blue-500">Modifier</Link>
                                <button onClick={() => handleDelete(m.id)} className="text-red-500">Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MedicamentList;