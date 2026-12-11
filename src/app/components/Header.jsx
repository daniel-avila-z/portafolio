import '../styles/Header.css'

const CV_URL = '/curriculum/Curriculum-Daniel-Avila-00.pdf'

export function Header () {
  return (
    <header className='site-header'>
      <nav className='site-nav' aria-label='Principal'>
        <a href='#inicio' className='nav-brand' aria-label='Daniel Avila, ir al inicio'>
          <span className='nav-brand-bracket' aria-hidden='true'>&lt;</span>
          <span className='nav-brand-full'>Daniel-Avila</span>
          <span className='nav-brand-short'>DA</span>
          <span className='nav-brand-bracket' aria-hidden='true'>/&gt;</span>
        </a>
        <ul className='nav-links'>
          <li><a href='#proyectos'>Proyectos</a></li>
          <li><a href='#certificados'>Certificados</a></li>
          <li>
            <a href={CV_URL} download='Curriculum Daniel Avila.pdf' className='nav-cv'>CV</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
