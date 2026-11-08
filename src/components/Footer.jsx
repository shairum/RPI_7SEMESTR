import { contactInfo, navItems, subjectAreas } from '../data/site.js'
import styles from '../styles/Footer.module.css'

const Footer = ({ onNavigate, onFindLecturer }) => {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <div className={styles.brandRow}>
              <span className={styles.logoMark} aria-hidden="true">
                Л
              </span>
              <span className={styles.brandName}>Лекториум</span>
            </div>
            <p className={styles.brandText}>
              Соединяем компании, образовательные учреждения и НКО с профессиональными
              лекторами, спикерами и тренерами.
            </p>
            <button type="button" className={styles.findButton} onClick={onFindLecturer}>
              Подобрать лектора
            </button>
          </div>

          <div>
            <h3 className={styles.heading}>Навигация</h3>
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => onNavigate(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Направления</h3>
            <ul className={styles.list}>
              {subjectAreas.slice(0, 6).map((area) => (
                <li key={area.title}>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => onNavigate('lecturers')}
                  >
                    {area.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Контакты</h3>
            <ul className={styles.contacts}>
              <li>
                <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
              </li>
              <li>
                <a href={contactInfo.emailHref}>{contactInfo.email}</a>
              </li>
              <li>{contactInfo.address}</li>
              <li>{contactInfo.hours}</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Лекториум. Учебная платформа.</span>
          <span>Сделано на React без сторонних библиотек</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
