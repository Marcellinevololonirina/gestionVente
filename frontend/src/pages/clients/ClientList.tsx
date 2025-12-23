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
      <Link to="/clients/create" className="bg-blue-500 text-white p-2 rounded">Ajouter Client</Link>
      <h2 className="text-center text-2xl font-bold my-4">Liste des clients</h2>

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
          {clients.map(c => (
            <tr key={c.id}>
              <td className="border px-2 py-1 text-center">{c.nom}</td>
              <td className="border px-2 py-1 text-center">{c.adresse}</td>
              <td className="border px-2 py-1 text-center">{c.telephone}</td>
              <td className="border px-2 py-1 text-center">
                <Link to={`/clients/edit/${c.id}`}>Modifier</Link>
                <button onClick={() => handleDelete(c.id)} className="text-red-500">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientList;
