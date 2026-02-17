import { useState } from 'react'
import styles from '../styles/Section.module.css'

function newEntry() {
  return { id: Date.now(), school: '', degree: '', field: '', dateFrom: '', dateTo: '' }
}

function isEntryValid(e) {
  return e.school.trim() !== '' && e.degree.trim() !== '' && e.dateFrom.trim() !== ''
}

export default function Education({ entries, onChange }) {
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
          <span className={styles.sectionNumber}>02</span>
          <h2 className={styles.sectionTitle}>Education</h2>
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
                <span className={styles.entryLabel}>Entry {index + 1}</span>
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
                    School / University <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={styles.input}
                    type="text"
                    value={entry.school}
                    onChange={e => updateDraft(entry.id, 'school', e.target.value)}
                    placeholder="e.g. MIT"
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>
                    Degree <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={styles.input}
                    type="text"
                    value={entry.degree}
                    onChange={e => updateDraft(entry.id, 'degree', e.target.value)}
                    placeholder="e.g. Bachelor of Science"
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Field of Study</label>
                  <input
                    className={styles.input}
                    type="text"
                    value={entry.field}
                    onChange={e => updateDraft(entry.id, 'field', e.target.value)}
                    placeholder="e.g. Computer Science"
                  />
                </div>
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
            + Add Another School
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
                <span className={styles.displayLabel}>School</span>
                <span className={styles.displayValue}>{entry.school}</span>
              </div>
              <div className={styles.displayRow}>
                <span className={styles.displayLabel}>Degree</span>
                <span className={styles.displayValue}>
                  {entry.degree}{entry.field ? ` in ${entry.field}` : ''}
                </span>
              </div>
              <div className={styles.displayRow}>
                <span className={styles.displayLabel}>Period</span>
                <span className={styles.displayValue}>
                  {formatMonth(entry.dateFrom)} – {entry.dateTo ? formatMonth(entry.dateTo) : 'Present'}
                </span>
              </div>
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
