import { useEffect, useState } from 'react'
import { VoitureForm } from './components/VoitureForm'
import { VoitureList } from './components/VoitureList'
import {
  addVoiture,
  deleteVoiture,
  getVoitures,
  updateVoiture,
} from './services/voitureService'
import type { Voiture, VoitureInput } from './types/voiture'
import './App.css'

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function App() {
  const [voitures, setVoitures] = useState<Voiture[]>([])
  const [editingVoiture, setEditingVoiture] = useState<Voiture | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    let isCurrent = true

    getVoitures()
      .then((items) => {
        if (isCurrent) {
          setVoitures(items)
        }
      })
      .catch((loadError: unknown) => {
        if (isCurrent) {
          setError(getErrorMessage(loadError))
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false)
        }
      })

    return () => {
      isCurrent = false
    }
  }, [])

  async function refreshVoitures() {
    setVoitures(await getVoitures())
  }

  async function handleSave(values: VoitureInput) {
    setError(null)
    setNotice(null)

    try {
      if (editingVoiture) {
        await updateVoiture(editingVoiture.id, values)
        setNotice('Vehicle updated successfully.')
      } else {
        await addVoiture(values)
        setNotice('Vehicle added successfully.')
      }

      setEditingVoiture(null)
      await refreshVoitures()
    } catch (saveError) {
      setError(getErrorMessage(saveError))
    }
  }

  async function handleDelete(voiture: Voiture) {
    if (!window.confirm(`Delete "${voiture.name}"? This cannot be undone.`)) {
      return
    }

    setError(null)
    setNotice(null)

    try {
      await deleteVoiture(voiture.id)
      setNotice('Vehicle deleted successfully.')
      await refreshVoitures()
    } catch (deleteError) {
      setError(getErrorMessage(deleteError))
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Garage home">
          <span className="brand-mark" aria-hidden="true">G</span>
          <span>Garage</span>
        </a>
        <span className="topbar-label">VEHICLE MANAGEMENT</span>
      </header>

      <section className="page-heading" aria-labelledby="page-title">
        <p className="eyebrow">YOUR FLEET</p>
        <h1 id="page-title">Vehicle inventory</h1>
        <p className="page-description">
          Keep track of the vehicles in your garage.
        </p>
      </section>

      {(error || notice) && (
        <div
          className={`feedback ${error ? 'feedback-error' : 'feedback-success'}`}
          role={error ? 'alert' : 'status'}
        >
          <span>{error ?? notice}</span>
          {error && (
            <button
              className="feedback-dismiss"
              type="button"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
            >
              ×
            </button>
          )}
        </div>
      )}

      <div className="content-grid">
        <section className="panel inventory-panel" aria-labelledby="inventory-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h2 id="inventory-title">All vehicles</h2>
            </div>
            <span className="count-badge">{voitures.length}</span>
          </div>
          <VoitureList
            voitures={voitures}
            isLoading={isLoading}
            onEdit={setEditingVoiture}
            onDelete={handleDelete}
          />
        </section>

        <section className="panel form-panel" aria-labelledby="form-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">{editingVoiture ? 'MAKE CHANGES' : 'NEW ENTRY'}</p>
              <h2 id="form-title">
                {editingVoiture ? 'Edit vehicle' : 'Add a vehicle'}
              </h2>
            </div>
            <span className="form-icon" aria-hidden="true">
              {editingVoiture ? '✎' : '+'}
            </span>
          </div>
          <VoitureForm
            key={editingVoiture?.id ?? 'new'}
            voiture={editingVoiture}
            onSubmit={handleSave}
            onCancel={() => setEditingVoiture(null)}
          />
        </section>
      </div>

      <footer className="page-footer">
        <span>GARAGE INVENTORY</span>
        <span>Simple, organized, ready to go.</span>
      </footer>
    </main>
  )
}

export default App
