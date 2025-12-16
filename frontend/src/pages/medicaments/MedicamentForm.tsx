import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import medicamentService from '../../services/medicament.service';

const MedicamentForm: React.FC = () => {
    const [nom, setNom] = useState('');
    const [description, setDescription] = useState('');
    const [prix, setPrix] = useState(0);
    const [stock, setStock] = useState(0);
    const [idFournisseur, setIdFournisseur] = useState<number | null>(null);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            medicamentService.getById(+id)
                .then(res => {
                    const m = res.data;
                    setNom(m.nom);
                    setDescription(m.description || '');
                    setPrix(Number(m.prix));
                    setStock(Number(m.stock));
                    setIdFournisseur(m.id_fournisseur || null);
                })
                .catch(err => console.error('Erreur fetch médicament:', err));
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = {
            nom,
            description,
            prix,
            stock,
            id_fournisseur: idFournisseur
        };
        try {
            if (id) {
                await medicamentService.update(+id, payload);
            } else {
                await medicamentService.create(payload);
            }
            navigate('/medicaments');
        } catch (err) {
            console.error('Erreur lors de l’enregistrement:', err);
            alert('Erreur lors de l’enregistrement du médicament.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2 mx-auto mt-10">
            <h3 className="text-center text-xl font-bold">Ajouter / Modifier un médicament</h3>
            <input
                value={nom}
                onChange={e => setNom(e.target.value)}
                placeholder="Nom du médicament"
                className="border p-2"
                required
            />
            <input
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Description"
                className="border p-2"
            />
            <input
                type="number"
                value={prix}
                onChange={e => setPrix(+e.target.value)}
                placeholder="Prix"
                className="border p-2"
                required
                min={0}
                step={0.01}
            />
            <input
                type="number"
                value={stock}
                onChange={e => setStock(+e.target.value)}
                placeholder="Stock"
                className="border p-2"
                min={0}
            />
            <input
                type="number"
                value={idFournisseur || ''}
                onChange={e => setIdFournisseur(+e.target.value)}
                placeholder="ID Fournisseur"
                className="border p-2"
                min={0}
            />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                Enregistrer
            </button>
        </form>
    );
};

export default MedicamentForm;