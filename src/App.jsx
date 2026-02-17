import { useState } from 'react'
import styles from './styles/App.module.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'
import CvPreview from './components/CvPreview'

const initialGeneral = { name: '', email: '', phone: '', location: '', summary: '' }
const initialEducation = { id: Date.now(), school: '', degree: '', field: '', dateFrom: '', dateTo: '' }
const initialExperience = { id: Date.now() + 1, company: '', title: '', responsibilities: '', dateFrom: '', dateTo: '' }

function isGeneralValid(general) {
  return general.name.trim() !== '' &&
    general.email.trim() !== '' &&
    general.phone.trim() !== ''
}

function isEducationValid(educations) {
  return educations.length > 0 && educations.every(
    e => e.school.trim() !== '' && e.degree.trim() !== '' && e.dateFrom.trim() !== ''
  )
}

function isExperienceValid(experiences) {
  return experiences.length > 0 && experiences.every(
    e => e.company.trim() !== '' && e.title.trim() !== '' && e.dateFrom.trim() !== ''
  )
}

export default function App() {
  // --- Shared CV data (lifted up) ---
  const [general, setGeneral] = useState(initialGeneral)
  const [educations, setEducations] = useState([{ ...initialEducation }])
  const [experiences, setExperiences] = useState([{ ...initialExperience }])

  // --- Global submitted state ---
  const [submitted, setSubmitted] = useState(false)

  // --- Tab state ---
  const [activeTab, setActiveTab] = useState('edit')

  const canSubmit = isGeneralValid(general) && isEducationValid(educations) && isExperienceValid(experiences)

  function handleSubmit() {
    if (!canSubmit) return
    setSubmitted(true)
    setActiveTab('preview')
  }

  function handleEditAll() {
    setSubmitted(false)
    setActiveTab('edit')
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.logo}>CV Builder</h1>
        <p className={styles.tagline}>Craft your story, one section at a time.</p>
      </header>

      <div className={styles.tabBar}>
        <button
          className={`${styles.tab} ${activeTab === 'edit' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('edit')}
        >
          <span className={styles.tabIcon}>✎</span> Edit
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'preview' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          <span className={styles.tabIcon}>◉</span> Preview
        </button>
      </div>

      <main className={styles.main}>
        {activeTab === 'edit' && (
          <div className={styles.editorPane}>
            <GeneralInfo
              data={general}
              onChange={setGeneral}
            />
            <Education
              entries={educations}
              onChange={setEducations}
            />
            <Experience
              entries={experiences}
              onChange={setExperiences}
            />

            <div className={styles.submitRow}>
              {!canSubmit && (
                <p className={styles.validationHint}>
                  Complete all required fields (name, email, phone, at least one education and one experience entry) to generate your CV.
                </p>
              )}
              <button
                className={styles.submitBtn}
                onClick={handleSubmit}
                disabled={!canSubmit}
              >
                Generate CV →
              </button>
            </div>
          </div>
        )}

        {activeTab === 'preview' && (
          <div className={styles.previewPane}>
            {submitted ? (
              <>
                <div className={styles.previewActions}>
                  <button className={styles.editAllBtn} onClick={handleEditAll}>
                    ← Back to Editor
                  </button>
                  <button className={styles.printBtn} onClick={() => window.print()}>
                    ⎙ Print / Save PDF
                  </button>
                </div>
                <CvPreview
                  general={general}
                  educations={educations}
                  experiences={experiences}
                />
              </>
            ) : (
              <div className={styles.emptyPreview}>
                <div className={styles.emptyIcon}>📄</div>
                <h2>No CV generated yet</h2>
                <p>Fill in your details in the Editor tab and click <strong>Generate CV</strong> to see your preview here.</p>
                <button className={styles.goEditBtn} onClick={() => setActiveTab('edit')}>
                  Go to Editor
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
