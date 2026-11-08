import SectionTitle from '../components/SectionTitle.jsx'
import { partners } from '../data/site.js'
import styles from '../styles/Partners.module.css'

const formats = [
  {
    title: 'Совместные образовательные программы',
    text: 'Разрабатываем курсы и практикумы вместе с экспертами партнёра: от содержания до оценки результатов.',
  },
  {
    title: 'Корпоративное обучение',
    text: 'Проводим закрытые лекции и тренинги для команд партнёра в удобном формате — онлайн или на площадке компании.',
  },
  {
    title: 'Стажировки и карьерные события',
    text: 'Соединяем слушателей с работодателями: мастер-классы, разбор кейсов, стажировки и дни карьеры.',
  },
]

const Partners = ({ onNavigate }) => {
  return (
    <div className={styles.page}>
      <div className="container">
        <section className={styles.hero}>
          <span className={styles.eyebrow}>Партнёры</span>
          <h1 className={styles.title}>Компании, с которыми мы делаем образование сильнее</h1>
          <p className={styles.lead}>
            Мы сотрудничаем с технологическими, промышленными и образовательными организациями.
            Вместе создаём программы, которые отвечают реальным запросам рынка.
          </p>
          <div className={styles.logoStrip}>
            {partners.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.stripLink}
              >
                <img src={partner.logo} alt={partner.logoAlt} className={styles.stripLogo} />
              </a>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            eyebrow="Сотрудничество"
            title="Наши партнёры"
            description="Нажмите на логотип или ссылку, чтобы перейти на официальный сайт компании."
          />

          <div className={styles.partnerList}>
            {partners.map((partner) => (
              <article key={partner.id} className={styles.partnerCard}>
                <div className={styles.partnerLogoCol}>
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt}
                    className={styles.partnerLogo}
                  />
                  <span className={styles.partnerIndustry}>{partner.industry}</span>
                </div>

                <div className={styles.partnerContent}>
                  <div className={styles.partnerTitleRow}>
                    <h3 className={styles.partnerName}>{partner.name}</h3>
                    <a
                      className={styles.partnerExternal}
                      href={partner.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Перейти на сайт ${partner.name}`}
                    >
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <p className={styles.partnerText}>{partner.description}</p>
                  <p className={styles.partnerCooperation}>{partner.cooperation}</p>

                  <a
                    className={styles.partnerLink}
                    href={partner.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Перейти на сайт компании
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            eyebrow="Форматы"
            title="Как мы работаем вместе"
            description="Выберите формат сотрудничества — мы адаптируем его под задачи вашей организации."
          />
          <div className={styles.formatsGrid}>
            {formats.map((format, index) => (
              <article key={format.title} className={styles.formatCard}>
                <span className={styles.formatNumber}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.formatTitle}>{format.title}</h3>
                <p className={styles.formatText}>{format.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <div>
            <h2 className={styles.ctaTitle}>Хотите стать партнёром?</h2>
            <p className={styles.ctaText}>
              Расскажите о вашей организации и задачах — предложим формат сотрудничества
              и подготовим программу.
            </p>
          </div>
          <button type="button" className={styles.ctaButton} onClick={() => onNavigate('link')}>
            Обсудить сотрудничество
          </button>
        </section>
      </div>
    </div>
  )
}

export default Partners
