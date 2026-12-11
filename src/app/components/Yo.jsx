'use client'
import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { HiOutlineDocumentArrowDown } from 'react-icons/hi2'
import '../styles/Yo.css'
import FotoYo from '../../../public/assets/img/yo2webp.webp'
import Loader from '../loading'
import SocialLinks from './SocialLinks'

const STACK = ['JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML & CSS']
const CV_URL = '/curriculum/Curriculum-Daniel-Avila-00.pdf'

export default function Yo () {
  const [isLoading, setIsLoading] = useState(true)
  const imgRef = useRef(null)

  useEffect(() => {
    // Si la imagen ya estaba en caché, onLoad puede dispararse antes de hidratar
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoading(false)
    }
  }, [])

  return (
    <section id='inicio' className='hero' aria-labelledby='hero-title'>
      <div className='hero-inner'>
        <div className='hero-content'>
          <p className='hero-greeting'>Hola, soy</p>
          <h1 id='hero-title' className='hero-name'>Daniel Avila</h1>
          <p className='hero-role'>Frontend Developer · React &amp; Next.js</p>

          <p className='hero-bio'>
            Construyo interfaces web rápidas, accesibles y fáciles de usar con{' '}
            <strong>React</strong>, <strong>Next.js</strong> y <strong>Tailwind CSS</strong>,
            cuidando tanto la calidad del código como cada detalle visual.
          </p>
          <p className='hero-bio'>
            Actualmente estoy ampliando mis habilidades hacia el backend con <strong>PHP</strong>,
            con el objetivo de crear productos completos que ayuden a las personas.
          </p>

          <ul className='hero-stack' aria-label='Tecnologías principales'>
            {STACK.map((tech) => (
              <li key={tech} className='hero-chip'>{tech}</li>
            ))}
          </ul>

          <div className='hero-actions'>
            <a href='#proyectos' className='btn btn-primary'>Ver proyectos</a>
            <a href={CV_URL} download='Curriculum Daniel Avila.pdf' className='btn btn-secondary'>
              <HiOutlineDocumentArrowDown aria-hidden='true' />
              Descargar CV
            </a>
          </div>

          <SocialLinks />
        </div>

        <div className='hero-photo'>
          <div className='hero-photo-frame'>
            {isLoading && <Loader />}
            <Image
              ref={imgRef}
              className={isLoading ? 'profile-foto-loading' : ''}
              onLoad={() => setIsLoading(false)}
              src={FotoYo}
              alt='Foto de Daniel Avila'
              sizes='(max-width: 900px) 16rem, 22rem'
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
