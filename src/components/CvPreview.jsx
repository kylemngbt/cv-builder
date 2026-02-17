import styles from '../styles/CvPreview.module.css'

function formatMonth(str) {
  if (!str) return ''
  const [year, month] = str.split('-')
  const date = new Date(year, parseInt(month) - 1)
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function CvPreview({ general, educations, experiences }) {
  return (
    <div className={styles.cv} id="cv-preview">
      {/* ── Header ── */}
      <header className={styles.cvHeader}>
        <h1 className={styles.cvName}>{general.name}</h1>
        <div className={styles.cvContact}>
          {general.email && <span className={styles.cvContactItem}>{general.email}</span>}
          {general.phone && <span className={styles.cvContactItem}>{general.phone}</span>}
          {general.location && <span className={styles.cvContactItem}>{general.location}</span>}
        </div>
        {general.summary && (
          <p className={styles.cvSummary}>{general.summary}</p>
        )}
      </header>

      {/* ── Education ── */}
      {educations.length > 0 && (
        <section className={styles.cvSection}>
          <h2 className={styles.cvSectionTitle}>Education</h2>
          <div className={styles.cvSectionDivider} />
          {educations.map(entry => (
            <div key={entry.id} className={styles.cvEntry}>
              <div className={styles.cvEntryHeader}>
                <div className={styles.cvEntryMain}>
                  <span className={styles.cvEntryTitle}>{entry.school}</span>
                  <span className={styles.cvEntrySubtitle}>
                    {entry.degree}{entry.field ? ` — ${entry.field}` : ''}
                  </span>
                </div>
                <span className={styles.cvEntryDate}>
                  {formatMonth(entry.dateFrom)} – {entry.dateTo ? formatMonth(entry.dateTo) : 'Present'}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ── Experience ── */}
      {experiences.length > 0 && (
        <section className={styles.cvSection}>
          <h2 className={styles.cvSectionTitle}>Work Experience</h2>
          <div className={styles.cvSectionDivider} />
          {experiences.map(entry => (
            <div key={entry.id} className={styles.cvEntry}>
              <div className={styles.cvEntryHeader}>
                <div className={styles.cvEntryMain}>
                  <span className={styles.cvEntryTitle}>{entry.title}</span>
                  <span className={styles.cvEntrySubtitle}>{entry.company}</span>
                </div>
                <span className={styles.cvEntryDate}>
                  {formatMonth(entry.dateFrom)} – {entry.dateTo ? formatMonth(entry.dateTo) : 'Present'}
                </span>
              </div>
              {entry.responsibilities && (
                <p className={styles.cvEntryBody}>{entry.responsibilities}</p>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  )
}
