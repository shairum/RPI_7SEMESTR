import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from '../styles/LecturerDetailsModal.module.css'

const getModalRoot = () => document.getElementById('modal-root') || document.body

const LecturerDetailsModal = ({ lecturer, onClose, onBook }) => {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [onClose])

  const handleTabTrap = (event) => {
    if (event.key !== 'Tab' || !dialogRef.current) {
      return
    }

    const focusable = [
      ...dialogRef.current.querySelectorAll(
        'button, summary, [href], input, select, textarea',
      ),
    ].filter((element) => !element.disabled)

    if (focusable.length === 0) {
      return
    }

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const titleId = `lecturer-details-${lecturer.id}`

  return createPortal(
    <div
      className={styles.overlay}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleTabTrap}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Закрыть"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <span className={styles.tag}>{lecturer.direction}</span>
        <h2 id={titleId} className={styles.title}>
          {lecturer.name}
        </h2>
        <p className={styles.about}>{lecturer.about}</p>

        <dl className={styles.facts}>
          <div>
            <dt>Образование</dt>
            <dd>{lecturer.education}</dd>
          </div>
          <div>
            <dt>Учёная степень</dt>
            <dd>{lecturer.degree === 'нет' ? 'нет' : lecturer.degree}</dd>
          </div>
          <div>
            <dt>Опыт преподавания</dt>
            <dd>{lecturer.experience} лет</dd>
          </div>
        </dl>

        <div className={styles.disciplines}>
          {lecturer.disciplines.map((discipline) => (
            <details key={discipline.title} className={styles.discipline}>
              <summary className={styles.summary}>
                <span className={styles.summaryTitle}>{discipline.title}</span>
                <span className={styles.summaryMeta}>
                  {discipline.topics.length} тем
                  <span className={styles.toggle} aria-hidden="true">
                    +
                  </span>
                </span>
              </summary>
              <div className={styles.disciplineBody}>
                <p className={styles.disciplineDescription}>{discipline.description}</p>
                <ol className={styles.topics}>
                  {discipline.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ol>
              </div>
            </details>
          ))}
        </div>

        <div className={styles.tariffs}>
          {lecturer.tariffs.map((tariff) => (
            <div key={tariff.label} className={styles.tariff}>
              <span className={styles.tariffLabel}>{tariff.label}</span>
              <span className={styles.tariffPrice}>{tariff.price}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className={styles.book}
          onClick={() => {
            onClose()
            onBook?.()
          }}
        >
          Записаться на занятие
        </button>
      </div>
    </div>,
    getModalRoot(),
  )
}

export default LecturerDetailsModal
