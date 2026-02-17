import { useState } from 'react'
import styles from '../styles/Section.module.css'

export default function GeneralInfo({ data, onChange }) {
  const [isEditing, setIsEditing] = useState(true)
  const [draft, setDraft] = useState({ ...data })

  function handleChange(e) {
    const updated = { ...draft, [e.target.name]: e.target.value }
    setDraft(updated)
  }

  function handleSave() {
    onChange(draft)
    setIsEditing(false)
  }

  function handleEdit() {
    setDraft({ ...data })
    setIsEditing(true)
  }

  const isValid = draft.name.trim() && draft.email.trim() && draft.phone.trim()

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleGroup}>
          <span className={styles.sectionNumber}>01</span>
          <h2 className={styles.sectionTitle}>General Information</h2>
        </div>
        {!isEditing && (
          <button className={styles.editBtn} onClick={handleEdit}>
            Edit
          </button>
        )}
      </div>

      {isEditing ? (
        <div className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>
                Full Name <span className={styles.required}>*</span>
              </label>
              <input
                className={styles.input}
                type="text"
                name="name"
                value={draft.name}
                onChange={handleChange}
                placeholder="e.g. Jane Smith"
                autoFocus
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Location</label>
              <input
                className={styles.input}
                type="text"
                name="location"
                value={draft.location}
                onChange={handleChange}
                placeholder="e.g. London, UK"
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>
                Email <span className={styles.required}>*</span>
              </label>
              <input
                className={styles.input}
                type="email"
                name="email"
                value={draft.email}
                onChange={handleChange}
                placeholder="jane@example.com"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>
                Phone <span className={styles.required}>*</span>
              </label>
              <input
                className={styles.input}
                type="tel"
                name="phone"
                value={draft.phone}
                onChange={handleChange}
                placeholder="+1 555 000 0000"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Professional Summary</label>
            <textarea
              className={styles.textarea}
              name="summary"
              value={draft.summary}
              onChange={handleChange}
              placeholder="A brief statement about your professional background and goals…"
              rows={3}
            />
          </div>

          <div className={styles.formActions}>
            <button
              className={styles.saveBtn}
              onClick={handleSave}
              disabled={!isValid}
            >
              Save Section
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.displayBlock}>
          <div className={styles.displayRow}>
            <span className={styles.displayLabel}>Name</span>
            <span className={styles.displayValue}>{data.name}</span>
          </div>
          {data.location && (
            <div className={styles.displayRow}>
              <span className={styles.displayLabel}>Location</span>
              <span className={styles.displayValue}>{data.location}</span>
            </div>
          )}
          <div className={styles.displayRow}>
            <span className={styles.displayLabel}>Email</span>
            <span className={styles.displayValue}>{data.email}</span>
          </div>
          <div className={styles.displayRow}>
            <span className={styles.displayLabel}>Phone</span>
            <span className={styles.displayValue}>{data.phone}</span>
          </div>
          {data.summary && (
            <div className={styles.displayRow}>
              <span className={styles.displayLabel}>Summary</span>
              <span className={styles.displayValue}>{data.summary}</span>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
