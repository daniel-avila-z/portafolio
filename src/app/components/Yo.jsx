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
  const frameRef = useRef(null)
  const gyroActiveRef = useRef(false)

  const applyTilt = (px, py) => {
    const el = frameRef.current
    if (!el) return
    const clampedX = Math.max(0, Math.min(1, px))
    const clampedY = Math.max(0, Math.min(1, py))
    const maxTilt = 12
    const rotateY = (clampedX - 0.5) * (maxTilt * 2)
    const rotateX = (0.5 - clampedY) * (maxTilt * 2)

    el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
    el.style.setProperty('--gx', `${(clampedX * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${(clampedY * 100).toFixed(1)}%`)
    el.style.setProperty('--go', '1')
  }

  useEffect(() => {
    // Si la imagen ya estaba en caché, onLoad puede dispararse antes de hidratar
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoading(false)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let baseBeta = null
    let baseGamma = null

    const handleOrientation = (e) => {
      if (e.beta == null || e.gamma == null) return
      if (baseBeta === null) {
        baseBeta = e.beta
        baseGamma = e.gamma
      }
      const dGamma = Math.max(-25, Math.min(25, e.gamma - baseGamma))
      const dBeta = Math.max(-25, Math.min(25, e.beta - baseBeta))
      const px = 0.5 + dGamma / 50
      const py = 0.5 + dBeta / 50
      applyTilt(px, py)
    }

    const startGyro = () => {
      if (gyroActiveRef.current) return
      gyroActiveRef.current = true
      window.addEventListener('deviceorientation', handleOrientation)
    }

    if (typeof window.DeviceOrientationEvent !== 'undefined' &&
        typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
      startGyro()
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  const requestGyroOnGesture = async () => {
    if (gyroActiveRef.current) return
    if (typeof window.DeviceOrientationEvent !== 'undefined' &&
        typeof window.DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const res = await window.DeviceOrientationEvent.requestPermission()
        if (res === 'granted') {
          let baseBeta = null
          let baseGamma = null
          gyroActiveRef.current = true
          window.addEventListener('deviceorientation', (e) => {
            if (e.beta == null || e.gamma == null) return
            if (baseBeta === null) {
              baseBeta = e.beta
              baseGamma = e.gamma
            }
            const dGamma = Math.max(-25, Math.min(25, e.gamma - baseGamma))
            const dBeta = Math.max(-25, Math.min(25, e.beta - baseBeta))
            applyTilt(0.5 + dGamma / 50, 0.5 + dBeta / 50)
          })
        }
      } catch (_) {}
    }
  }

  const handlePointerMove = (e) => {
    const el = frameRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    applyTilt(px, py)
  }

  const handlePointerLeave = () => {
    const el = frameRef.current
    if (!el || gyroActiveRef.current) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--go', '0')
  }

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
          <div
            ref={frameRef}
            className='hero-photo-frame'
            onPointerDown={requestGyroOnGesture}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerCancel={handlePointerLeave}
          >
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
