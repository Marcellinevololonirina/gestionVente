import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import medicamentService from '../../services/medicament.service'

const MedicamentForm: React.FC = () => {
    const [design, setDesign] = useState('')
    const [desc, setDesc] = useState('')
    const [prix, setPrix] = useState(0)
    const [stock, setStock] = useState(0)
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        if (id) {
            medicamentService.getById(+id).then(res => {
                const m = res.data[0]
                setDesign(m.design_med)
                setDesc(m.description)
                setPrix(m.pu)
                setStock(m.qte_stock)
            })
        }
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const payload = { design_med: design, description: desc, pu: prix, qte_stock: stock }
        if (id) {
            await medicamentService.update(+id, payload)
        } else {
            await medicamentService.create(payload)
        }
        navigate('/medicaments')
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2">
            <input value={design} onChange={e => setDesign(e.target.value)} placeholder="Nom Médicament" className="border p-2" />
            <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" className="border p-2" />
            <input type="number" value={prix} onChange={e => setPrix(+e.target.value)} placeholder="Prix" className="border p-2" />
            <input type="number" value={stock} onChange={e => setStock(+e.target.value)} placeholder="Quantité Stock" className="border p-2" />
            <button type="submit" className="bg-blue-500 text-white p-2">Enregistrer</button>
        </form>
    )
}

export default MedicamentForm