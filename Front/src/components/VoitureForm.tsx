import { useState, type FormEvent } from 'react'
import type { Voiture, VoitureInput } from '../types/voiture'

interface VoitureFormProps {
  voiture: Voiture | null
  onSubmit: (values: VoitureInput) => Promise<void>
  onCancel: () => void
}

export function VoitureForm({ voiture, onSubmit, onCancel }: VoitureFormProps) {
  const [name, setName] = useState(voiture?.name ?? '')
  const [model, setModel] = useState(voiture?.model ?? '')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)

    try {
      await onSubmit({ name: name.trim(), model: model.trim() })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form className="vehicle-form" onSubmit={handleSubmit}>
      <label htmlFor="vehicle-name">Vehicle name</label>
      <input
        id="vehicle-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="e.g. Toyota"
        maxLength={100}
        required
      />

      <label htmlFor="vehicle-model">Model</label>
      <input
        id="vehicle-model"
        name="model"
        value={model}
        onChange={(event) => setModel(event.target.value)}
        placeholder="e.g. Corolla"
        maxLength={100}
      />

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : voiture ? 'Save changes' : 'Add vehicle'}
        </button>
        {voiture && (
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={isSaving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
