import { Header } from './components/Header'
import Yo from './components/Yo'
import Projects from './components/Projects'
// import Contact from '../components/Contact'
// import { Footer } from './components/Footer'
import { Certificados } from './components/Certificados'
import { Footer } from './components/Footer'
// globals.css ya se importa en layout.jsx
// import YoBento from './components/YoBento'
// import { Suspense } from 'react'
// import Loading from './loading'

export default function Home ({ children }) {
  return (
    <>
      <Header />
      <main>
        {/* <YoBento /> */}
        <Yo />
        <Projects />
        <Certificados />
        {children}
      </main>
      <Footer />

    </>
  )
}
