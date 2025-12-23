import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import entreeService from '../../services/entree.service'

const EntreeForm: React.FC = () => {
    const [idMed, setIdMed] = useState(0);
    const [quantite, setQuantite] = useState(0);
    const [prix, setPrix] = useState(0);
    const [date, setDate] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        await entreeService.create({
            id_medicament: idMed,
            quantite,
            prix_achat: prix,
            date_entree: date
        });
        navigate("/entrees");
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2 mx-auto mt-10">
            <h3 className="text-center">Ajouter une entrée</h3>

            <input type="number" placeholder="ID Médicament" onChange={e => setIdMed(+e.target.value)} />
            <input type="number" placeholder="Quantité" onChange={e => setQuantite(+e.target.value)} />
            <input type="number" placeholder="Prix achat" onChange={e => setPrix(+e.target.value)} />
            <input type="date" onChange={e => setDate(e.target.value)} />
            <button>Enregistrer</button>
        </form>
    );
}

export default EntreeForm