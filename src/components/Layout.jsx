import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import styles from '../styles/Layout.module.css'

const Layout = ({ currentSection, onNavigate, onFindLecturer, children }) => {
  return (
    <div className={styles.shell}>
      <Navbar
        currentSection={currentSection}
        onNavigate={onNavigate}
        onFindLecturer={onFindLecturer}
      />
      <main className={styles.main}>{children}</main>
      <Footer onNavigate={onNavigate} onFindLecturer={onFindLecturer} />
    </div>
  )
}

export default Layout
