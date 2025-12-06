import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import clientService from '../../services/client.service'

const ClientForm: React.FC = () => {
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()  // récupération de l'id pour l'édition

  useEffect(() => {
    if(id) {  // si on est sur la page edit/:id
      clientService.getById(+id).then(res => {
        setNom(res.data[0].nomclient)
        setPrenom(res.data[0].prenomsclient)
      })
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = { nomclient: nom, prenomsclient: prenom }
    if(id) {
      await clientService.update(+id, payload)
    } else {
      await clientService.create(payload)
    }
    navigate('/clients')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom"/>
      <input value={prenom} onChange={e => setPrenom(e.target.value)} placeholder="Prénom"/>
      <button type="submit">Enregistrer</button>
    </form>
  )
}

export default ClientForm