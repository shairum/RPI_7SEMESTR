import { useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import { directions } from '../data/lecturers.js'
import { contactInfo, faqItems } from '../data/site.js'
import styles from '../styles/Link.module.css'

const initialForm = {
  name: '',
  contact: '',
  topic: '',
  message: '',
  agree: false,
}

const Link = ({ onFindLecturer }) => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Укажите имя — минимум 2 символа.'
    }

    if (form.contact.trim().length < 5) {
      nextErrors.contact = 'Оставьте телефон или e-mail для ответа.'
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = 'Опишите задачу подробнее — минимум 10 символов.'
    }

    if (!form.agree) {
      nextErrors.agree = 'Нужно согласие на обработку персональных данных.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSent(true)
    setErrors({})
  }

  const resetForm = () => {
    setForm(initialForm)
    setSent(false)
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Контакты</span>
            <h1 className={styles.title}>Расскажите о задаче — мы ответим в течение дня</h1>
            <p className={styles.lead}>
              Поможем выбрать лектора, собрать программу для команды или обсудить партнёрство.
              Заполните форму или свяжитесь удобным способом.
            </p>
          </div>
          <div className={styles.heroAside}>
            <span className={styles.heroAsideLabel}>Среднее время ответа</span>
            <span className={styles.heroAsideValue}>2 часа</span>
            <span className={styles.heroAsideText}>в рабочие дни с 09:00 до 20:00</span>
          </div>
        </section>

        <div className={styles.layout}>
          <section className={styles.formCard} aria-labelledby="contact-form-title">
            <h2 id="contact-form-title" className={styles.formTitle}>
              Оставить заявку
            </h2>
            <p className={styles.formSubtitle}>
              Поля со звёздочкой обязательны. Мы не передаём контакты третьим лицам.
            </p>

            {sent ? (
              <div className={styles.success} role="status">
                <span className={styles.successIcon} aria-hidden="true">
                  ✓
                </span>
                <h3 className={styles.successTitle}>Заявка отправлена</h3>
                <p className={styles.successText}>
                  Спасибо, {form.name.trim()}! Координатор свяжется с вами по указанным контактам
                  и поможет подобрать программу.
                </p>
                <div className={styles.successActions}>
                  <button type="button" className={styles.primary} onClick={resetForm}>
                    Отправить ещё одну
                  </button>
                  <button type="button" className={styles.ghost} onClick={onFindLecturer}>
                    Подобрать лектора
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>
                      Имя <span aria-hidden="true">*</span>
                    </span>
                    <input
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Как к вам обращаться"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? <span className={styles.error}>{errors.name}</span> : null}
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>
                      Телефон или e-mail <span aria-hidden="true">*</span>
                    </span>
                    <input
                      className={`${styles.input} ${errors.contact ? styles.inputError : ''}`}
                      type="text"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      placeholder="+7 ... или name@mail.ru"
                      aria-invalid={Boolean(errors.contact)}
                    />
                    {errors.contact ? (
                      <span className={styles.error}>{errors.contact}</span>
                    ) : null}
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>Направление или тема</span>
                  <select
                    className={styles.select}
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    <option value="">Выберите направление</option>
                    {directions.map((direction) => (
                      <option key={direction} value={direction}>
                        {direction}
                      </option>
                    ))}
                    <option value="Корпоративное обучение">Корпоративное обучение</option>
                    <option value="Партнёрство">Партнёрство</option>
                    <option value="Другое">Другое</option>
                  </select>
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>
                    Сообщение <span aria-hidden="true">*</span>
                  </span>
                  <textarea
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Расскажите о цели, формате и сроках обучения"
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message ? <span className={styles.error}>{errors.message}</span> : null}
                </label>

                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={handleChange}
                  />
                  <span>
                    Согласен на обработку персональных данных и получение ответа на заявку.
                  </span>
                </label>
                {errors.agree ? <span className={styles.error}>{errors.agree}</span> : null}

                <button type="submit" className={styles.primary}>
                  Отправить заявку
                </button>
              </form>
            )}
          </section>

          <aside className={styles.contacts}>
            <h2 className={styles.contactsTitle}>Контакты платформы</h2>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Телефон</span>
              <a className={styles.contactValue} href={contactInfo.phoneHref}>
                {contactInfo.phone}
              </a>
              <span className={styles.contactHint}>Звонки и сообщения в мессенджерах</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>E-mail</span>
              <a className={styles.contactValue} href={contactInfo.emailHref}>
                {contactInfo.email}
              </a>
              <span className={styles.contactHint}>Для заявок и партнёрских предложений</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Офис</span>
              <span className={styles.contactValue}>{contactInfo.address}</span>
              <span className={styles.contactHint}>Встречи по предварительной записи</span>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Режим работы</span>
              <span className={styles.contactValue}>{contactInfo.hours}</span>
              <span className={styles.contactHint}>Онлайн-занятия — по расписанию лектора</span>
            </div>

            <button type="button" className={styles.contactCta} onClick={onFindLecturer}>
              Найти лектора
            </button>
          </aside>
        </div>

        <section className={styles.faqSection}>
          <SectionTitle
            eyebrow="FAQ"
            title="Частые вопросы"
            description="Если не нашли ответ, напишите нам — координатор разберётся в вашей ситуации."
          />
          <div className={styles.faqList}>
            {faqItems.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  <span>{item.question}</span>
                  <span className={styles.faqToggle} aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Link
