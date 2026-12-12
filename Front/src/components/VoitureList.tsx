import type { Voiture } from '../types/voiture'

interface VoitureListProps {
  voitures: Voiture[]
  isLoading: boolean
  onEdit: (voiture: Voiture) => void
  onDelete: (voiture: Voiture) => void
}

export function VoitureList({
  voitures,
  isLoading,
  onEdit,
  onDelete,
}: VoitureListProps) {
  if (isLoading) {
    return <p className="list-message">Loading vehicles...</p>
  }

  if (voitures.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">01</span>
        <p>No vehicles yet</p>
        <span>Add your first vehicle using the form.</span>
      </div>
    )
  }

  return (
    <ul className="vehicle-list">
      {voitures.map((voiture) => (
        <li className="vehicle-row" key={voiture.id}>
          <div className="vehicle-avatar" aria-hidden="true">
            {voiture.name.trim().charAt(0).toUpperCase() || '?'}
          </div>
          <div className="vehicle-details">
            <span className="vehicle-name">{voiture.name}</span>
            <span className="vehicle-model">{voiture.model || 'Model not specified'}</span>
          </div>
          <div className="vehicle-actions">
            <button
              className="icon-button"
              type="button"
              onClick={() => onEdit(voiture)}
              aria-label={`Edit ${voiture.name}`}
              title="Edit vehicle"
            >
              Edit
            </button>
            <button
              className="icon-button icon-button-danger"
              type="button"
              onClick={() => onDelete(voiture)}
              aria-label={`Delete ${voiture.name}`}
              title="Delete vehicle"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
