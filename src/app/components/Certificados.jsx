/* eslint-disable react/jsx-no-comment-textnodes */
import Image from 'next/image'
import { HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2'
import '../styles/Certificados.css'
import frontenddev from '../../../public/assets/certificados/webp/frontenddev.webp'
import ManejoState from '../../../public/assets/certificados/webp/reactmanejoproestado.webp'
import PatronesReact from '../../../public/assets/certificados/webp/reactpatrorendercompo.webp'
import ReactPractico from '../../../public/assets/certificados/webp/reactpractico.webp'

const CERTIFICATES = [
  {
    title: 'Curso de Frontend Developer',
    image: frontenddev,
    alt: 'Certificado del Curso de Frontend Developer'
  },
  {
    title: 'React.js: Manejo Profesional del Estado',
    image: ManejoState,
    alt: 'Certificado de React.js: Manejo Profesional del Estado'
  },
  {
    title: 'React.js: Patrones de Render y Composición',
    image: PatronesReact,
    alt: 'Certificado de React.js: Patrones de Render y Composición'
  },
  {
    title: 'Curso Práctico de React.js',
    image: ReactPractico,
    alt: 'Certificado del Curso Práctico de React.js'
  }
]

export function Certificados () {
  return (
    <section id='certificados' className='certs-section' aria-labelledby='certs-title'>
      <div className='certs-inner'>
        <header className='certs-header'>
          <p className='certs-eyebrow'>// Formación</p>
          <h2 id='certs-title' className='certs-title'>Certificados</h2>
          <p className='certs-subtitle'>
            Algunos de los cursos completados en desarrollo frontend y React.
          </p>
        </header>

        <div className='certs-grid'>
          {CERTIFICATES.map((cert) => (
            <article key={cert.title} className='cert-card'>
              <div className='cert-card-media'>
                <Image
                  placeholder='blur'
                  loading='lazy'
                  src={cert.image}
                  alt={cert.alt}
                  sizes='(max-width: 768px) 100vw, 50vw'
                />
              </div>
              <p className='cert-card-title'>{cert.title}</p>
            </article>
          ))}
        </div>

        <div className='certs-footer'>
          <a
            className='certs-all-link'
            href='https://platzi.com/p/daniel.avila/'
            target='_blank'
            rel='noreferrer'
          >
            Ver todos mis certificados
            <HiOutlineArrowTopRightOnSquare aria-hidden='true' />
          </a>
        </div>
      </div>
    </section>
  )
}
