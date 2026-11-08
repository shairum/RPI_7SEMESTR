import { useEffect, useRef, useState } from 'react'
import { directions } from '../data/lecturers.js'
import styles from '../styles/LecturerFinder.module.css'

const popularQueries = ['Python', 'ЕГЭ', 'Дизайн', 'Психология', 'Английский']

const LecturerFinder = ({ onClose, onSearch }) => {
  const [query, setQuery] = useState('')
  const [direction, setDirection] = useState('all')
  const inputRef = useRef(null)
  const dialogRef = useRef(null)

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
    inputRef.current?.focus()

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
      ...dialogRef.current.querySelectorAll('button, input, select, [href]'),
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


  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch({ query: query.trim(), direction })
  }

  return (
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
        aria-labelledby="finder-title"
        onKeyDown={handleTabTrap}
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <span className={styles.eyebrow}>Подбор эксперта</span>
        <h2 id="finder-title" className={styles.title}>
          Найти лектора
        </h2>
        <p className={styles.subtitle}>
          Опишите, чему хотите научиться, — мы покажем подходящих экспертов и их программы.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span className={styles.label}>Что хотите изучить?</span>
            <input
              ref={inputRef}
              className={styles.input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: Python, подготовка к ЕГЭ, UX"
            />
          </label>

          <div className={styles.chips} aria-label="Популярные запросы">
            {popularQueries.map((item) => (
              <button
                key={item}
                type="button"
                className={styles.chip}
                onClick={() => setQuery(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <label className={styles.field}>
            <span className={styles.label}>Направление</span>
            <select
              className={styles.select}
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
            >
              <option value="all">Любое направление</option>
              {directions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>
              Показать лекторов
            </button>
            <button
              type="button"
              className={styles.secondary}
              onClick={() => onSearch({ query: '', direction: 'all' })}
            >
              Смотреть всех
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LecturerFinder
