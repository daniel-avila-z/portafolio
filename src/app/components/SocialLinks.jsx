'use client'
import { useState } from 'react'
import { FaGithub, FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import EmailModal from './EmailModal'

const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-avila-z/', Icon: FaLinkedinIn },
  { label: 'GitHub', href: 'https://github.com/daniel-avila-z', Icon: FaGithub },
  { label: 'Telegram', href: 'https://t.me/Daniel_Aaz', Icon: FaTelegramPlane },
  { label: 'WhatsApp', href: 'https://wa.me/qr/XOCXSFFY33PZL1', Icon: FaWhatsapp }
]

export default function SocialLinks () {
  const [open, setOpen] = useState(false)

  return (
    <>
      <ul className='social-links' aria-label='Redes y contacto'>
        <li>
          <button
            type='button'
            className='social-link'
            onClick={() => setOpen(true)}
            aria-label='Correo electrónico'
            title='Correo electrónico'
          >
            <HiOutlineMail aria-hidden='true' />
          </button>
        </li>
        {LINKS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target='_blank'
              rel='noreferrer'
              className='social-link'
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden='true' />
            </a>
          </li>
        ))}
      </ul>
      {open && <EmailModal setOpen={setOpen} />}
    </>
  )
}
