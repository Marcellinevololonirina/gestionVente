import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fournisseurService from "../../services/fournisseur.service";

const FournisseurList: React.FC = () => {
  const [fournisseurs, setFournisseurs] = useState<any[]>([]);

  const fetchFournisseurs = async () => {
    try {
      const res = await fournisseurService.getAll();
      setFournisseurs(res.data);
    } catch (err) {
      console.error("Erreur fetch fournisseur:", err);
    }
  };



  useEffect(() => {
    fetchFournisseurs();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer ce fournisseur ?")) return;
    await fournisseurService.remove(id);
    fetchFournisseurs();
  };

  return (
    <div>
      <Link to="/fournisseurs/create" className="bg-blue-500 text-white p-2 rounded">Ajouter Fournisseur</Link>
      <h2 className="text-center text-2xl font-bold my-4">Liste des fournisseurs</h2>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Nom</th>
            <th className="border px-2 py-1">Adresse</th>
            <th className="border px-2 py-1">Téléphone</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {fournisseurs.map(f => (
            <tr key={f.id}>
              <td className="border px-2 py-1 text-center">{f.nom}</td>
              <td className="border px-2 py-1 text-center">{f.adresse}</td>
              <td className="border px-2 py-1 text-center">{f.telephone}</td>
              <td className="border px-2 py-1 text-center">
                <Link to={`/fournisseurs/edit/${f.id}`}>Modifier</Link>
                <button onClick={() => handleDelete(f.id)} className="text-red-500">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FournisseurList;
