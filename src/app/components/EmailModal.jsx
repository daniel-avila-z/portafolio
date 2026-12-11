'use client'
import { useState } from 'react'

export const EMAIL = 'daniel.avila.dev@gmail.com'

export default function EmailModal ({ setOpen }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000) // Reset copied state after 2 seconds
    } catch (err) {
      console.error('Failed to copy email: ', err)
    }
  }

  return (
    <div>
      <div className='modal' onClick={() => setOpen(false)}>
        <div className='modalContent' role='dialog' aria-modal='true' aria-label='Correo electrónico' onClick={(e) => e.stopPropagation()}>
          <h2 className='correo'>{EMAIL}</h2>

          <button
            onClick={handleCopy}
            className='button-copy'
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email to clipboard'}
          >
            {copied ? 'Copiado!' : <span>Copiar</span>}
          </button>
          <div className='close-container'>
            <button type='button' className='close' onClick={() => setOpen(false)}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
