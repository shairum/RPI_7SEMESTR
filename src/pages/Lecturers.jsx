import { useMemo, useState } from 'react'
import LecturerCard from '../components/LecturerCard.jsx'
import { directions, lecturers } from '../data/lecturers.js'
import styles from '../styles/Lecturers.module.css'

const Lecturers = ({ filter, onFilterChange, query, onQueryChange, onNavigate }) => {
  const [sort, setSort] = useState('default')

  const filteredLecturers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const matches = lecturers.filter((lecturer) => {
      const matchesDirection = filter === 'all' || lecturer.direction === filter
      if (!matchesDirection) {
        return false
      }

      if (!normalizedQuery) {
        return true
      }

      const haystack = [
        lecturer.name,
        lecturer.direction,
        lecturer.about,
        lecturer.education,
        lecturer.degree,
        ...lecturer.disciplines.flatMap((discipline) => [
          discipline.title,
          discipline.description,
          ...discipline.topics,
        ]),
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })

    const sorted = [...matches]
    if (sort === 'experience') {
      sorted.sort((a, b) => b.experience - a.experience)
    } else if (sort === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'))
    }

    return sorted
  }, [filter, query, sort])

  const hasActiveFilters = filter !== 'all' || query.trim().length > 0

  const resetFilters = () => {
    onFilterChange('all')
    onQueryChange('')
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <section className={styles.hero}>
          <span className={styles.eyebrow}>Каталог</span>
          <h1 className={styles.title}>Лекторы и программы обучения</h1>
          <p className={styles.lead}>
            10 экспертов, 30 дисциплин и более 300 тем. Выберите направление или введите запрос —
            откройте карточку, чтобы увидеть полную программу и тарифы.
          </p>

          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>{lecturers.length}</span>
              <span className={styles.heroStatLabel}>лекторов</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>
                {lecturers.reduce((sum, lecturer) => sum + lecturer.disciplines.length, 0)}
              </span>
              <span className={styles.heroStatLabel}>дисциплин</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>
                {lecturers.reduce(
                  (sum, lecturer) =>
                    sum +
                    lecturer.disciplines.reduce(
                      (topics, discipline) => topics + discipline.topics.length,
                      0,
                    ),
                  0,
                )}
                +
              </span>
              <span className={styles.heroStatLabel}>тем в программах</span>
            </div>
          </div>
        </section>

        <section className={styles.filters} aria-label="Фильтры лекторов">
          <div className={styles.searchRow}>
            <label className={styles.searchField}>
              <svg
                className={styles.searchIcon}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path
                  d="m20 20-3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Имя лектора, дисциплина или тема"
                aria-label="Поиск по лекторам и темам"
              />
            </label>

            <label className={styles.sortField}>
              <span className={styles.sortLabel}>Сортировка</span>
              <select
                className={styles.sortSelect}
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="default">По умолчанию</option>
                <option value="experience">По стажу</option>
                <option value="name">По имени</option>
              </select>
            </label>
          </div>

          <div className={styles.chips}>
            <button
              type="button"
              className={`${styles.chip} ${filter === 'all' ? styles.chipActive : ''}`}
              onClick={() => onFilterChange('all')}
            >
              Все направления
            </button>
            {directions.map((direction) => (
              <button
                key={direction}
                type="button"
                className={`${styles.chip} ${filter === direction ? styles.chipActive : ''}`}
                onClick={() => onFilterChange(direction)}
              >
                {direction}
              </button>
            ))}
          </div>
        </section>

        <div className={styles.resultsBar} aria-live="polite">
          <span className={styles.resultsCount}>
            Найдено: <strong>{filteredLecturers.length}</strong>
            {query.trim() ? (
              <span className={styles.queryNote}> по запросу «{query.trim()}»</span>
            ) : null}
          </span>
          {hasActiveFilters ? (
            <button type="button" className={styles.reset} onClick={resetFilters}>
              Сбросить фильтры
            </button>
          ) : null}
        </div>

        {filteredLecturers.length > 0 ? (
          <div className={styles.grid}>
            {filteredLecturers.map((lecturer) => (
              <LecturerCard
                key={lecturer.id}
                lecturer={lecturer}
                onBook={() => onNavigate('link')}
              />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>Ничего не найдено</h2>
            <p className={styles.emptyText}>
              Попробуйте изменить запрос или выбрать другое направление. Мы также можем подобрать
              лектора вручную.
            </p>
            <div className={styles.emptyActions}>
              <button type="button" className={styles.emptyPrimary} onClick={resetFilters}>
                Сбросить фильтры
              </button>
              <button
                type="button"
                className={styles.emptySecondary}
                onClick={() => onNavigate('link')}
              >
                Помочь с подбором
              </button>
            </div>
          </div>
        )}

        <section className={styles.help}>
          <div>
            <h2 className={styles.helpTitle}>Не нашли подходящую программу?</h2>
            <p className={styles.helpText}>
              Расскажите о задаче — координатор подберёт лектора и поможет собрать индивидуальную
              программу под ваш уровень и бюджет.
            </p>
          </div>
          <button type="button" className={styles.helpButton} onClick={() => onNavigate('link')}>
            Оставить заявку
          </button>
        </section>
      </div>
    </div>
  )
}

export default Lecturers
