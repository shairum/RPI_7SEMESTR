import SectionTitle from '../components/SectionTitle.jsx'
import { stats } from '../data/site.js'
import styles from '../styles/About.module.css'

const values = [
  {
    title: 'Экспертиза без компромиссов',
    text: 'Проверяем образование, опыт и преподавательские навыки каждого лектора. В каталоге только те, кого рекомендуем сами.',
  },
  {
    title: 'Практика вместо теории',
    text: 'Каждая программа строится вокруг реальных задач: кейсов, проектов и упражнений, а не только слайдов.',
  },
  {
    title: 'Уважение к аудитории',
    text: 'Подстраиваем темп, глубину и формат под слушателей — от школьника до руководителя направления.',
  },
  {
    title: 'Прозрачность',
    text: 'Фиксируем стоимость, состав программы и ожидаемые результаты до начала занятий. Без сюрпризов.',
  },
]

const milestones = [
  {
    year: '2021',
    title: 'Идея и первый каталог',
    text: 'Собрали 12 лекторов и провели первые открытые лекции для студентов технических специальностей.',
  },
  {
    year: '2023',
    title: 'Корпоративное направление',
    text: 'Запустили программы для команд: аналитика данных, инженерные дисциплины и управление проектами.',
  },
  {
    year: '2025',
    title: 'Партнёрская сеть',
    text: 'К платформе присоединились ICL и «Татнефть» — появились совместные практикумы и стажировки.',
  },
  {
    year: '2026',
    title: '10 направлений',
    text: 'Расширили каталог до 30 дисциплин и 300+ тем: от алгоритмов до международных отношений.',
  },
]

const team = [
  {
    initials: 'АК',
    name: 'Анна Ковалёва',
    role: 'Руководитель образовательных программ',
    text: 'Отвечает за качество программ и подбор лекторов под задачи слушателей.',
  },
  {
    initials: 'МД',
    name: 'Максим Дорохов',
    role: 'Куратор корпоративного обучения',
    text: 'Помогает компаниям выстраивать долгосрочные программы развития команд.',
  },
  {
    initials: 'ЕЛ',
    name: 'Екатерина Литвинова',
    role: 'Менеджер по работе со слушателями',
    text: 'Сопровождает от первой заявки до обратной связи после завершения курса.',
  },
]

const About = ({ onNavigate, onFindLecturer }) => {
  return (
    <div className={styles.page}>
      <div className="container">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>О платформе</span>
            <h1 className={styles.title}>
              Образование, которое соединяет экспертизу и реальные задачи
            </h1>
            <p className={styles.lead}>
              Лекториум — это пространство, где компании, университеты и некоммерческие
              организации находят лекторов, способных увлечь аудиторию и передать практические
              знания.
            </p>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.heroCardRow}>
              <span className={styles.heroCardValue}>5 лет</span>
              <span className={styles.heroCardLabel}>развиваем платформу</span>
            </div>
            <div className={styles.heroCardRow}>
              <span className={styles.heroCardValue}>10</span>
              <span className={styles.heroCardLabel}>направлений обучения</span>
            </div>
            <div className={styles.heroCardRow}>
              <span className={styles.heroCardValue}>92%</span>
              <span className={styles.heroCardLabel}>слушателей возвращаются</span>
            </div>
          </div>
        </section>

        <div className={styles.statsRow}>
          {stats.map((item) => (
            <div key={item.label} className={styles.stat}>
              <span className={styles.statValue}>{item.value}</span>
              <span className={styles.statLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <section className={styles.mission}>
          <div>
            <span className={styles.blockEyebrow}>Наша миссия</span>
            <h2 className={styles.missionTitle}>
              Сделать сильную экспертизу доступной каждому
            </h2>
            <p className={styles.missionText}>
              Мы верим, что качественное образование рождается на пересечении науки, практики
              и живого диалога. Поэтому соединяем организации с людьми, которые умеют объяснять
              сложное просто и вдохновлять учиться дальше.
            </p>
            <p className={styles.missionText}>
              Наша работа — снять с заказчика организационную рутину: проверить эксперта,
              согласовать программу, рассчитать бюджет и проследить, чтобы занятие принесло
              результат.
            </p>
          </div>
          <aside className={styles.quoteCard}>
            <span className={styles.quoteMark} aria-hidden="true">
              “
            </span>
            <p className={styles.quote}>
              Хороший лектор не просто передаёт факты — он меняет то, как человек смотрит
              на предмет.
            </p>
            <span className={styles.quoteAuthor}>Команда Лекториума</span>
          </aside>
        </section>

        <section className={styles.section}>
          <SectionTitle
            eyebrow="Ценности"
            title="Наши принципы"
            description="Четыре правила, по которым мы строим каждое сотрудничество — с лектором, слушателем и партнёром."
          />
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <article key={value.title} className={styles.valueCard}>
                <span className={styles.valueNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            eyebrow="История"
            title="Как мы росли"
            description="От небольшого каталога лекторов до платформы с корпоративными программами и партнёрской сетью."
          />
          <ol className={styles.timeline}>
            {milestones.map((item) => (
              <li key={item.year} className={styles.milestone}>
                <span className={styles.milestoneYear}>{item.year}</span>
                <div className={styles.milestoneBody}>
                  <h3 className={styles.milestoneTitle}>{item.title}</h3>
                  <p className={styles.milestoneText}>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <SectionTitle
            eyebrow="Команда"
            title="Люди, которые рядом"
            description="Координаторы платформы помогают выбрать программу, согласовать даты и остаются на связи на всех этапах."
          />
          <div className={styles.teamGrid}>
            {team.map((member) => (
              <article key={member.name} className={styles.teamCard}>
                <span className={styles.avatar} aria-hidden="true">
                  {member.initials}
                </span>
                <h3 className={styles.teamName}>{member.name}</h3>
                <span className={styles.teamRole}>{member.role}</span>
                <p className={styles.teamText}>{member.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <div>
            <h2 className={styles.ctaTitle}>Хотите учиться у лучших?</h2>
            <p className={styles.ctaText}>
              Подберём лектора под вашу цель или поможем собрать программу для команды.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <button type="button" className={styles.ctaPrimary} onClick={onFindLecturer}>
              Найти лектора
            </button>
            <button
              type="button"
              className={styles.ctaSecondary}
              onClick={() => onNavigate('link')}
            >
              Написать нам
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
