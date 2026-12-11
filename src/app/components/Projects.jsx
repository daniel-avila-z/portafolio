/* eslint-disable react/jsx-no-comment-textnodes */
import Image from 'next/image'
import { FaGithub } from 'react-icons/fa'
import { HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2'
import '../styles/Projects.css'
import FakestoreApi from '../../../public/assets/proyectosOp/fakestore-apiPlatzi.png'
import NextjsPractice from '../../../public/assets/proyectosOp/nextjs-practica.png'
import RickMorty from '../../../public/assets/proyectosOp/rick&morty-api.png'
import TodoApp from '../../../public/assets/proyectosOp/todo-app-react00.png'

const PROJECTS = [
  {
    title: 'Fake Store',
    image: FakestoreApi,
    alt: 'Fake Store',
    tech: ['React', 'NPM', 'Webpack', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://daniel-avila-z.github.io/curso-practico-react02/',
    codeUrl: 'https://github.com/daniel-avila-z/curso-practico-react02'
  },
  {
    title: 'Práctica de Next.js 13',
    image: NextjsPractice,
    alt: 'Práctica de Next.js 13 con MiduDev',
    tech: ['Next.js 13', 'React', 'NPM', 'Webpack', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://practice-next-app00-pna0b7215-daniel-avila-z.vercel.app/',
    codeUrl: 'https://github.com/daniel-avila-z/practice-next-app00'
  },
  {
    title: 'Rick & Morty API',
    image: RickMorty,
    alt: 'Rick & Morty API',
    tech: ['JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
    liveUrl: 'https://daniel-avila-z.github.io/RickMorty-Api/',
    codeUrl: 'https://github.com/daniel-avila-z/RickMorty-Api'
  },
  {
    title: 'Todo App',
    image: TodoApp,
    alt: 'Todo App',
    tech: ['React', 'NPM', 'Webpack', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://daniel-avila-z.github.io/curso-intro-react/',
    codeUrl: 'https://github.com/daniel-avila-z/curso-intro-react'
  }
]

export default function Projects () {
  return (
    <section id='proyectos' className='projects-section' aria-labelledby='projects-title'>
      <div className='section-inner'>
        <header className='section-header'>
          <p className='section-eyebrow'>// Proyectos</p>
          <h2 id='projects-title' className='section-title'>Proyectos destacados</h2>
          <p className='section-subtitle'>
            Cada vez que puedo los mejoro en código y visualmente.
          </p>
        </header>

        <div className='projects-grid'>
          {PROJECTS.map((project) => (
            <article key={project.title} className='project-card'>
              <div className='project-card-media'>
                <Image
                  placeholder='blur'
                  loading='lazy'
                  src={project.image}
                  alt={project.alt}
                  sizes='(max-width: 768px) 100vw, 50vw'
                />
              </div>
              <div className='project-card-body'>
                <h3 className='project-card-title'>{project.title}</h3>
                <ul className='project-card-tech' aria-label={`Tecnologías de ${project.title}`}>
                  {project.tech.map((item) => (
                    <li key={item} className='project-chip'>{item}</li>
                  ))}
                </ul>
                <div className='project-card-links'>
                  <a
                    href={project.liveUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='project-link project-link-primary'
                  >
                    <HiOutlineArrowTopRightOnSquare aria-hidden='true' />
                    Ver online
                  </a>
                  <a
                    href={project.codeUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='project-link project-link-secondary'
                  >
                    <FaGithub aria-hidden='true' />
                    Ver código
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
