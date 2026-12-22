import { useState } from 'react'
import LecturerDetailsModal from './LecturerDetailsModal.jsx'
import styles from '../styles/LecturerCard.module.css'

const gradients = {
  'IT и математика': 'linear-gradient(135deg, #2f6fd0, #6aa6f0)',
  'Биология и медицина': 'linear-gradient(135deg, #1f8a70, #5cc9a7)',
  'Экономика и финансы': 'linear-gradient(135deg, #b06a1f, #e6b25c)',
  Архитектура: 'linear-gradient(135deg, #6a5a4a, #b19b83)',
  Физика: 'linear-gradient(135deg, #3d4e8a, #7c8fd6)',
  'Русский язык и литература': 'linear-gradient(135deg, #9c3d5c, #dd7f9b)',
  Дизайн: 'linear-gradient(135deg, #7c3fa0, #c07fe0)',
  Психология: 'linear-gradient(135deg, #a0522d, #d99a74)',
  'Математика и Data Science': 'linear-gradient(135deg, #1e6f8f, #5fb6d6)',
  'Международные отношения': 'linear-gradient(135deg, #214e6b, #5b8fae)',
}

const LecturerCard = ({ lecturer, compact = false, onBook }) => {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const firstTariff = lecturer.tariffs[0]
  const experienceLabel = `${lecturer.experience} лет стажа`
  const degreeLabel = lecturer.degree === 'нет' ? 'Практикующий эксперт' : lecturer.degree

  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <div className={styles.top}>
        <div
          className={styles.avatar}
          style={{ background: gradients[lecturer.direction] || gradients['IT и математика'] }}
        >
          <span className={styles.initials} aria-hidden="true">
            {lecturer.initials}
          </span>
          <img
            className={styles.photo}
            src={lecturer.photo}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className={styles.headline}>
          <span className={styles.tag}>{lecturer.direction}</span>
          <h3 className={styles.name}>{lecturer.name}</h3>
          <div className={styles.metaRow}>
            <p className={styles.degree}>{degreeLabel}</p>
            <span className={styles.experience}>{experienceLabel}</span>
          </div>
        </div>
      </div>

      <p className={styles.about}>{lecturer.about}</p>

      <ul className={styles.chips}>
        {lecturer.disciplines.map((discipline) => (
          <li key={discipline.title} className={styles.chip}>
            {discipline.title}
          </li>
        ))}
      </ul>

      <div className={styles.bottom}>
        <div className={styles.price}>
          <span className={styles.priceLabel}>Занятие от</span>
          <span className={styles.priceValue}>{firstTariff.price}</span>
        </div>

        <button
          type="button"
          className={styles.more}
          onClick={() => setDetailsOpen(true)}
          aria-haspopup="dialog"
        >
          {compact ? 'Смотреть программу' : 'Подробнее'}
        </button>
      </div>

      {detailsOpen ? (
        <LecturerDetailsModal
          lecturer={lecturer}
          onClose={() => setDetailsOpen(false)}
          onBook={onBook}
        />
      ) : null}
    </article>
  )
}

export default LecturerCard
