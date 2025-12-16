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
      <Link to="/fournisseurs/create">Ajouter Fournisseur</Link>
      <h2 className="text-center" >Liste des fournisseurs</h2>
      <table className="table-auto w-full mt-4">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Adresse</th>
            <th>Téléphone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fournisseurs.map(f => (
            <tr key={f.id}>
              <td>{f.nom}</td>
              <td>{f.adresse}</td>
              <td>{f.telephone}</td>
              <td>
                <Link to={`/fournisseurs/edit/${f.id}`}>Modifier</Link>
                <button onClick={() => handleDelete(f.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FournisseurList;
