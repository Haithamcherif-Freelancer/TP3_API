import type { Voiture, VoitureInput } from '../types/voiture'

const API_BASE_URL = 'https://localhost:7012/api/Voiture'

async function ensureSuccess(response: Response) {
  if (response.ok) {
    return
  }

  const details = await response.text()
  throw new Error(details || `${response.status} ${response.statusText}`)
}

export async function getVoitures(): Promise<Voiture[]> {
  const response = await fetch(`${API_BASE_URL}/GetVoitures`)
  await ensureSuccess(response)
  return response.json() as Promise<Voiture[]>
}

export async function addVoiture(voiture: VoitureInput): Promise<Voiture> {
  const response = await fetch(`${API_BASE_URL}/AddVoiture`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(voiture),
  })
  await ensureSuccess(response)
  return response.json() as Promise<Voiture>
}

export async function updateVoiture(id: number, voiture: VoitureInput): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/UpdateVoiture/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(voiture),
  })
  await ensureSuccess(response)
}

export async function deleteVoiture(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/DeleteVoiture/${id}`, {
    method: 'DELETE',
  })
  await ensureSuccess(response)
}
