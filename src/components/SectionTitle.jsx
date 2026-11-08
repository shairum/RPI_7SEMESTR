import styles from '../styles/SectionTitle.module.css'

const SectionTitle = ({ eyebrow, title, description, action, muted = false, id }) => {
  return (
    <div className={`${styles.wrap} ${muted ? styles.muted : ''}`}>
      <div className={styles.textBlock}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <div className={styles.titleRow}>
          <h2 id={id} className={styles.title}>
            {title}
          </h2>
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      <span className={styles.line} aria-hidden="true" />
    </div>
  )
}

export default SectionTitle
