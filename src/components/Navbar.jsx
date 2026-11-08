import { useEffect, useRef } from 'react'
import { contactInfo, navItems } from '../data/site.js'
import styles from '../styles/Navbar.module.css'

const Navbar = ({ currentSection, onNavigate, onFindLecturer }) => {
  const activeRef = useRef(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [currentSection])

  return (
    <header className={styles.header}>
      <div className={`${styles.inner} container`}>
        <div className={styles.top}>
          <button
            type="button"
            className={styles.brand}
            onClick={() => onNavigate('info')}
            aria-label="Лекториум — на главную"
          >
            <span className={styles.logoMark} aria-hidden="true">
              Л
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>Лекториум</span>
              <span className={styles.brandTag}>учебная платформа</span>
            </span>
          </button>

          <div className={styles.actions}>
            <a className={styles.phone} href={contactInfo.phoneHref}>
              {contactInfo.phone}
            </a>
            <button type="button" className={styles.cta} onClick={() => onNavigate('link')}>
              Записаться
            </button>
          </div>
        </div>

        <nav className={styles.navBar} aria-label="Основная навигация">
          <div className={styles.navScroll}>
            {navItems.map((item) => (
              <button
                key={item.id}
                ref={currentSection === item.id ? activeRef : null}
                type="button"
                className={`${styles.navButton} ${
                  currentSection === item.id ? styles.active : ''
                }`}
                onClick={() => onNavigate(item.id)}
                aria-current={currentSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button type="button" className={styles.findButton} onClick={onFindLecturer}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Найти лектора
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
