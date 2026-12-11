/* eslint-disable react/jsx-no-comment-textnodes */
import '../styles/Footer.css'
import SpectraCube from './SpectraCube'
import SocialLinks from './SocialLinks'

export function Footer () {
  const year = new Date().getFullYear()

  return (
    <footer className='site-footer'>
      <div className='footer-inner'>
        <div className='footer-cube-box'>
          <SpectraCube text='Daniel' dispersion={1.15} />
          <p className='footer-cube-hint'>Arrastra el cubo para rotar 360°</p>
        </div>

        <div className='footer-info'>
          <p className='footer-eyebrow'>// Contacto &amp; Créditos</p>
          <h2 className='footer-title'>¿Trabajamos juntos?</h2>
          <p className='footer-text'>
            Siempre estoy abierto a nuevos proyectos, colaboraciones o charlar sobre desarrollo web.
          </p>
          <SocialLinks />
          <p className='footer-copy'>
            © {year} Daniel Avila. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
