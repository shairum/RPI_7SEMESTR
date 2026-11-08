import LecturerCard from '../components/LecturerCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { lecturers } from '../data/lecturers.js'
import { advantages, partners, stats, steps, subjectAreas, testimonials } from '../data/site.js'
import styles from '../styles/Info.module.css'

const Info = ({ onNavigate, onFindLecturer, onOpenLecturer, onOpenDirection }) => {
  const featuredLecturers = ['petrov', 'smirnova', 'kozlova']
    .map((id) => lecturers.find((lecturer) => lecturer.id === id))
    .filter(Boolean)

  return (
    <div className={styles.page}>
      <div className="container">
        <section className={styles.hero}>
          <div className={styles.heroMedia}>
            <img
              className={styles.heroImage}
              src="/images/hero-lecturer.png"
              alt="Лектор проводит занятие для слушателей"
            />
            <span className={styles.heroBadge}>Онлайн и офлайн</span>
          </div>

          <div className={styles.heroBody}>
            <span className={styles.eyebrow}>Учебная платформа</span>
            <h1 className={styles.heroTitle}>
              Наши лекторы — признанные специалисты в своих областях, готовые делиться опытом
              и знаниями.
            </h1>
            <p className={styles.heroText}>
              Подберём эксперта под вашу задачу: от подготовки к экзамену до корпоративного
              обучения целой команды. Прозрачные тарифы и программа, собранная под вас.
            </p>

            <div className={styles.heroActions}>
              <button type="button" className={styles.primary} onClick={onFindLecturer}>
                Найти лектора
              </button>
              <button
                type="button"
                className={styles.secondary}
                onClick={() => onNavigate('lecturers')}
              >
                Смотреть программы
              </button>
            </div>

            <div className={styles.heroFoot}>
              <span>Бесплатный подбор</span>
              <span>Договор для юрлиц</span>
              <span>Оплата после согласования</span>
            </div>
          </div>
        </section>

        <div className={styles.statsBar}>
          {stats.map((item) => (
            <div key={item.label} className={styles.stat}>
              <span className={styles.statValue}>{item.value}</span>
              <span className={styles.statLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <section className={styles.section}>
          <SectionTitle muted title="О нас" />
          <div className={styles.aboutCard}>
            <p className={styles.aboutLead}>
              Наша учебная платформа соединяет компании, образовательные учреждения и НКО
              с профессиональными лекторами, спикерами и тренерами. Мы упрощаем процесс подбора,
              бронирования и организации лекций, помогая находить экспертов, которые не просто
              делятся знаниями, но и вдохновляют аудиторию.
            </p>

            <div className={styles.aboutAside}>
              <div className={styles.aboutPoint}>
                <span className={styles.aboutPointValue}>7 дней</span>
                <span className={styles.aboutPointText}>
                  средний срок от заявки до первого занятия
                </span>
              </div>
              <div className={styles.aboutPoint}>
                <span className={styles.aboutPointValue}>92%</span>
                <span className={styles.aboutPointText}>
                  слушателей возвращаются на второй курс
                </span>
              </div>
              <button
                type="button"
                className={styles.textButton}
                onClick={() => onNavigate('about')}
              >
                Подробнее о нас <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            muted
            title="Направления обучения"
            action={
              <button
                type="button"
                className={styles.textButton}
                onClick={() => onNavigate('lecturers')}
              >
                Все лекторы <span aria-hidden="true">→</span>
              </button>
            }
          />
          <div className={styles.directionsGrid}>
            {subjectAreas.map((area) => (
              <button
                key={area.title}
                type="button"
                className={styles.directionCard}
                onClick={() => onOpenDirection(area.direction)}
              >
                <span className={styles.directionCode}>{area.code}</span>
                <span className={styles.directionTitle}>{area.title}</span>
                <span className={styles.directionText}>{area.description}</span>
                <span className={styles.directionArrow} aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            muted
            title="Партнёры"
            action={
              <button
                type="button"
                className={styles.textButton}
                onClick={() => onNavigate('partners')}
              >
                Все партнёры <span aria-hidden="true">→</span>
              </button>
            }
          />
          <div className={styles.partnersCard}>
            {partners.map((partner) => (
              <a
                key={partner.id}
                className={styles.partner}
                href={partner.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className={styles.partnerHead}>
                  <img
                    className={styles.partnerLogo}
                    src={partner.logo}
                    alt={partner.logoAlt}
                  />
                  <span className={styles.partnerArrow} aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className={styles.partnerIndustry}>{partner.industry}</span>
                <span className={styles.partnerText}>{partner.description}</span>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle
            muted
            title="Лекторы"
            description="Практики из ведущих компаний и университетов. Откройте программу, чтобы увидеть все темы и тарифы."
            action={
              <button
                type="button"
                className={styles.textButton}
                onClick={() => onNavigate('lecturers')}
              >
                Все лекторы <span aria-hidden="true">→</span>
              </button>
            }
          />
          <div className={styles.lecturerGrid}>
            {featuredLecturers.map((lecturer) => (
              <LecturerCard
                key={lecturer.id}
                lecturer={lecturer}
                compact
                onOpen={() => onOpenLecturer(lecturer)}
              />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle muted title="Почему нас выбирают" />
          <div className={styles.advantagesGrid}>
            {advantages.map((item, index) => (
              <div key={item.title} className={styles.advantage}>
                <span className={styles.advantageNumber}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.advantageTitle}>{item.title}</h3>
                <p className={styles.advantageText}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.stepsSection}>
          <div className={styles.stepsIntro}>
            <span className={styles.stepsEyebrow}>Как это работает</span>
            <h2 className={styles.stepsTitle}>От заявки до первого занятия — 4 шага</h2>
            <p className={styles.stepsText}>
              Мы берём на себя подбор, согласование и организацию. Вам остаётся только учиться.
            </p>
          </div>
          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <div key={step.number} className={styles.step}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionTitle muted title="Отзывы" />
          <div className={styles.testimonialsGrid}>
            {testimonials.map((item) => (
              <figure key={item.name} className={styles.testimonial}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                <blockquote className={styles.quote}>{item.quote}</blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.authorAvatar} aria-hidden="true">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className={styles.authorName}>{item.name}</span>
                    <span className={styles.authorRole}>{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <div>
            <h2 className={styles.ctaTitle}>Не знаете, с чего начать?</h2>
            <p className={styles.ctaText}>
              Расскажите о задаче — подберём лектора и соберём программу под ваш уровень,
              формат и бюджет.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <button type="button" className={styles.ctaPrimary} onClick={onFindLecturer}>
              Подобрать лектора
            </button>
            <button
              type="button"
              className={styles.ctaSecondary}
              onClick={() => onNavigate('link')}
            >
              Связаться с нами
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Info
