import { useState } from 'react'
import styles from '../styles/Section.module.css'

function newEntry() {
  return { id: Date.now(), company: '', title: '', responsibilities: '', dateFrom: '', dateTo: '' }
}

function isEntryValid(e) {
  return e.company.trim() !== '' && e.title.trim() !== '' && e.dateFrom.trim() !== ''
}

export default function Experience({ entries, onChange }) {
  const [isEditing, setIsEditing] = useState(true)
  const [drafts, setDrafts] = useState(entries.map(e => ({ ...e })))

  function updateDraft(id, field, value) {
    setDrafts(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e))
  }

  function addEntry() {
    setDrafts(prev => [...prev, newEntry()])
  }

  function removeEntry(id) {
    setDrafts(prev => prev.filter(e => e.id !== id))
  }

  function handleSave() {
    onChange(drafts)
    setIsEditing(false)
  }

  function handleEdit() {
    setDrafts(entries.map(e => ({ ...e })))
    setIsEditing(true)
  }

  const allValid = drafts.length > 0 && drafts.every(isEntryValid)

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleGroup}>
          <span className={styles.sectionNumber}>03</span>
          <h2 className={styles.sectionTitle}>Work Experience</h2>
        </div>
        {!isEditing && (
          <button className={styles.editBtn} onClick={handleEdit}>
            Edit
          </button>
        )}
      </div>

      {isEditing ? (
        <div className={styles.form}>
          {drafts.map((entry, index) => (
            <div key={entry.id} className={styles.entryCard}>
              <div className={styles.entryCardHeader}>
                <span className={styles.entryLabel}>Position {index + 1}</span>
                {drafts.length > 1 && (
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeEntry(entry.id)}
                    aria-label="Remove entry"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>
                    Company <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={styles.input}
                    type="text"
                    value={entry.company}
                    onChange={e => updateDraft(entry.id, 'company', e.target.value)}
                    placeholder="e.g. Acme Corp"
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>
                    Job Title <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={styles.input}
                    type="text"
                    value={entry.title}
                    onChange={e => updateDraft(entry.id, 'title', e.target.value)}
                    placeholder="e.g. Senior Developer"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Main Responsibilities</label>
                <textarea
                  className={styles.textarea}
                  value={entry.responsibilities}
                  onChange={e => updateDraft(entry.id, 'responsibilities', e.target.value)}
                  placeholder="Describe your key responsibilities and achievements…"
                  rows={3}
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>
                    From <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={styles.input}
                    type="month"
                    value={entry.dateFrom}
                    onChange={e => updateDraft(entry.id, 'dateFrom', e.target.value)}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>To</label>
                  <input
                    className={styles.input}
                    type="month"
                    value={entry.dateTo}
                    onChange={e => updateDraft(entry.id, 'dateTo', e.target.value)}
                    placeholder="Leave blank if current"
                  />
                </div>
              </div>
            </div>
          ))}

          <button className={styles.addBtn} onClick={addEntry}>
            + Add Another Position
          </button>

          <div className={styles.formActions}>
            <button
              className={styles.saveBtn}
              onClick={handleSave}
              disabled={!allValid}
            >
              Save Section
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.displayBlock}>
          {entries.map((entry, index) => (
            <div key={entry.id} className={`${styles.displayEntry} ${index < entries.length - 1 ? styles.displayEntryDivider : ''}`}>
              <div className={styles.displayRow}>
                <span className={styles.displayLabel}>Company</span>
                <span className={styles.displayValue}>{entry.company}</span>
              </div>
              <div className={styles.displayRow}>
                <span className={styles.displayLabel}>Title</span>
                <span className={styles.displayValue}>{entry.title}</span>
              </div>
              <div className={styles.displayRow}>
                <span className={styles.displayLabel}>Period</span>
                <span className={styles.displayValue}>
                  {formatMonth(entry.dateFrom)} – {entry.dateTo ? formatMonth(entry.dateTo) : 'Present'}
                </span>
              </div>
              {entry.responsibilities && (
                <div className={styles.displayRow}>
                  <span className={styles.displayLabel}>Responsibilities</span>
                  <span className={styles.displayValue}>{entry.responsibilities}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function formatMonth(str) {
  if (!str) return ''
  const [year, month] = str.split('-')
  const date = new Date(year, parseInt(month) - 1)
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}
