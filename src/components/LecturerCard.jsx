import { useState } from 'react'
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

const LecturerCard = ({ lecturer, compact = false, onOpen, onBook }) => {
  const [expanded, setExpanded] = useState(false)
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

        {compact ? (
          <button type="button" className={styles.more} onClick={onOpen}>
            Смотреть программу
          </button>
        ) : (
          <button
            type="button"
            className={`${styles.more} ${expanded ? styles.moreActive : ''}`}
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? 'Свернуть' : 'Подробнее'}
            <span className={styles.chevron} aria-hidden="true">
              ↓
            </span>
          </button>
        )}
      </div>

      {!compact && expanded ? (
        <div className={styles.details}>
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

          <button type="button" className={styles.book} onClick={onBook}>
            Записаться на занятие
          </button>
        </div>
      ) : null}
    </article>
  )
}

export default LecturerCard
