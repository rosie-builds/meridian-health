import React, { useEffect } from 'react'
import { useApp } from './store'
import { Nav, Footer } from './components/Layout'
import { ScrollProgress } from './components/ui'
import Home from './pages/Home'
import { Departments, DepartmentDetail, Doctors, DoctorDetail, Book, NotFound } from './pages/Clinical'
import { Patients, Emergency, Insurance, International, Portal } from './pages/Patients'
import { Library, Article, News, Locations, About, Contact } from './pages/Editorial'

function Route({ path }) {
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return <Home />
  const [a, b] = parts

  switch (a) {
    case 'departments':
      return b ? <DepartmentDetail slug={b} /> : <Departments />
    case 'doctors':
      return b ? <DoctorDetail slug={b} /> : <Doctors />
    case 'book':
      return <Book />
    case 'patients':
      return <Patients />
    case 'emergency':
      return <Emergency />
    case 'insurance':
      return <Insurance />
    case 'international':
      return <International />
    case 'portal':
      return <Portal />
    case 'library':
      return b ? <Article slug={b} /> : <Library />
    case 'news':
      return <News />
    case 'locations':
      return <Locations />
    case 'about':
      return <About />
    case 'contact':
      return <Contact />
    default:
      return <NotFound />
  }
}

export default function App() {
  const { path } = useApp()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [path])

  return (
    <div className="shell">
      <ScrollProgress />
      <Nav />
      <main className="page" key={path}>
        <Route path={path} />
      </main>
      <Footer />
    </div>
  )
}
