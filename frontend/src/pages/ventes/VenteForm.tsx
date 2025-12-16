import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import venteService from '../../services/vente.service'

const VenteForm: React.FC = () => {
  const [client, setClient] = useState('')
  const [medicament, setMedicament] = useState('')
  const [qte, setQte] = useState(0)
  const [prix, setPrix] = useState(0)
  const [montant, setMontant] = useState(0)
  const [dateVente, setDateVente] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (id) {
      venteService.getById(+id).then(res => {
        const v = res.data[0]
        setClient(v.nom_client)
        setMedicament(v.designation)
        setQte(v.qte_acheter)
        setPrix(v.pu_med)
        setMontant(v.montant_total)
        setDateVente(v.date_vente)
      })
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = { nom_client: client, designation: medicament, qte_acheter: qte, pu_med: prix, montant_total: montant, date_vente: dateVente }
    if (id) {
      await venteService.update(+id, payload)
    } else {
      await venteService.create(payload)
    }
    navigate('/ventes')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-1/2">
      <h3 className="text-center">Enregistrer une vente</h3>
      <input value={client} onChange={e => setClient(e.target.value)} placeholder="Nom Client" className="border p-2" />
      <input value={medicament} onChange={e => setMedicament(e.target.value)} placeholder="Médicament" className="border p-2" />
      <input type="number" value={qte} onChange={e => setQte(+e.target.value)} placeholder="Quantité" className="border p-2" />
      <input type="number" value={prix} onChange={e => setPrix(+e.target.value)} placeholder="Prix Unitaire" className="border p-2" />
      <input type="number" value={montant} onChange={e => setMontant(+e.target.value)} placeholder="Montant Total" className="border p-2" />
      <input type="date" value={dateVente} onChange={e => setDateVente(e.target.value)} className="border p-2" />
      <button type="submit" className="bg-blue-500 text-white p-2">Enregistrer</button>
    </form>
  )
}

export default VenteForm