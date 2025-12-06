import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import entreeService from '../../services/entree.service'

const EntreeForm: React.FC = () => {
    const [idMed, setIdMed] = useState(0)
    const [nomMed, setNomMed] = useState('')
    const [qte, setQte] = useState(0)
    const [dateEntree, setDateEntree] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        if (id) {
            entreeService.getById(+id).then(res => {
                const e = res.data[0]
                setIdMed(e.idmedicament)
                setNomMed(e.designation_med)
                setQte(e.qte_entree)
                setDateEntree(e.date_entree)
            })
        }
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const payload = { idmedicament: idMed, designation_med: nomMed, qte_entree: qte, date_entree: dateEntree }
        if (id) {
            await entreeService.update(+id, payload)
        } else {
            await entreeService.create(payload)
        }
        navigate('/entrees')
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2">
            <input type="number" value={idMed} onChange={e => setIdMed(+e.target.value)} placeholder="ID Médicament" className="border p-2" />
            <input value={nomMed} onChange={e => setNomMed(e.target.value)} placeholder="Nom Médicament" className="border p-2" />
            <input type="number" value={qte} onChange={e => setQte(+e.target.value)} placeholder="Quantité" className="border p-2" />
            <input type="date" value={dateEntree} onChange={e => setDateEntree(e.target.value)} className="border p-2" />
            <button type="submit" className="bg-blue-500 text-white p-2">Enregistrer</button>
        </form>
    )
}

export default EntreeForm