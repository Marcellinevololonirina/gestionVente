import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import clientService from "../../services/client.service";

const ClientForm: React.FC = () => {
  const [nom, setNom] = useState("");
  const [adresse, setAdresse] = useState("");
  const [telephone, setTelephone] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      clientService.getById(Number(id)).then(res => {
        setNom(res.data.nom);
        setAdresse(res.data.adresse || "");
        setTelephone(res.data.telephone || "");
      });
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      nom: nom || "",
      adresse: adresse || "",
      telephone: telephone || "",
    };
    try {
      if (id) {
        await clientService.update(Number(id), payload);
      } else {
        await clientService.create(payload);
      }
      navigate("/clients");
    } catch (err: any) {
      console.error("Erreur API :", err.response?.data || err);
      alert(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2 mx-auto mt-10">
      <h3 className="text-center">Ajouter un client</h3>
      <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" required />
      <input value={adresse} onChange={e => setAdresse(e.target.value)} placeholder="Adresse" />
      <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Téléphone" />
      <button type="submit">Enregistrer</button>
    </form>
  );
};

export default ClientForm;
