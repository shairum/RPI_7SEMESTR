import { useCallback, useEffect, useState } from 'react'
import About from './pages/About.jsx'
import Info from './pages/Info.jsx'
import Lecturers from './pages/Lecturers.jsx'
import Link from './pages/Link.jsx'
import Partners from './pages/Partners.jsx'
import Layout from './components/Layout.jsx'
import LecturerFinder from './components/LecturerFinder.jsx'
import './styles/App.css'

const pageTitles = {
  info: 'Лекториум — учебная платформа',
  about: 'О нас — Лекториум',
  lecturers: 'Лекторы — Лекториум',
  partners: 'Партнёры — Лекториум',
  link: 'Контакты — Лекториум',
}

const getSectionFromHash = () => {
  const hash = window.location.hash.replace('#', '')
  return pageTitles[hash] ? hash : 'info'
}

function App() {
  const [currentSection, setCurrentSection] = useState(getSectionFromHash)
  const [finderOpen, setFinderOpen] = useState(false)
  const [lecturerFilter, setLecturerFilter] = useState('all')
  const [lecturerQuery, setLecturerQuery] = useState('')

  const navigate = useCallback((section) => {
    setCurrentSection(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', `#${section}`)
    }
  }, [])

  const openFinder = useCallback(() => {
    setFinderOpen(true)
  }, [])

  const closeFinder = useCallback(() => {
    setFinderOpen(false)
  }, [])

  const openLecturer = useCallback(
    (lecturer) => {
      setLecturerFilter('all')
      setLecturerQuery(lecturer.name)
      navigate('lecturers')
    },
    [navigate],
  )

  const openDirection = useCallback(
    (direction) => {
      setLecturerFilter(direction)
      setLecturerQuery('')
      navigate('lecturers')
    },
    [navigate],
  )

  const handleFinderSearch = useCallback(
    ({ query, direction }) => {
      setLecturerQuery(query)
      setLecturerFilter(direction)
      setFinderOpen(false)
      navigate('lecturers')
    },
    [navigate],
  )

  useEffect(() => {
    const handlePopState = () => {
      setCurrentSection(getSectionFromHash())
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = pageTitles[currentSection] || pageTitles.info
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentSection])

  return (
    <Layout
      currentSection={currentSection}
      onNavigate={navigate}
      onFindLecturer={openFinder}
    >
      <div className="pageTransition" key={currentSection}>
        {currentSection === 'info' ? (
          <Info
            onNavigate={navigate}
            onFindLecturer={openFinder}
            onOpenLecturer={openLecturer}
            onOpenDirection={openDirection}
          />
        ) : null}

        {currentSection === 'about' ? (
          <About onNavigate={navigate} onFindLecturer={openFinder} />
        ) : null}

        {currentSection === 'partners' ? <Partners onNavigate={navigate} /> : null}

        {currentSection === 'lecturers' ? (
          <Lecturers
            filter={lecturerFilter}
            onFilterChange={setLecturerFilter}
            query={lecturerQuery}
            onQueryChange={setLecturerQuery}
            onNavigate={navigate}
          />
        ) : null}

        {currentSection === 'link' ? <Link onFindLecturer={openFinder} /> : null}
      </div>

      {finderOpen ? (
        <LecturerFinder onClose={closeFinder} onSearch={handleFinderSearch} />
      ) : null}
    </Layout>
  )
}

export default App