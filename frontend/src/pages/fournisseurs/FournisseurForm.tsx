import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import fournisseurService from '../../services/fournisseur.service'

const FournisseurForm: React.FC = () => {
    const [nom, setNom] = useState('')
    const [prenom, setPrenom] = useState('')
    const [adresse, setAdresse] = useState('')
    const [telephone, setTelephone] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        if (id) {
            fournisseurService.getById(+id).then(res => {
                const f = res.data[0]
                setNom(f.nomfournisseur)
                setPrenom(f.prenomsfournisseur)
                setAdresse(f.adressefournisseur)
                setTelephone(f.telephonefournisseur)
            })
        }
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const payload = { nomfournisseur: nom, prenomsfournisseur: prenom, adressefournisseur: adresse, telephonefournisseur: telephone }
        if (id) {
            await fournisseurService.update(+id, payload)
        } else {
            await fournisseurService.create(payload)
        }
        navigate('/fournisseurs')
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2">
            <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" className="border p-2" />
            <input value={prenom} onChange={e => setPrenom(e.target.value)} placeholder="Prénom" className="border p-2" />
            <input value={adresse} onChange={e => setAdresse(e.target.value)} placeholder="Adresse" className="border p-2" />
            <input value={telephone} onChange={e => setTelephone(e.target.value)} placeholder="Téléphone" className="border p-2" />
            <button type="submit" className="bg-blue-500 text-white p-2">Enregistrer</button>
        </form>
    )
}

export default FournisseurForm