'use client'
import { useState } from 'react'
import Image from 'next/image'
import FotoYo from '../../../public/assets/img/yo2webp.webp'
import '../styles/YoBento.css'
import Loader from '../loading'

// import { Code2, Cpu, Database, Globe } from 'lucide-react'

export default function YoBento () {
  const [isLoading, setIsLoading] = useState(true)
  return (
    <div className='bento-grid'>
      <div className='bento-item greeting profile-main-name'>
        <h1>¡Hola👋! soy <span className='profile-name'>DANIEL AVILA</span></h1>
      </div>
      <div className='bento-item photo'>
        {isLoading && <Loader />}
        <Image onLoad={() => setIsLoading()} placeholder='blur' loading='lazy' src={FotoYo} alt='mi-foto' />
        <h4 className='profile-foto-info'>22 años</h4>
      </div>
      <div className='bento-item about'>
        <h2 className='yo-h2'>Tengo conocimientos en el lado del frontend, así como tecnologías como <span className='resaltado'>React</span>, <span className='resaltado'>NextJS</span>  y <span className='resaltado'>Tailwind</span>. He completado cursos y tutoriales, los cuales me animan a seguir desarrollando.</h2>
        <h2 className='yo-h2'>Continuamente, estoy aprendiendo tecnologías para crear productos que me gustan y que en un futuro ayuden a las personas. Actualmente, estoy aprendiendo PHP para comenzar mi camino backend🤖.
        </h2>
      </div>
      {/*
      <div className='bento-item technologies'>
        <h2>Technologies I Master</h2>
        <div className='tech-icons'>
          <div className='tech-icon'>
            <div className='icon-placeholder' />
            <span>JavaScript</span>
          </div>
          <div className='tech-icon'>
            <div className='icon-placeholder' />
            <span>React</span>
          </div>
          <div className='tech-icon'>
            <div className='icon-placeholder' />
            <span>SQL</span>
          </div>
          <div className='tech-icon'>
            <div className='icon-placeholder' />
            <span>Node.js</span>
          </div>
        </div>
      </div> */}
    </div>

  // <div className='container-bento mx-auto p-4'>
  //   <div className='grid grid-cols-3 gap-4'>
  //     {/* Greeting Box */}
  //     <div className='col-span-2 bg-primary text-primary-foreground p-6 rounded-lg shadow-md flex items-center justify-center'>
  //       <h1 className='text-3xl font-bold'>Hi, I'm Daniel</h1>
  //     </div>

  //     {/* Photo Box */}
  //     <div className='row-span-2 bg-secondary rounded-lg shadow-md overflow-hidden'>
  //       <Image
  //         src={FotoYo}
  //         alt='Daniel'
  //         className='w-full h-full object-cover'
  //       />
  //     </div>

  //     {/* About Daniel Box */}
  //     <div className='col-span-2 bg-accent text-accent-foreground p-6 rounded-lg shadow-md'>
  //       <h2 className='text-xl font-semibold mb-2'>About Daniel</h2>
  //       <ul className='list-disc list-inside'>
  //         <li>Full-stack developer with 5 years of experience</li>
  //         <li>Passionate about creating user-friendly web applications</li>
  //         <li>Loves to contribute to open-source projects</li>
  //         <li>Enjoys hiking and photography in his free time</li>
  //       </ul>
  //     </div>

  //     {/* Technologies Box */}
  //     <div className='col-span-3 bg-muted p-6 rounded-lg shadow-md'>
  //       <h2 className='text-xl font-semibold mb-4'>Technologies I Master</h2>
  //       <div className='flex justify-around'>
  //         <span label='JavaScript' />
  //         <span label='React' />
  //         <span label='SQL' />
  //         <span label='Node.js' />
  //       </div>
  //     </div>
  //   </div>
  // </div>
  )
}
