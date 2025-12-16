import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clientService from "../../services/client.service";

const ClientList: React.FC = () => {
  const [clients, setClients] = useState<any[]>([]);

  const fetchClients = async () => {
    try {
      const res = await clientService.getAll();
      setClients(res.data);
    } catch (err) {
      console.error("Erreur fetch clients :", err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ?")) return;
    try {
      await clientService.remove(id);
      fetchClients();
    } catch (err) {
      console.error("Erreur suppression :", err);
    }
  };

  return (
    <div>
      <Link to="/clients/create">Ajouter Client</Link>
      <h2 className="text-center" >Liste des clients</h2>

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
          {clients.map(c => (
            <tr key={c.id}>
              <td className="text-center">{c.nom}</td>
              <td className="text-center">{c.adresse}</td>
              <td className="text-center">{c.telephone}</td>
              <td className="text-center">
                <Link to={`/clients/edit/${c.id}`}>Modifier</Link>
                <button onClick={() => handleDelete(c.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientList;
