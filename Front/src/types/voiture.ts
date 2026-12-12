export interface Voiture {
  id: number
  name: string
  model: string
}

export type VoitureInput = Pick<Voiture, 'name' | 'model'>
